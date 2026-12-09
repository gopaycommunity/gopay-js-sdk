#!/usr/bin/env bash
#
# Pushes every release tag this pipeline created to the GitHub mirror, one per push, then waits
# until the npm registry serves each released version and fails if one never appears.
#
# The tag push itself starts the publish: npm-publish.yml listens on the `create` event, which
# GitHub does not suppress for [skip ci] commits (only push and pull_request are).
#
# The wait asks the npm registry, not the GitHub API. The registry is what integrators install
# from, so a version there proves the publish end to end, including a run that went green without
# publishing (GOPAY_NPM_PUBLISH unset). It needs no token, and it has no 60-requests-an-hour cap
# shared by every Bitbucket runner on the same IP: pipeline #568 hit that cap on its first poll.
# Why a publish failed is in the workflow run on GitHub; the link is printed on failure.
#
# Waiting is the point: without it a failed OIDC exchange or a rejected `latest` move would leave
# Bitbucket green and the release silently unpublished.
#
# Env: BITBUCKET_COMMIT
# Reads: release-head (artifact from the Release step)
set -euo pipefail

GITHUB_REPO="${GITHUB_REPO:-gopaycommunity/gopay-js-sdk}"
WORKFLOW_FILE="${WORKFLOW_FILE:-npm-publish.yml}"
NPM_REGISTRY="${NPM_REGISTRY:-https://registry.npmjs.org}"
POLL_SLEEP="${POLL_SLEEP:-30}"
# Per-tag deadline. Polling stops at it; only the request in flight (max 30 s) can overrun it.
WAIT_BUDGET_S="${WAIT_BUDGET_S:-900}"
ACTIONS_URL="https://github.com/${GITHUB_REPO}/actions/workflows/${WORKFLOW_FILE}"

# HTTP status of the registry's document for one version: 200 published, 404 not (yet). Never fails:
# a timeout or a refused connection reads as 000. The query string keeps a cached 404 out of the answer.
registry_status() {
    curl -sS -o /dev/null -w '%{http_code}' --connect-timeout 10 --max-time 30 \
        "${NPM_REGISTRY}/${1}/${2}?t=$(date +%s)" 2>/dev/null || true
}

# --- which tags did THIS run create? -------------------------------------------------------
# Each package writes its own release commit, so on a joint release the sdk tag lands on HEAD~1
# and browser-sdk's on HEAD — reading only the head would silently skip the sdk publish.
# Assignment on its own line so a missing artifact trips set -e instead of collapsing the range.
release_head=$(cat release-head)
new_commits=$(git rev-list "${BITBUCKET_COMMIT}..${release_head}")

tags=$(for sha in ${new_commits}; do git tag --points-at "${sha}"; done \
    | grep -E '^([0-9]+\.[0-9]+\.[0-9]+|browser-sdk-[0-9]+\.[0-9]+\.[0-9]+)$' \
    | sort -V || true)

if [ -n "${new_commits}" ] && [ -z "${tags}" ]; then
    echo "Release commits present but no release tag found — refusing to skip a publish silently." >&2
    exit 1
fi

if [ -z "${tags}" ]; then
    echo "Nothing released in this run; no tag to push, no publish to wait for."
    exit 0
fi

# --- push, one tag per push ---------------------------------------------------------------------
# GitHub emits no tag events for a push carrying more than three tags, so each release tag goes alone.
for tag in ${tags}; do
    git push github "refs/tags/${tag}"
done

# --- wait --------------------------------------------------------------------------------------
unconfirmed=""
for tag in ${tags}; do
    case "${tag}" in
        browser-sdk-*) package="@gopaycz/gopay-js-sdk-browser"; version="${tag#browser-sdk-}" ;;
        *) package="@gopaycz/gopay-js-sdk"; version="${tag}" ;;
    esac
    echo "==> Waiting for ${package}@${version} on npm"

    # The verdict is the last answer that meant something (200 or 404), not the last answer: a single
    # timeout at the deadline must not turn fifteen minutes of 404 into a pass.
    verdict=""
    started=$(date +%s)
    deadline=$(( started + WAIT_BUDGET_S ))
    while :; do
        status=$(registry_status "${package}" "${version}")
        case "${status}" in 200 | 404) verdict="${status}" ;; esac
        [ "${status}" = 200 ] && break
        now=$(date +%s)
        [ "${now}" -lt "${deadline}" ] || break
        [ "${status}" = 404 ] || echo "    registry answered ${status}, retrying"
        # Never sleep past the deadline; the last request can still overrun it by its own timeout.
        sleep $(( deadline - now < POLL_SLEEP ? deadline - now : POLL_SLEEP ))
    done
    waited=$(( $(date +%s) - started ))

    if [ "${verdict}" = 200 ]; then
        echo "    published ${package}@${version}"
    elif [ "${verdict}" = 404 ]; then
        # Only a newly created tag fires `create`; a re-delivered one (re-run after a failed publish) does not.
        echo "${package}@${version} is not on npm ${waited} s after its tag ${tag} was pushed (last answer: ${status})." >&2
        echo "  Look for the failed run: ${ACTIONS_URL}" >&2
        echo "  If no run started, the tag already existed on GitHub: Actions -> Publish to npm -> Run workflow, tag ${tag}." >&2
        exit 1
    else
        # The registry never gave a usable answer, so the publish is unknown, not failed: say so,
        # but do not turn the step red over a registry outage or rate limit.
        echo "WARNING: the npm registry never answered 200 or 404 (last: ${status}), so ${package}@${version} is unconfirmed." >&2
        echo "  Check https://www.npmjs.com/package/${package}/v/${version} and ${ACTIONS_URL}" >&2
        unconfirmed="${unconfirmed} ${tag}"
    fi
done

if [ -n "${unconfirmed}" ]; then
    echo "WARNING: publish unconfirmed for:${unconfirmed}" >&2
fi
