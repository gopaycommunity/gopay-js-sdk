#!/usr/bin/env bash
# Prints the CHANGELOG.md section of one version, without its heading: the notes of the GitHub
# release the github-release workflow creates for the version's tag.
#
#   ./scripts/changelog-section.sh 1.7.0                 # reads CHANGELOG.md
#   ./scripts/changelog-section.sh 1.7.0 path/to/CHANGELOG.md
#
# semantic-release writes a version's heading as "# [X.Y.Z](compare link) (date)", or with "##"
# for a patch; the first version has no link, "## X.Y.Z (date)". All of them count. The section
# ends at the next version heading. Leading and trailing blank lines are dropped. Exits 1 when the
# file has no section for the version, or an empty one, and 2 on a wrong argument.
#
# The same script runs in the other v4 SDK mirrors (js, PHP, Python). Plain POSIX awk: the runner's
# awk is mawk.
set -euo pipefail

version="${1:-}"
file="${2:-CHANGELOG.md}"

if [[ ! "$version" =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]]; then
  echo "usage: $0 X.Y.Z [CHANGELOG.md]" >&2
  exit 2
fi
if [ ! -f "$file" ]; then
  echo "$file not found" >&2
  exit 2
fi

section=$(awk -v version="$version" '
  # The version a heading line names, or "" when the line is not a version heading.
  function heading_version(line,   rest, next_char) {
    if (line !~ /^##? /) return ""
    rest = line
    sub(/^##? \[?/, "", rest)
    if (!match(rest, /^[0-9]+\.[0-9]+\.[0-9]+/)) return ""
    next_char = substr(rest, RLENGTH + 1, 1)
    if (next_char != "" && next_char != "]" && next_char != " " && next_char != "\t") return ""
    return substr(rest, 1, RLENGTH)
  }
  # A changelog saved with CRLF line ends reads the same.
  { sub(/\r$/, "") }
  {
    heading = heading_version($0)
    if (heading != "") {
      if (inside) exit
      if (heading == version) inside = 1
      next
    }
  }
  inside {
    if ($0 ~ /^[ \t]*$/) { blanks = blanks "\n"; next }
    if (printed) printf "%s", blanks
    blanks = ""
    print
    printed = 1
  }
' "$file")

if [ -z "$section" ]; then
  echo "No section for $version in $file" >&2
  exit 1
fi
printf '%s\n' "$section"
