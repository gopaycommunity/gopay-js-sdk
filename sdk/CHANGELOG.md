## [1.29.2](https://github.com/gopaycommunity/gopay-js-sdk/compare/1.29.1...1.29.2) (2026-12-18)

### Bug Fixes

* **chore:** update docker base images GPOMA-2917 ([11210ba](https://github.com/gopaycommunity/gopay-js-sdk/commit/11210ba221c3a05449dbe2b737326011a8a4fe61))

## [1.29.1](https://github.com/gopaycommunity/gopay-js-sdk/compare/1.29.0...1.29.1) (2026-12-10)

### Bug Fixes

* **ci:** fail the mirror step when npm never confirms the release, read package names from the workspaces GPOMA-2889 ([e65eebf](https://github.com/gopaycommunity/gopay-js-sdk/commit/e65eebfa78ca74096f6676d45d7566d848c8c55f))
* **ci:** say when the wait can take 30 minutes on a joint release GPOMA-2889 ([66dd794](https://github.com/gopaycommunity/gopay-js-sdk/commit/66dd7944ad797b433c3c838f4f65b9532b363f29))
* **ci:** wait for the release on npm instead of polling the GitHub API GPOMA-2889 ([2e21a5f](https://github.com/gopaycommunity/gopay-js-sdk/commit/2e21a5f074b06a6b2fb9d04c363e42a058cdb5b5))

# [1.29.0](https://github.com/gopaycommunity/gopay-js-sdk/compare/1.28.0...1.29.0) (2026-12-07)

### Bug Fixes

* **browser-sdk:** refuse a Google Pay token that is not an object or has an empty field GPOMA-2881 ([a77cf7b](https://github.com/gopaycommunity/gopay-js-sdk/commit/a77cf7bc16f7e24dec399fedc0006b22b781a5d1))
* **browser-sdk:** refuse a Google Pay token with a malformed intermediateSigningKey GPOMA-2881 ([0603d17](https://github.com/gopaycommunity/gopay-js-sdk/commit/0603d173c452cb40cfb9d2a178380baa282a07f5))
* **browser-sdk:** refuse a Google Pay token without the fields the charge requires GPOMA-2881 ([71082b2](https://github.com/gopaycommunity/gopay-js-sdk/commit/71082b2eb70c0ea556abc86649241b38eb6aa6d1))
* follow the optional and narrowed fields of the regenerated spec GPOMA-2881 ([88c69e9](https://github.com/gopaycommunity/gopay-js-sdk/commit/88c69e9b7e43894c5aacee4b0dce892c04c7e5c7))
* **test:** expect 409 for a merchant without Apple Pay in-app, as the gateway answers since GPMAIN-9846 GPOMA-2881 ([5377ed4](https://github.com/gopaycommunity/gopay-js-sdk/commit/5377ed45f971972a7a3cc9e496d2bd680efabbef))
* update api from next spec GPOMA-2881 ([2a9643a](https://github.com/gopaycommunity/gopay-js-sdk/commit/2a9643a8129e1493023245e8bfcd3559af746dec))

### BREAKING CHANGES

* the types follow the current spec, with no change at runtime.
  Code that relied on the old types gets a compile error where it read a field
  the API never sent, or built a request the API rejects:
  - GooglePayInput requires protocolVersion, signature and signedMessage.
  - BrowserDataDetected has user_agent and accept_header optional.
  - startRecurrence() and createNextPayment() return no charge.
  - The error body's detail is optional.
  - Bank-Swift and the Google Pay currencyCode are plain strings.
  - The operations keys get-payments-payment_id-info-google-pay and
    get-payments-payment_id-info-apple-pay are now
    get-payments-payment_id-google-pay-info and
    get-payments-payment_id-apple-pay-info.

# [1.28.0](https://github.com/gopaycommunity/gopay-js-sdk/compare/1.27.2...1.28.0) (2026-12-02)

### Bug Fixes

* **browser-sdk:** start Apple Pay on the web in the Apple Pay JS version the server names GPOMA-2831 ([140935c](https://github.com/gopaycommunity/gopay-js-sdk/commit/140935cb15e7b1dac570fb6640ef0ad4451dd6aa))
* **docs:** describe what an Android app needs for Google Pay in its WebView GPOMA-2714 ([710f874](https://github.com/gopaycommunity/gopay-js-sdk/commit/710f8749fe00aa01c63a76c4bd04ed4f065c1828))
* **docs:** keep the npm version badges cached for an hour GPOMA-2694 ([aff08ed](https://github.com/gopaycommunity/gopay-js-sdk/commit/aff08edf8a647d3c73186be323176ac9ef4f5592))
* **docs:** say when an app registers in the Google Pay & Wallet Console GPOMA-2714 ([03fba26](https://github.com/gopaycommunity/gopay-js-sdk/commit/03fba268ce22a915b5403ca5f45be2fd7e44e4ac))
* update api from next spec GPOMA-2831 ([f062036](https://github.com/gopaycommunity/gopay-js-sdk/commit/f06203668be48706f50e299557c4514eff13b8a6))

### BREAKING CHANGES

* getApplePayInfo() returns the Apple Pay JS version as
  applePayVersion instead of applepayVersion. The old property was always
  undefined at runtime; code that read it gets a compile error and should read
  applePayVersion.

## [1.27.2](https://github.com/gopaycommunity/gopay-js-sdk/compare/1.27.1...1.27.2) (2026-11-26)

### Bug Fixes

* **ci:** name the webhook e2e step after what it needs, demo-site on the chosen env GPOMA-2739 ([13d2573](https://github.com/gopaycommunity/gopay-js-sdk/commit/13d2573e3c3d9bfa48029f46b923adfb8aa8bb85))
* **test:** the events paging e2e test makes its own five events, as an environment's event log starts empty each day GPOMA-2739 ([580751a](https://github.com/gopaycommunity/gopay-js-sdk/commit/580751a9dcf5cdd34635b043f806ffa4e931efaa))

## [1.27.1](https://github.com/gopaycommunity/gopay-js-sdk/compare/1.27.0...1.27.1) (2026-11-24)

### Bug Fixes

* **auth:** attachPayment waits for init-session before it unlocks the payment GPOMA-2842 ([bf0b063](https://github.com/gopaycommunity/gopay-js-sdk/commit/bf0b06319abd15444bbc39bf4e6d39d26d0a962b))
* **auth:** one init-session per payment while it is under way, and isAuthenticated only once the payment is usable GPOMA-2842 ([f7dd984](https://github.com/gopaycommunity/gopay-js-sdk/commit/f7dd984fd6084028e51907922a1e5dd365963cfe))

# [1.27.0](https://github.com/gopaycommunity/gopay-js-sdk/compare/1.26.1...1.27.0) (2026-11-13)


### Bug Fixes

* **example:** name both payload flows where the tokenize section is auto-filled GPOMA-2821 ([5b5bb5f](https://github.com/gopaycommunity/gopay-js-sdk/commit/5b5bb5f7d35a5bf5d2783ad86ef1cee186499463))
* **example:** offer the payload-with-metadata flow on the card form GPOMA-2821 ([a554aa6](https://github.com/gopaycommunity/gopay-js-sdk/commit/a554aa6c795e00a9e1cc1ae75aaa77640202e9a3))


### Features

* **cards:** resolve the card's BIN details with the encrypted payload in a payload-with-metadata flow GPOMA-2821 ([eb92b26](https://github.com/gopaycommunity/gopay-js-sdk/commit/eb92b260aef6b5778247f99f4009b04886e0eb47))

## [1.26.1](https://github.com/gopaycommunity/gopay-js-sdk/compare/1.26.0...1.26.1) (2026-11-12)


### Bug Fixes

* **cards:** say that a partial field state also covers a card brand the form refuses GWUICC4-30 ([30d326b](https://github.com/gopaycommunity/gopay-js-sdk/commit/30d326b5b160ddd27afa9442120712d527f0ed5f))

# [1.26.0](https://github.com/gopaycommunity/gopay-js-sdk/compare/1.25.0...1.26.0) (2026-11-10)


### Features

* export showLoadingSpinner, the spinner the card form and wallets charge under GPOMA-2811 ([d89bbf9](https://github.com/gopaycommunity/gopay-js-sdk/commit/d89bbf9d3e67b9cecb82a35b3e602540d303594c))

# [1.25.0](https://github.com/gopaycommunity/gopay-js-sdk/compare/1.24.1...1.25.0) (2026-11-10)


### Bug Fixes

* update api from next spec GPOMA-2805 ([f734821](https://github.com/gopaycommunity/gopay-js-sdk/commit/f734821ab637018dbe0fd428706c0d3ce6a7d522))


### Features

* attachPayment sets the payment's language from the customer's browser GPOMA-2805 ([aa24c0f](https://github.com/gopaycommunity/gopay-js-sdk/commit/aa24c0f9a5c22c258fdb951022eec5689f70a817))

## [1.24.1](https://github.com/gopaycommunity/gopay-js-sdk/compare/1.24.0...1.24.1) (2026-11-06)


### Bug Fixes

* build a version 4 UUID where randomUUID is missing, describe the ids per page load GPOMA-2730 ([0e81f69](https://github.com/gopaycommunity/gopay-js-sdk/commit/0e81f69be589fd27968767ee3f32a25dd64d293b))
* **events:** stop iterateEvents at a repeated cursor or an empty page with a next one GPOMA-2705 ([d33eab7](https://github.com/gopaycommunity/gopay-js-sdk/commit/d33eab76a5fb19ab470ac79a6fc54b26b146c542))
* **events:** stop with NETWORK_ERROR at an events page without an item list GPOMA-2705 ([f570c26](https://github.com/gopaycommunity/gopay-js-sdk/commit/f570c2667e9fdbd69f168866d2aded24ca1cda1b))
* keep requests working without crypto.randomUUID, put ids on browser-data failures GPOMA-2730 ([6ac308e](https://github.com/gopaycommunity/gopay-js-sdk/commit/6ac308e9dc9f8cb10f333b14c380fe032b644d6e))
* keep the transaction id and the event sequence per page load, as gw-ui does GPOMA-2730 ([2b9704d](https://github.com/gopaycommunity/gopay-js-sdk/commit/2b9704da9b430a5753d91e5f33cf687a59b943ca))
* map a browser-data body that stalls or is not JSON like any failed request, with ids GPOMA-2730 ([26156f8](https://github.com/gopaycommunity/gopay-js-sdk/commit/26156f8b033cb8a7859ae3c07b4115d0de9ed56a))
* send the transaction, trace and payment ids on every API v4 request from the browser GPOMA-2730 ([af00f4a](https://github.com/gopaycommunity/gopay-js-sdk/commit/af00f4a1374bf252fbb4bd7f240dc5e50bc8ecf6))
* **webhooks:** count a key set with no usable key as a failed fetch GPOMA-2705 ([b551c85](https://github.com/gopaycommunity/gopay-js-sdk/commit/b551c85c5a60a37571e51e800f51382314e59f3a))
* **webhooks:** report a key set with no usable key to onError, once per attempt GPOMA-2705 ([2b0b6aa](https://github.com/gopaycommunity/gopay-js-sdk/commit/2b0b6aae0a70156bb8302db1d330fee757c99366))

# [1.24.0](https://github.com/gopaycommunity/gopay-js-sdk/compare/1.23.8...1.24.0) (2026-11-05)


### Bug Fixes

* carry request ids on a 401 after token refresh, report a bad userAgentSuffix GPOMA-2705 ([7e6400c](https://github.com/gopaycommunity/gopay-js-sdk/commit/7e6400cbd546b183e9f08b5631ac2faabb74761f))
* end event paging on a null next_page_url, and say what onError hears of GPOMA-2705 ([d68af01](https://github.com/gopaycommunity/gopay-js-sdk/commit/d68af01b739a9ae401e06c3950414ec93660cc71))
* **example:** preselect every scope, so one authenticate covers the events and webhook panels too GPOMA-2705 ([c008c0f](https://github.com/gopaycommunity/gopay-js-sdk/commit/c008c0ff477036b51b63c9e81e741d21ab162df9))
* **example:** say where a webhook signature comes from, and that getEvent output has none GPOMA-2705 ([08c5b3e](https://github.com/gopaycommunity/gopay-js-sdk/commit/08c5b3ef3ca8bbd3696ac6c6ed8453cf156e5804))
* keep forged webhooks out of onError, tidy the event types and paging GPOMA-2705 ([5740a06](https://github.com/gopaycommunity/gopay-js-sdk/commit/5740a06105f1d02ebab0859dd17614106ac0f737))
* require Node.js 20.16, the first with process.getBuiltinModule GPOMA-2705 ([81b3587](https://github.com/gopaycommunity/gopay-js-sdk/commit/81b3587bac7258457bf939e8eacd4850e98e1ee5))
* update api from next spec GPOMA-2705 ([0d0c44c](https://github.com/gopaycommunity/gopay-js-sdk/commit/0d0c44c9c4baad8ad61dcdcc261291ed1a790b41))


### Features

* send a User-Agent and request ids GoPay's logs can find a call by GPOMA-2705 ([fe42402](https://github.com/gopaycommunity/gopay-js-sdk/commit/fe42402acebbb71bd27d4d9c9ad5fc3839489da4))
* tell later event types apart with isKnownEvent, retry a failed key refresh sooner GPOMA-2705 ([11317d5](https://github.com/gopaycommunity/gopay-js-sdk/commit/11317d52a193e031ec6b8f5d2a2000474d60ca1a))
* verify API v4 webhooks and read the eshop's events GPOMA-2705 ([716cb43](https://github.com/gopaycommunity/gopay-js-sdk/commit/716cb43f2fae15d394ce9ed25226e81ab6654793))


### BREAKING CHANGES

* @gopaycz/gopay-js-sdk needs Node.js 20.16 or later (was 20.12).
* the charge response types no longer have `return_url`. The gateway stopped
returning it; read the return URL from the payment's `callback.return_url` instead.

## [1.23.8](https://github.com/gopaycommunity/gopay-js-sdk/compare/1.23.7...1.23.8) (2026-11-03)


### Bug Fixes

* bump fast-uri to 3.1.9 for the URI parsing advisories GPOMA-2722 ([977fcca](https://github.com/gopaycommunity/gopay-js-sdk/commit/977fcca3b20d01b69982fda6c1cefaf3000ba522))
* bump ip-address to 10.7.4 for the zone identifier advisory GPOMA-2722 ([e35a0c9](https://github.com/gopaycommunity/gopay-js-sdk/commit/e35a0c9bc08fe23d99371af45b54dc39aceee168))
* dedupe the lockfile after the dependency updates GPOMA-2722 ([8e138c1](https://github.com/gopaycommunity/gopay-js-sdk/commit/8e138c1591dc8b2b850fffa93a94d18740074ef9))
* drop the test-only export and tighten the onFieldErrors wording, count errors as a start for old iframes GPOMA-2722 ([8b50d9e](https://github.com/gopaycommunity/gopay-js-sdk/commit/8b50d9e3b439b00b8fd385d06f71a64b6c7b30da))
* give each card form event a short overview in its message GPOMA-2722 ([86f521e](https://github.com/gopaycommunity/gopay-js-sdk/commit/86f521e1f8c619c7020ae591cd2017e0ba96d969))
* raise glob and minimatch past their advisories with resolutions, update biome, playwright and vite GPOMA-2722 ([3ee4259](https://github.com/gopaycommunity/gopay-js-sdk/commit/3ee4259e3658c8fa1ab0ce75a7c6f2fccae66493))
* re-export the card form protocol types straight from the protocol file GPOMA-2722 ([3956869](https://github.com/gopaycommunity/gopay-js-sdk/commit/39568690bc60ecd56961d43f51c0f8a042c1de6d))
* replace the casts in form-progress with a guard, count submit errors with the card form steps, pin the error projection GPOMA-2722 ([d1e3b53](https://github.com/gopaycommunity/gopay-js-sdk/commit/d1e3b535f424cf4d069e9087e82d35822d30d51c))
* report card form progress, the browser's clock and unsent telemetry GPOMA-2722 ([a691dbe](https://github.com/gopaycommunity/gopay-js-sdk/commit/a691dbecb68610d39be3a2b8c2a14b8e4fb934ac))
* report the moments of the card form that say something, not every change GPOMA-2722 ([e911998](https://github.com/gopaycommunity/gopay-js-sdk/commit/e911998ce76f8d8371f21c1c8459109ef2980e07))
* sort the error codes seen with a locale compare GPOMA-2722 ([4923f57](https://github.com/gopaycommunity/gopay-js-sdk/commit/4923f57784f24ef41c21ef84c6dd71359af6677b))
* stop sending the SDK instance id, the tab's transaction id and the payment id say the same GPOMA-2722 ([21afc58](https://github.com/gopaycommunity/gopay-js-sdk/commit/21afc58fa140840ece0361d0e870a43bf0f5f08e))

## [1.23.7](https://github.com/gopaycommunity/gopay-js-sdk/compare/1.23.6...1.23.7) (2026-10-27)


### Bug Fixes

* **ci:** update Docker login credentials and image registry paths ([e06bc9f](https://github.com/gopaycommunity/gopay-js-sdk/commit/e06bc9f000930bfcff5f5bb05b46048a0a7ecaf2))

## [1.23.6](https://github.com/gopaycommunity/gopay-js-sdk/compare/1.23.5...1.23.6) (2026-10-26)


### Bug Fixes

* **chore:** update base image to base/node 1.10.0 (Node 26.12.1) GPOMA-2789 ([ab21610](https://github.com/gopaycommunity/gopay-js-sdk/commit/ab216100507752a75b966936fcef743b7d46588d))
* **ci:** install corepack explicitly, node 26 no longer bundles it GPOMA-2789 ([036d522](https://github.com/gopaycommunity/gopay-js-sdk/commit/036d5224b39b13e26b3c807388c75f7cb5b9225c))
* **ci:** log in to harbor on a self-hosted runner to pull base/node GPOMA-2789 ([1fda28e](https://github.com/gopaycommunity/gopay-js-sdk/commit/1fda28ea6f35b809c6d91e3da7077e9e21e418ee))

## [1.23.5](https://github.com/gopaycommunity/gopay-js-sdk/compare/1.23.4...1.23.5) (2026-10-22)


### Bug Fixes

* **ci:** move pipeline steps off the retired fe runners to gopay.dev.2x GPOMA-2779 ([2debe07](https://github.com/gopaycommunity/gopay-js-sdk/commit/2debe076ce984df50c5579eb09736cc6203dac90))

## [1.23.4](https://github.com/gopaycommunity/gopay-js-sdk/compare/1.23.3...1.23.4) (2026-10-12)


### Bug Fixes

* align browser telemetry with gw-ui and stop sending the shareable key GPOMA-2707 ([04998a4](https://github.com/gopaycommunity/gopay-js-sdk/commit/04998a479f83a8e69e578f9447ad6769ce7d4319))
* keep request timeouts on browsers without AbortSignal.any GPOMA-2707 ([138a944](https://github.com/gopaycommunity/gopay-js-sdk/commit/138a944ea02d7002c7001ba0b6ce6bf79bf7c2fb))
* number telemetry per tab, report how the page was reached and when the card form rendered GPOMA-2707 ([eb81caf](https://github.com/gopaycommunity/gopay-js-sdk/commit/eb81caf767d2de462670e6a7e24ed42eaa0773bc))
* redact card fingerprint and expiry from logged bodies, keep wallet steps off the lifecycle budget GPOMA-2707 ([69b3762](https://github.com/gopaycommunity/gopay-js-sdk/commit/69b37621bee3482ee62cd5533bd4b6fe77f1bb69))
* redact JSON text bodies, grouped card numbers and every token pair, and pin the redaction in tests GPOMA-2707 ([c76edd9](https://github.com/gopaycommunity/gopay-js-sdk/commit/c76edd9793425ca1a29ba960c3279aba7b1b74b8))
* report page visibility, freeze, restore and discard around the checkout GPOMA-2707 ([2b81fc6](https://github.com/gopaycommunity/gopay-js-sdk/commit/2b81fc674f2d203de3cda62f3ba1e2df4cb7f8c4))
* resolve SonarCloud issue in the page arrival check GPOMA-2707 ([ebfa2d2](https://github.com/gopaycommunity/gopay-js-sdk/commit/ebfa2d299e3728412a552f155db802593511442d))

## [1.23.3](https://github.com/gopaycommunity/gopay-js-sdk/compare/1.23.2...1.23.3) (2026-10-07)


### Bug Fixes

* **browser:** keep a rejected retry for a replaced payment from clearing the new token GPOMA-2713 ([3ae2f31](https://github.com/gopaycommunity/gopay-js-sdk/commit/3ae2f3108c9d4e31dc42c832e60d1a727837082a))
* **browser:** keep a replaced payment's requests off the newly attached one GPOMA-2713 ([f3d96b3](https://github.com/gopaycommunity/gopay-js-sdk/commit/f3d96b3335fea674a2efc75bc8fddd9f6647e16d))
* **browser:** keep an overtaken attach or refresh from touching the current payment GPOMA-2713 ([1d69c95](https://github.com/gopaycommunity/gopay-js-sdk/commit/1d69c95fabaabf618eb3007c8bece8622cce5503))
* **browser:** re-acquire the payment token after it expires GPOMA-2713 ([659ae39](https://github.com/gopaycommunity/gopay-js-sdk/commit/659ae392200ce0b82db159071a51a557dcf99497))
* **deps:** pick up http-cache-semantics 4.3.0 for the max-stale advisory GPOMA-2713 ([76a0f7b](https://github.com/gopaycommunity/gopay-js-sdk/commit/76a0f7b34823f22cb93bf9faf0163a40b27ffd65))

## [1.23.2](https://github.com/gopaycommunity/gopay-js-sdk/compare/1.23.1...1.23.2) (2026-10-01)


### Bug Fixes

* **ci:** add manual pipeline to run browser E2E against a chosen env GPOMA-2682 ([1636e0a](https://github.com/gopaycommunity/gopay-js-sdk/commit/1636e0a5220a5d839c4fc644747c15544b29a6a6))
* **ci:** allow only non-production zones as the e2e-on-env target GPOMA-2682 ([8a4ccb7](https://github.com/gopaycommunity/gopay-js-sdk/commit/8a4ccb70a7c04dfd655aba1b5f6e1c193fd52283))
* **ci:** drop the root dot and check the scheme before refusing production GPOMA-2682 ([cb32e71](https://github.com/gopaycommunity/gopay-js-sdk/commit/cb32e710ef41f429734b42330f1a37a7dc3dbd6e))
* **ci:** make the e2e-on-env target free text GPOMA-2682 ([df67859](https://github.com/gopaycommunity/gopay-js-sdk/commit/df67859eadbd0ba152484792659e6e5eac4ec2df))
* **ci:** offer only dev-cluster targets in e2e-on-env GPOMA-2682 ([993db0e](https://github.com/gopaycommunity/gopay-js-sdk/commit/993db0efade616ddea1f34ff3a304e53bdd987a8))
* **ci:** only allow a gopay.com host as the e2e-on-env target GPOMA-2682 ([1bfce98](https://github.com/gopaycommunity/gopay-js-sdk/commit/1bfce98af24693512262312bee8bc802c3ba1e95))
* **ci:** pair credentials with the chosen gateway in e2e-on-env GPOMA-2682 ([d4ed1ee](https://github.com/gopaycommunity/gopay-js-sdk/commit/d4ed1eea8d87ff42c47303f6cbbbd1ac7b49a72e))
* **ci:** refuse a production target by parsed host, not by substring GPOMA-2682 ([9385a12](https://github.com/gopaycommunity/gopay-js-sdk/commit/9385a12a6f635b5483086949af1800ea0c553280))
* **ci:** require https for the e2e-on-env target GPOMA-2682 ([d96440f](https://github.com/gopaycommunity/gopay-js-sdk/commit/d96440f804e1c191a882bafa950bb57b93d6159f))
* **ci:** run the API e2e suite in e2e-on-env, browser gateway specs only GPOMA-2682 ([3e5db58](https://github.com/gopaycommunity/gopay-js-sdk/commit/3e5db585c12f9121c994bca045753844bb1590f1))
* **ci:** take credentials off the e2e-on-env run form GPOMA-2682 ([9489e6e](https://github.com/gopaycommunity/gopay-js-sdk/commit/9489e6e7d7703dc6eae754411dde3aabb7df52dc))
* **deps:** refresh stale resolution pins and in-range devDependencies GPOMA-2682 ([8f5f66a](https://github.com/gopaycommunity/gopay-js-sdk/commit/8f5f66a8a6b4ff1bcc0ec8125795de31649e09dd))
* **test:** address David Kolář's review on PR #68 GPOMA-2682 ([a0fb9bd](https://github.com/gopaycommunity/gopay-js-sdk/commit/a0fb9bdf64d1fcc325990d4b54b00712029949ce))
* **test:** cover the last two v4 operations and name an environment outage GPOMA-2682 ([8fafb0f](https://github.com/gopaycommunity/gopay-js-sdk/commit/8fafb0f7759611529d68c57ea150d0fc94e64b41))
* **test:** type the shared test-env helper instead of silencing the import GPOMA-2682 ([1867514](https://github.com/gopaycommunity/gopay-js-sdk/commit/1867514b394b04999a3d44337854b72e066c104e))
* **types:** ship declarations a consumer can actually resolve GPOMA-2682 ([1ad39f0](https://github.com/gopaycommunity/gopay-js-sdk/commit/1ad39f033b0f83d08485b996a895101cd0888e31))

## [1.23.1](https://github.com/gopaycommunity/gopay-js-sdk/compare/1.23.0...1.23.1) (2026-09-25)


### Bug Fixes

* **example:** unmount the card form from the demo page GPOMA-2679 ([32a826d](https://github.com/gopaycommunity/gopay-js-sdk/commit/32a826df8df6d67229282c9c0313c746f20853b2))
* **logging:** address David Kolář's review on PR #67 GPOMA-2679 ([e25b047](https://github.com/gopaycommunity/gopay-js-sdk/commit/e25b0479b6122fbb99bf452c8e5712e5dd1be509))
* **logging:** keep the card form height summary readable under zoom and the back/forward cache GPOMA-2679 ([dd2dab4](https://github.com/gopaycommunity/gopay-js-sdk/commit/dd2dab44ee01e9bc8e9e7c79287fad16c2dfd27d))
* **logging:** name the params value type once GPOMA-2679 ([de22dc7](https://github.com/gopaycommunity/gopay-js-sdk/commit/de22dc75411d760e0bd58270cf025e9a67104fbc))
* **logging:** report a card form unmount as an unmount, not an error GPOMA-2679 ([2d22738](https://github.com/gopaycommunity/gopay-js-sdk/commit/2d22738427e34e42bac808b568809b93b559582a))
* **logging:** report how the card form's height behaves GPOMA-2679 ([6fa6b02](https://github.com/gopaycommunity/gopay-js-sdk/commit/6fa6b0273fa03cfcc46b8f7b37f7825e97c3a756))
* **logging:** stop calling a finished charge in flight at the terminal idle GPOMA-2679 ([811898a](https://github.com/gopaycommunity/gopay-js-sdk/commit/811898aeb1593a08b472ca382f49c8c607105941))

# [1.23.0](https://github.com/gopaycommunity/gopay-js-sdk/compare/1.22.0...1.23.0) (2026-09-23)


### Bug Fixes

* **browser-sdk:** Apple Pay availability and session handling, the 3DS watchdog, and js_event telemetry GPOMA-2668 ([ef01ead](https://github.com/gopaycommunity/gopay-js-sdk/commit/ef01ead7858a4bd0e43ba08afdaba6d446386003))
* **logging:** drop the leave-beacon flag that guards nothing GPOMA-2668 ([00e6638](https://github.com/gopaycommunity/gopay-js-sdk/commit/00e6638f5fdb1f3f19a8c3f0eb80bdb5ff96ea24))


### Features

* **example:** try Apple Pay availability and unmount from the demo page GPOMA-2668 ([024e361](https://github.com/gopaycommunity/gopay-js-sdk/commit/024e361441b3730c23841eedc4d010ff9723f3ba))

# [1.22.0](https://github.com/gopaycommunity/gopay-js-sdk/compare/1.21.0...1.22.0) (2026-09-22)


### Bug Fixes

* **browser-sdk:** stop a missing build constant from breaking the SDK GPOMA-2631 ([9c090b1](https://github.com/gopaycommunity/gopay-js-sdk/commit/9c090b155a20cda5011078a55de125ded459e06a))
* **logging:** drop Math.random from id generation GPOMA-2631 ([6acabd0](https://github.com/gopaycommunity/gopay-js-sdk/commit/6acabd006ee1d3fa61cd93503f475f10fa129ee6))
* **logging:** guard the one integrator callback left unwrapped GPOMA-2631 ([9ce23b8](https://github.com/gopaycommunity/gopay-js-sdk/commit/9ce23b80444bc772bb817bbe15f2440eb60620dc))
* **logging:** let the deferred rethrow be owned by the tests that cause it GPOMA-2631 ([2577808](https://github.com/gopaycommunity/gopay-js-sdk/commit/25778082197baa67e257247abaf5430937657f0e))
* **logging:** make the new scrub patterns linear GPOMA-2631 ([71dd0f6](https://github.com/gopaycommunity/gopay-js-sdk/commit/71dd0f6f0c73482fd3d68433081bbae7b8d0876e))
* **logging:** redact a token that ends a sentence GPOMA-2631 ([3866c69](https://github.com/gopaycommunity/gopay-js-sdk/commit/3866c6923edb422d199a059847d203403abbd978))
* **logging:** report one leave per page, not one per SDK instance GPOMA-2631 ([9a62b64](https://github.com/gopaycommunity/gopay-js-sdk/commit/9a62b64a46edfafb8c40b66dcd5db92256826590))
* **logging:** report the wallet errors that were being dropped GPOMA-2631 ([28d52b8](https://github.com/gopaycommunity/gopay-js-sdk/commit/28d52b8e01de98e3a6cf35610bd97bb1674e8786))
* **logging:** stop foreign text from reaching the log GPOMA-2631 ([2e0e00c](https://github.com/gopaycommunity/gopay-js-sdk/commit/2e0e00ccf84749968a513d007d5bf782da13d2e6))
* **logging:** stop the telemetry reporting things that did not happen GPOMA-2631 ([6376e27](https://github.com/gopaycommunity/gopay-js-sdk/commit/6376e27e22bba8a446e5f6535d2da8061c8266d4))
* **logging:** stop trusting two things that only look constant GPOMA-2631 ([0db5508](https://github.com/gopaycommunity/gopay-js-sdk/commit/0db5508e8d6ac87d328492194e139e4398fbe7df))


### Features

* **browser-sdk:** report lifecycle and diagnostic fields GPOMA-2631 ([a9fb22c](https://github.com/gopaycommunity/gopay-js-sdk/commit/a9fb22cb350b397f413ab9001e4920c5524f3abc))
* **browser-sdk:** send structured api_call and error events to gw-logger GPOMA-2631 ([1ed845d](https://github.com/gopaycommunity/gopay-js-sdk/commit/1ed845d1191dd4c7be493ad62b89831d60433d77))
* **core:** add a telemetry seam and time every HTTP call GPOMA-2631 ([5bc9848](https://github.com/gopaycommunity/gopay-js-sdk/commit/5bc9848059e051dc8341d441786e0b688b6683f7))
* **logging:** name the wallet and the reason when a button cannot be offered GPOMA-2631 ([1c7a24c](https://github.com/gopaycommunity/gopay-js-sdk/commit/1c7a24c6a65fe52d1604a94a1675dd42d2ec5125))
* **logging:** record auth-handler calls and mark the payment attach GPOMA-2631 ([7120fec](https://github.com/gopaycommunity/gopay-js-sdk/commit/7120fec72ba0ca6f9a1954363c459c63e223c532))
* **logging:** report the card form submit and wallet authorisation GPOMA-2631 ([00b5444](https://github.com/gopaycommunity/gopay-js-sdk/commit/00b54446d862d3448520a6c2d0a554c42ab9bf4a))
* **logging:** send the HTTP method with each api_call GPOMA-2631 ([35f2db1](https://github.com/gopaycommunity/gopay-js-sdk/commit/35f2db12ded7920cd4543558879a19c6e2b906f4))
* **logging:** stop swallowing the integrator's callback errors GPOMA-2631 ([a7be6a2](https://github.com/gopaycommunity/gopay-js-sdk/commit/a7be6a2bdf7bd04b0ab69d6d29819b4300e392ca))
* **wallets:** answer whether Apple Pay is available before mounting anything GPOMA-2631 ([051aa44](https://github.com/gopaycommunity/gopay-js-sdk/commit/051aa44636f44cd7713d55a67074c9cd7f9fafe5))
* **wallets:** tell a CSP refusal apart from an ad-blocker GPOMA-2631 ([b5dac3e](https://github.com/gopaycommunity/gopay-js-sdk/commit/b5dac3e61395f5a64620ddb5366d2046b8d866ff))

# [1.21.0](https://github.com/gopaycommunity/gopay-js-sdk/compare/1.20.0...1.21.0) (2026-09-21)


### Bug Fixes

* **browser-data:** attach method and endpoint to the HTTP error GPOMA-2647 ([2292c5f](https://github.com/gopaycommunity/gopay-js-sdk/commit/2292c5f47b557f00b76388c37a39a3c6b3e160c1))
* **cards:** report card form failures to onError GPOMA-2647 ([a2b8a5d](https://github.com/gopaycommunity/gopay-js-sdk/commit/a2b8a5d378b699f82cd51743a68a70494b5d7284))
* **cards:** report the mount guards and submit() to onError GPOMA-2647 ([06ab65d](https://github.com/gopaycommunity/gopay-js-sdk/commit/06ab65db1682a8774f2ff37cc8b73d1e043cf543))
* **core:** adopt the promise an async onError returns GPOMA-2647 ([e82031c](https://github.com/gopaycommunity/gopay-js-sdk/commit/e82031ccf2d5ca7d82887f3894737bc84ffcb0bf))
* **core:** keep the receiver when wrapping API methods GPOMA-2647 ([180b69a](https://github.com/gopaycommunity/gopay-js-sdk/commit/180b69a3dcf20aad21364ed7f5a547331457f623))
* **payments:** keep the attached payment id inside its endpoint GPOMA-2647 ([591e1ca](https://github.com/gopaycommunity/gopay-js-sdk/commit/591e1ca5cc08e29870885d112f1abe9cca2522a5))
* **wallets:** report Apple Pay and Google Pay failures to onError GPOMA-2647 ([8fb8370](https://github.com/gopaycommunity/gopay-js-sdk/commit/8fb83700cfa406b4418abe7ae50824f8ef9d43ce))


### Features

* **core:** report every SDK error to onError GPOMA-2647 ([1f0cc58](https://github.com/gopaycommunity/gopay-js-sdk/commit/1f0cc58c3cf723af7db65d07ac8c5bb27cae16a2))

# [1.20.0](https://github.com/gopaycommunity/gopay-js-sdk/compare/1.19.1...1.20.0) (2026-09-17)


### Bug Fixes

* **core:** escape RFC 3986 sub-delims in path segments ([fd9b8a2](https://github.com/gopaycommunity/gopay-js-sdk/commit/fd9b8a2320a3e6f4af568b755f3b4f02f3b2cb03))
* **core:** percent-encode URL path segments across every module GPOMA-2633 ([b7c4a08](https://github.com/gopaycommunity/gopay-js-sdk/commit/b7c4a087a1aeef0ff75bc939efb03f5b7851bc8f))
* **payments:** validate the goid in createPayment ([459240b](https://github.com/gopaycommunity/gopay-js-sdk/commit/459240b1a04b0c13659d22f9e431ec616b277e3f))


### Features

* **payments:** add cancelPayment and wire it into the example page GPOMA-2633 ([0f1c399](https://github.com/gopaycommunity/gopay-js-sdk/commit/0f1c39989a878c61dc28d5ecf107319d940f6b3e))

## [1.19.1](https://github.com/gopaycommunity/gopay-js-sdk/compare/1.19.0...1.19.1) (2026-09-15)


### Bug Fixes

* address CodeRabbit comments on PR 61 GPOMA-2629 ([915cf23](https://github.com/gopaycommunity/gopay-js-sdk/commit/915cf2302f1b161c665084cbb2ab7239851100cc))
* anchor codegen paths and harden the spec fetch GPOMA-2629 ([de5acfe](https://github.com/gopaycommunity/gopay-js-sdk/commit/de5acfeed642f1cf1caecbf9df38c9e59eda079f))
* **docs:** keep the internal spec hostname to CLAUDE.md only GPOMA-2629 ([5eb59d3](https://github.com/gopaycommunity/gopay-js-sdk/commit/5eb59d39f040a1efcd0e3c874a323c27bd2629b7))
* stage codegen outputs so a failed run leaves both alone GPOMA-2629 ([eed8bb0](https://github.com/gopaycommunity/gopay-js-sdk/commit/eed8bb06f428398fc76df38686e6bbed222cf7ed))
* update api from next spec GPOMA-2629 ([26f6727](https://github.com/gopaycommunity/gopay-js-sdk/commit/26f67279bd84f76c226ad892af919ba50388ee43))

# [1.19.0](https://github.com/gopaycommunity/gopay-js-sdk/compare/1.18.0...1.19.0) (2026-09-10)


### Bug Fixes

* **ci:** sync to github via deploy key and publish from the tag create event GPMOB-152 ([b498dd0](https://github.com/gopaycommunity/gopay-js-sdk/commit/b498dd06b901bd224a728e9ad1ddfab06dd50a71))
* **example:** match the production host case-insensitively GPOMA-2613 ([7096d72](https://github.com/gopaycommunity/gopay-js-sdk/commit/7096d7208f8cae0568168ac2862ec59b9918350e))
* **example:** pin the credentials promise and share the config keys GPOMA-2613 ([19d240a](https://github.com/gopaycommunity/gopay-js-sdk/commit/19d240aebe54c030203b9501fb76332af2df77d5))
* **test:** a negative amount is a 400 now, not a 422 GPOMA-2613 ([a15dc6d](https://github.com/gopaycommunity/gopay-js-sdk/commit/a15dc6d73bddfd45ce8ac31e59517f3aac517380))


### Features

* **example:** serve merchant credentials from /env.js at runtime GPOMA-2613 ([6693b8d](https://github.com/gopaycommunity/gopay-js-sdk/commit/6693b8dd6abbabdc7236de49f38a67bfd0b07552))

# [1.18.0](https://github.com/gopaycommunity/gopay-js-sdk/compare/1.17.0...1.18.0) (2026-09-09)


### Bug Fixes

* **example:** build recurrence dates from local parts, not UTC GPOMA-2592 ([8dbd17e](https://github.com/gopaycommunity/gopay-js-sdk/commit/8dbd17e2c93e556cc9d1a0e4b770b458c475b42b))
* **example:** clear the stale gateway banner and unpin the recurrence date GPOMA-2592 ([a09fae4](https://github.com/gopaycommunity/gopay-js-sdk/commit/a09fae4e24b798c27744bdb5833cbaa49c50c1a9))
* **sdk:** scope the create-to-charge claim and clean up after E2E GPOMA-2592 ([8c799f4](https://github.com/gopaycommunity/gopay-js-sdk/commit/8c799f49c2c7454a4791d7f74f806bd3159a33b8))
* **sdk:** stop awaitRecurrenceState waiting for states that cannot arrive GPOMA-2592 ([4c4ffaf](https://github.com/gopaycommunity/gopay-js-sdk/commit/4c4ffafdbb86d831505f1eededfca4555251aedd))


### Features

* **core:** regenerate types from the merged spec, adding recurrences GPOMA-2592 ([bd959f3](https://github.com/gopaycommunity/gopay-js-sdk/commit/bd959f34ff2e7b6f0301a09bbcfbf40c4270eea3))
* **sdk:** add the recurrences module, with example and tests GPOMA-2592 ([3a90d70](https://github.com/gopaycommunity/gopay-js-sdk/commit/3a90d703962ddc187f642b123f5fadcfde68dce7))

# [1.17.0](https://github.com/gopaycommunity/gopay-js-sdk/compare/1.16.0...1.17.0) (2026-09-07)


### Bug Fixes

* **example:** clear the stale 3DS banner and prefer the requested cert GPOMA-2585 ([71a326d](https://github.com/gopaycommunity/gopay-js-sdk/commit/71a326d902fc27404d8c77658299d8a1cc4033fe))
* **example:** follow the 3DS challenge through on the server card-token charge GPOMA-2585 ([9d7d24b](https://github.com/gopaycommunity/gopay-js-sdk/commit/9d7d24ba50da53436f2ad60b3326839765de31a8))
* **example:** follow the charge through on the encrypted server panel too GPOMA-2585 ([613b376](https://github.com/gopaycommunity/gopay-js-sdk/commit/613b3761b2dbbf6150e0b8b2b2d78478ba27a9c3))
* **example:** honour GOPAY_PAYMENTS_V4_ENVIRONMENT instead of hardcoding sandbox GPOMA-2585 ([a609da4](https://github.com/gopaycommunity/gopay-js-sdk/commit/a609da46c9d2ccf825d0938a820fd17fbc09d198))
* **example:** pass the polling options to the browser SDK's awaitChargeState GPOMA-2585 ([8ec7327](https://github.com/gopaycommunity/gopay-js-sdk/commit/8ec7327857985363d356d6e6eaf8622002e39c7a))
* **example:** prefill the payment ID from the gateway return URL GPOMA-2585 ([816bafa](https://github.com/gopaycommunity/gopay-js-sdk/commit/816bafa536f77d72738685a9d93fcbeafb8ff5d7))
* **example:** surface charge errors and unblock HMR under a custom hostname GPOMA-2585 ([9bee816](https://github.com/gopaycommunity/gopay-js-sdk/commit/9bee816c42220dd842dd67ec35394b6a579161a5))


### Features

* **example:** challenge preference selector on both server card charges GPOMA-2585 ([9379f00](https://github.com/gopaycommunity/gopay-js-sdk/commit/9379f0097db206ae4b5f70959c82203522f318f1))
* **example:** collect browser_data in the browser section and prefill it into the server charges GPOMA-2585 ([f41b700](https://github.com/gopaycommunity/gopay-js-sdk/commit/f41b70051f3d7847435b32cba285a785075eeba2))
* **example:** discover the dev certificate instead of hard-coding one GPOMA-2585 ([1d73103](https://github.com/gopaycommunity/gopay-js-sdk/commit/1d73103b78400c336ce6575da2674d0c6f247b96))
* **example:** prefill the tokenized card token into the charge panel GPOMA-2585 ([37935d3](https://github.com/gopaycommunity/gopay-js-sdk/commit/37935d373f3c4934f7ee373b53163fefa09384d0))

# [1.16.0](https://github.com/gopaycommunity/gopay-js-sdk/compare/1.15.0...1.16.0) (2026-09-02)


### Bug Fixes

* **example:** let the writer say it is appending GPOMA-2574 ([45ee215](https://github.com/gopaycommunity/gopay-js-sdk/commit/45ee2150c31a5e15e3538d20876be6129757b478))
* **example:** read a fresh payload from the top, follow only appends GPOMA-2574 ([3c40eb0](https://github.com/gopaycommunity/gopay-js-sdk/commit/3c40eb0d389dfe64ce1c5e602a12bc228cbab557))
* **example:** route every append through appendOutput GPOMA-2574 ([0076063](https://github.com/gopaycommunity/gopay-js-sdk/commit/0076063627f4a27a395dc41f792c104e167ef454))
* read the age gate in the unit Yarn actually uses GPOMA-2574 ([9f79341](https://github.com/gopaycommunity/gopay-js-sdk/commit/9f793411a776a13819462f7ba1253bb9199f481d))
* **sdk:** typecheck the test files, and fix the five things that found GPOMA-2574 ([5063d9a](https://github.com/gopaycommunity/gopay-js-sdk/commit/5063d9abe6bfc57fab7195ffd089800c1b753f38))
* upgrade the five advisory-carrying transitive deps GPOMA-2574 ([61310a4](https://github.com/gopaycommunity/gopay-js-sdk/commit/61310a4343ebaaa76b91759ecb6499d697936f56))


### Features

* **browser-sdk:** carry the card form's three new theme keys GPOMA-2574 ([2c687dd](https://github.com/gopaycommunity/gopay-js-sdk/commit/2c687dd0574b285c430e4ef5b4cc0c02592cfb80))
* **example:** cap the output panels and keep them at the newest line GPOMA-2574 ([39caf3b](https://github.com/gopaycommunity/gopay-js-sdk/commit/39caf3bd17c2f66bf5ad012b1371b7557928b5d2))
* **sdk:** add the payment links module, with example and tests GPOMA-2574 ([4d573fe](https://github.com/gopaycommunity/gopay-js-sdk/commit/4d573feec8be6628e6f603fc4405852ed4ab9f10))

# [1.15.0](https://github.com/gopaycommunity/gopay-js-sdk/compare/1.14.3...1.15.0) (2026-08-28)


### Bug Fixes

* **cards:** abort the charge when unmount runs during direct-charge GPOMA-2512 ([dd20169](https://github.com/gopaycommunity/gopay-js-sdk/commit/dd2016901161c373f97c59c97a8c4b11c03445ea))
* **cards:** address CodeRabbit review comments GPOMA-2510 ([d1f6388](https://github.com/gopaycommunity/gopay-js-sdk/commit/d1f6388c6449d1f84ec6c61ce7858a0ab32188fe))
* **cards:** scope the card form session to the mount that owns it GPOMA-2512 ([0e14906](https://github.com/gopaycommunity/gopay-js-sdk/commit/0e14906029cead7f7c833bbdb676d30d8571b1e8))
* **cards:** validate field error values against the protocol GPOMA-2510 ([9662c86](https://github.com/gopaycommunity/gopay-js-sdk/commit/9662c86993b7921bbd6fe686f93c95bdb02192f3))
* **payments:** keep browser_data.ip optional for consumers GPOMA-2556 ([e370cc0](https://github.com/gopaycommunity/gopay-js-sdk/commit/e370cc0fdda0cd1938d8af5ea2aa226b2106022e))
* **payments:** keep the browser data timeout armed through the body read GPOMA-2556 ([807b4d5](https://github.com/gopaycommunity/gopay-js-sdk/commit/807b4d5a2c37f8a0070b2d9763c25c78e61d90e1))
* **payments:** keep the payment session alive when browser data fails GPOMA-2556 ([74ab63f](https://github.com/gopaycommunity/gopay-js-sdk/commit/74ab63f57f09b37730f90bc1d8541a6076ee46c3))
* **payments:** validate the browser data response shape GPOMA-2556 ([c412c96](https://github.com/gopaycommunity/gopay-js-sdk/commit/c412c96da8025581e7610a10a89ca61879e3e02c))


### Features

* **cards:** sync iframe protocol and expose field errors GPOMA-2510 ([8a96464](https://github.com/gopaycommunity/gopay-js-sdk/commit/8a9646489bb14f4a65eaeea523b76ab7c416a1f2))
* **payments:** fetch browser data from the API before charging GPOMA-2556 ([e4f6e54](https://github.com/gopaycommunity/gopay-js-sdk/commit/e4f6e54811be5fec69d5e353f065e2f8c0fdaa12))

## [1.14.3](https://github.com/gopaycommunity/gopay-js-sdk/compare/1.14.2...1.14.3) (2026-08-26)


### Bug Fixes

* **release:** bound the dispatch range to the run that produced it GPOMA-2417 ([ae0cce8](https://github.com/gopaycommunity/gopay-js-sdk/commit/ae0cce85612d72845c65d8a5afb14dc48a7869da))
* **release:** dispatch every tag a release created, not just the head one GPOMA-2417 ([9a85417](https://github.com/gopaycommunity/gopay-js-sdk/commit/9a85417ca4c4f12d2dbb040508ea1ae8335829f2))
* **release:** dispatch the npm publish from the GitHub sync step GPOMA-2417 ([9031762](https://github.com/gopaycommunity/gopay-js-sdk/commit/9031762ab265d1aff0e3195fde17eddb5004697b))
* **release:** enable Corepack before setup-node GPOMA-2417 ([fbfdbc0](https://github.com/gopaycommunity/gopay-js-sdk/commit/fbfdbc08ea696f7056f94740bfd6f7cf1d3778e8))
* **release:** identify the dispatched run by a unique dispatch id GPOMA-2417 ([bec2314](https://github.com/gopaycommunity/gopay-js-sdk/commit/bec2314b61f303c65933093f95c24419adec3a21))
* **release:** only accept the publish run this dispatch created GPOMA-2417 ([dafd647](https://github.com/gopaycommunity/gopay-js-sdk/commit/dafd647a264a0c2dd7d15616eae2d40b46484958))
* **release:** wait for the dispatched publish and fail if it did not happen GPOMA-2417 ([c763e4d](https://github.com/gopaycommunity/gopay-js-sdk/commit/c763e4dc32ab608365fdc127a6e501e1ee396236))

## [1.14.2](https://github.com/gopaycommunity/gopay-js-sdk/compare/1.14.1...1.14.2) (2026-08-25)


### Bug Fixes

* **release:** drop the dead NPM_PUSH_TOKEN export from the release step GPOMA-2417 ([843ff7e](https://github.com/gopaycommunity/gopay-js-sdk/commit/843ff7e13cde9c25ec329784d37610430d3e9d4a))
* **release:** fail closed on registry errors and pin publish actions GPOMA-2417 ([bce1dfa](https://github.com/gopaycommunity/gopay-js-sdk/commit/bce1dfa8b07f183c888482a4e06d78a636fa105e))
* **release:** publish both JS SDKs to npm via trusted publishing GPOMA-2417 ([ed59273](https://github.com/gopaycommunity/gopay-js-sdk/commit/ed59273a0b87c4c2725d002bc21232925bfa552c))
* **release:** serialize publishes per package and pin the npm registry GPOMA-2417 ([ec7df32](https://github.com/gopaycommunity/gopay-js-sdk/commit/ec7df32ce13736438532bac106a9e5d1d69385e9))

## [1.14.1](https://github.com/gopaycommunity/gopay-js-sdk/compare/1.14.0...1.14.1) (2026-08-21)


### Bug Fixes

* **test:** bound the terminal-refund spec and address review GPOMA-2542 ([e5c91d0](https://github.com/gopaycommunity/gopay-js-sdk/commit/e5c91d013a4e3a13b7814e627f17473c94e0d5cb))
* **test:** cover awaitRefundState in e2e and the example app GPOMA-2542 ([92233c9](https://github.com/gopaycommunity/gopay-js-sdk/commit/92233c979da3a5673c979e01afa723477597268b))
* **test:** report the terminal-refund spec as skipped, not passed GPOMA-2542 ([1d2b2a6](https://github.com/gopaycommunity/gopay-js-sdk/commit/1d2b2a6982a3d1c883d5e0a2584410fcd39cf9cf))

# [1.14.0](https://github.com/gopaycommunity/gopay-js-sdk/compare/1.13.0...1.14.0) (2026-08-20)


### Features

* **refunds:** add awaitRefundState GPOMA-2520 ([fa9db96](https://github.com/gopaycommunity/gopay-js-sdk/commit/fa9db96d7d04c5425f81bf4c4e87b546a58b906e))

# [1.13.0](https://github.com/gopaycommunity/gopay-js-sdk/compare/1.12.0...1.13.0) (2026-08-20)


### Bug Fixes

* **example:** reject non-integer refund amounts GPOMA-2520 ([4c60804](https://github.com/gopaycommunity/gopay-js-sdk/commit/4c60804584af0a8b58f151b7491b49a63a13175a))
* **refunds:** accept request options on the refund methods GPOMA-2520 ([dd4853d](https://github.com/gopaycommunity/gopay-js-sdk/commit/dd4853d59c1c59c26d8eb84b254a6a2ef42ef921))


### Features

* **refunds:** restore refunds module and regenerate types GPOMA-2520 ([1fb368c](https://github.com/gopaycommunity/gopay-js-sdk/commit/1fb368ceb1aae1b83be1cbe918a0053eab2ec9be))

# [1.12.0](https://github.com/gopaycommunity/gopay-js-sdk/compare/1.11.0...1.12.0) (2026-08-11)


### Bug Fixes

* **wallets:** address code review on Apple Pay SDK loading GPOMA-2488 ([3ed82ec](https://github.com/gopaycommunity/gopay-js-sdk/commit/3ed82ec3157fcd0c407a593c5dc7735089734571))
* **wallets:** address review comments on PR 49 GPOMA-2488 ([0db3858](https://github.com/gopaycommunity/gopay-js-sdk/commit/0db385853725dceda1cb5cc84b25b1e656a88bcf))


### Features

* **wallets:** load the 1.latest apple-pay-sdk build GPOMA-2488 ([579beb5](https://github.com/gopaycommunity/gopay-js-sdk/commit/579beb50b5d7d8b977446f9146c0d4850debecf4))

# [1.11.0](https://github.com/gopaycommunity/gopay-js-sdk/compare/1.10.0...1.11.0) (2026-08-03)


### Bug Fixes

* keep the Payments.yaml snapshot aligned with the next spec GPOMA-2477 ([3682ba6](https://github.com/gopaycommunity/gopay-js-sdk/commit/3682ba67a37af16acbe2ad6db615dca153e16fb6))


### Features

* update generated types from the next spec GPOMA-2477 ([bdff2be](https://github.com/gopaycommunity/gopay-js-sdk/commit/bdff2be9aa491439e02e18e5a4d203c1b0c652c1))


### BREAKING CHANGES

* `BrowserData.user_agent` and `BrowserData.javascript_enabled`
are now required. Consumers of @gopaycz/gopay-js-sdk that hand-build
`browser_data` instead of using the browser SDK's `collectBrowserData()` must
supply both fields. The API rejects charge requests without them.

# [1.10.0](https://github.com/gopaycommunity/gopay-js-sdk/compare/1.9.5...1.10.0) (2026-08-01)


### Bug Fixes

* address remaining review comments from PR 46 GPOMA-2473 ([0e9ee61](https://github.com/gopaycommunity/gopay-js-sdk/commit/0e9ee614f2bc8ea4d3dec6a094dfc5140e28402a))
* cap both packages at the 1.x version line GPOMA-2473 ([dfdbe59](https://github.com/gopaycommunity/gopay-js-sdk/commit/dfdbe59f9baa739d81eaff1c1d4cffe76169c0ea))


### Features

* **browser-sdk:** send required accept_header in browser_data GPOMA-2473 ([fde132e](https://github.com/gopaycommunity/gopay-js-sdk/commit/fde132e0f8de712fdaf5d0da636ad0452f0a8914))


### BREAKING CHANGES

* **browser-sdk:** BrowserData['accept_header'] is now required. Consumers
constructing browser_data by hand must supply it; consumers forwarding
collectBrowserData() output are unaffected.

## [1.9.5](https://github.com/gopaycommunity/gopay-js-sdk/compare/1.9.4...1.9.5) (2026-07-24)


### Bug Fixes

* **browser-sdk:** document missing awaitPaymentStatus() in Flow B methods table GPOMA-2451 ([a324093](https://github.com/gopaycommunity/gopay-js-sdk/commit/a324093e83451c1560f3b4868d3c681762795fc4))
* remove refunds/recurrences/payment-links (unfinished endpoints removed from schema) GPOMA-2451 ([e8bef04](https://github.com/gopaycommunity/gopay-js-sdk/commit/e8bef04babdd16feb2333fa3f7d9cab5bcdce9d2))
* symlink gitignored secrets/certs into worktrees via post-checkout hook GPOMA-2451 ([035f974](https://github.com/gopaycommunity/gopay-js-sdk/commit/035f9745b5f778b5373b907503c5cdfdb2febf34))

## [1.9.4](https://github.com/gopaycommunity/gopay-js-sdk/compare/1.9.3...1.9.4) (2026-07-23)


### Bug Fixes

* address CodeRabbit review comments GPOMA-2444 ([be2c2a5](https://github.com/gopaycommunity/gopay-js-sdk/commit/be2c2a5c0251adbfe526e73612256e561c38a948))
* force-push GitHub mirror since prior history is unrelated (orphan) GPOMA-2444 ([3e66b75](https://github.com/gopaycommunity/gopay-js-sdk/commit/3e66b75122677e3fda612dfcc2e525e98923312f))
* suppress 8 dev-dependency CVE advisories (fix versions quarantined) GPOMA-2444 ([049d9da](https://github.com/gopaycommunity/gopay-js-sdk/commit/049d9da8ff796050f0b57bcccda10b0bf7429456))
* use pinned semantic-release for release-preview, dedupe into a script GPOMA-2444 ([c1c4c49](https://github.com/gopaycommunity/gopay-js-sdk/commit/c1c4c49c5d3748afeddedc187175ffd4d73407b5))

## [1.9.3](https://github.com/gopaycommunity/gopay-js-sdk/compare/1.9.2...1.9.3) (2026-07-22)


### Bug Fixes

* update SDK default base URLs to match new API domain GPOMA-2444 ([3159c73](https://github.com/gopaycommunity/gopay-js-sdk/commit/3159c7381e7b565f802eddef4d3b30581a8ee1f7))

## [1.9.2](https://github.com/gopaycommunity/gopay-js-sdk/compare/1.9.1...1.9.2) (2026-07-20)


### Bug Fixes

* sanitize remaining Apple Pay/Google Pay output panels GPOMA-2435 ([8d8f562](https://github.com/gopaycommunity/gopay-js-sdk/commit/8d8f56271e1fc9d9afceee3ce3f72c5d25463e86))
* sanitize remaining example app output panels GPOMA-2435 ([5a7b5a7](https://github.com/gopaycommunity/gopay-js-sdk/commit/5a7b5a71723f78c70b426cfaf9d26db905740756))

## [1.9.1](https://github.com/gopaycommunity/gopay-js-sdk/compare/1.9.0...1.9.1) (2026-07-20)


### Bug Fixes

* add repository/homepage metadata so npm links to GitHub mirror GPOMA-2423 ([630aa16](https://github.com/gopaycommunity/gopay-js-sdk/commit/630aa1644c5153212e54e0a0380d4be939cb62d5))
* correct codegen doc location in CLAUDE.md GPOMA-2423 ([8d2dd22](https://github.com/gopaycommunity/gopay-js-sdk/commit/8d2dd22616617b36d499f190ba1547c8c64cbda4))
* fetch the next spec for codegen, reference only the public spec in docs GPOMA-2423 ([ff2cd30](https://github.com/gopaycommunity/gopay-js-sdk/commit/ff2cd30ca5295cd7f192dbd4bfe71f62783dc8a3))
* pin semantic-release repositoryUrl to git origin GPOMA-2423 ([dbfbab6](https://github.com/gopaycommunity/gopay-js-sdk/commit/dbfbab617b8f10ecd27dee6f0a88db33b3bdb085))

# [1.9.0](https://github.com/gopaycommunity/gopay-js-sdk/compare/1.8.1...1.9.0) (2026-07-09)


### Features

* sync CardFormTheme boxed input fields from gw-ui-cc-v4 GPOMA-2400 ([6f28e0b](https://github.com/gopaycommunity/gopay-js-sdk/commit/6f28e0bbb312e1dfb9d7b19da25d52247b3cc294))

## [1.8.1](https://github.com/gopaycommunity/gopay-js-sdk/compare/1.8.0...1.8.1) (2026-07-09)


### Bug Fixes

* address CodeRabbit / reviewer comments GPOMA-2398 ([459ebae](https://github.com/gopaycommunity/gopay-js-sdk/commit/459ebae9247c9f4a81048660d92721c3f8d97a38))
* update internal readme and add more badges GPOMA-2398 ([bb452a3](https://github.com/gopaycommunity/gopay-js-sdk/commit/bb452a3aa672302e6b0443d05fcbb4c943e02bbd))

# [1.8.0](https://github.com/gopaycommunity/gopay-js-sdk/compare/1.7.1...1.8.0) (2026-07-08)


### Bug Fixes

* suppress js-yaml CVE-1121860 pending age-gate (audit) GPOMA-2398 ([2cc80b6](https://github.com/gopaycommunity/gopay-js-sdk/commit/2cc80b69082d3b851b17cc52da8a7a76a8e7eb41))


### Features

* **ci:** introduce internal README and stop mirroring it to GitHub GPOMA-2398 ([11c0ff9](https://github.com/gopaycommunity/gopay-js-sdk/commit/11c0ff99c1e56f867c37fd2c67b9e9328ac6ec08))

## [1.7.1](https://github.com/gopaycommunity/gopay-js-sdk/compare/1.7.0...1.7.1) (2026-06-29)


### Bug Fixes

* add fancy npm badges GPOMA-2375 ([9a8f3a7](https://github.com/gopaycommunity/gopay-js-sdk/commit/9a8f3a76661d069a5b23791759062e3b39a8b21a))

# [1.7.0](https://github.com/gopaycommunity/gopay-js-sdk/compare/1.6.7...1.7.0) (2026-06-29)


### Bug Fixes

*  use api from production link GPOMA-2375 ([51e1574](https://github.com/gopaycommunity/gopay-js-sdk/commit/51e157458f0f54a18a1460f4754df3c5103a560f))
* **audit:** suppress git-raw-commits deprecation GPOMA-2375 ([35f2379](https://github.com/gopaycommunity/gopay-js-sdk/commit/35f237916d8581427bb9b358ffa20e0c07e9fc82))
* **browser-sdk:** guard attachPayment() against re-call while card form mounted D1 GPOMA-2375 ([41fa86d](https://github.com/gopaycommunity/gopay-js-sdk/commit/41fa86d19957c6e1b0c94c491f2dfb8db438330e))
* **cards,polling,wallets,http:** code bugs B1 B2 B3 B6 D3 GPOMA-2375 ([55228e3](https://github.com/gopaycommunity/gopay-js-sdk/commit/55228e3c5e0de30fa0934fddb31ff53ef6f2b5a7))
* **cards:** use cardFormSessionActive flag to close race in isCardFormMounted (D1) GPOMA-2375 ([b1d85c5](https://github.com/gopaycommunity/gopay-js-sdk/commit/b1d85c5531b512c2d7160c693fe22c92e40d1cf9))
* **polling:** forward abort signal to per-poll client.get() GPOMA-2375 ([5d36270](https://github.com/gopaycommunity/gopay-js-sdk/commit/5d36270589fe92e6b690276e47dd474bf99d58e8))
* update push instructions GPOMA-2375 ([160ce7e](https://github.com/gopaycommunity/gopay-js-sdk/commit/160ce7e98c1143abe34e081153cc5bec7c418027))


### Features

* **api:** wire AbortSignal through public payment methods (D4) GPOMA-2375 ([a23bd08](https://github.com/gopaycommunity/gopay-js-sdk/commit/a23bd08e6b99fa89901a7813f581adfdfae91a2d))
* **errors,polling:** attach chargeState to CHARGE_FAILED error for catch callers D2 GPOMA-2375 ([26f1f38](https://github.com/gopaycommunity/gopay-js-sdk/commit/26f1f38470c47b008684de17eb742f0c820ba1a3))
* **http:** add AbortSignal to RequestOptions and thread into all fetch calls D4 GPOMA-2375 ([81c2721](https://github.com/gopaycommunity/gopay-js-sdk/commit/81c27211fabefc5de47b7211aad9b73403bc5755))
* **payments:** add awaitPaymentStatus() polling helper for QR and bank-transfer flows M1 GPOMA-2375 ([10b447a](https://github.com/gopaycommunity/gopay-js-sdk/commit/10b447a8202607afc9b737aa44f4ae7ed8a1fce3))
* **scopes:** export GoPayScopes constants and combineScopes helper M2 GPOMA-2375 ([74b94f8](https://github.com/gopaycommunity/gopay-js-sdk/commit/74b94f84e2c815789c4842d088e7ddc43eba8e64))

## [1.6.7](https://github.com/gopaycommunity/gopay-js-sdk/compare/1.6.6...1.6.7) (2026-06-24)


### Bug Fixes

* clarify theming link GPOMA-2364 ([dca521f](https://github.com/gopaycommunity/gopay-js-sdk/commit/dca521f92fce78714d5ae5ee0ae2052f75f160f4))
* rename env filename GPOMA-2364 ([5eed047](https://github.com/gopaycommunity/gopay-js-sdk/commit/5eed047b701a3350370c6da2467bdcb2bbacf356))
* rename remaining GP_GW_JS_SDK_* refs and make BASE_URL optional in e2e config GPOMA-2364 ([4e4774b](https://github.com/gopaycommunity/gopay-js-sdk/commit/4e4774b1a8e4f5948f8674e3805568ba9aa4b445))
* run tests on local node GPOMA-2364 ([a54e7fa](https://github.com/gopaycommunity/gopay-js-sdk/commit/a54e7facda750dcc423fdca0ae7142b93cc9344d))
* update env example GPOMA-2364 ([fe2a3ea](https://github.com/gopaycommunity/gopay-js-sdk/commit/fe2a3eaa86ab5ef2c77ed3e2016f3069b5d5ff2e))
* update README env var names to GOPAY_PAYMENTS_V4_ prefix GPOMA-2364 ([cb3a07a](https://github.com/gopaycommunity/gopay-js-sdk/commit/cb3a07a056a10fd3d90f0d20fa147e7ddfb4a34f))

## [1.6.6](https://github.com/gopaycommunity/gopay-js-sdk/compare/1.6.5...1.6.6) (2026-06-17)


### Bug Fixes

* address CodeRabbit review comments GPOMA-2349 ([be17af5](https://github.com/gopaycommunity/gopay-js-sdk/commit/be17af5dfb86743b9369028c9e493a406f0c0fc4))
* address David Kolář reviewer comments GPOMA-2349 ([698a1c6](https://github.com/gopaycommunity/gopay-js-sdk/commit/698a1c624792013fe67f91c832665b9d7f9e9386))
* guard awaitOptions.onStateChange in cards awaitChargeState GPOMA-2349 ([fa2b8a8](https://github.com/gopaycommunity/gopay-js-sdk/commit/fa2b8a802630d2786ec70a7783166d247ce27523))
* guard awaitOptions.onStateChange in runChargeFlow GPOMA-2349 ([8f94a75](https://github.com/gopaycommunity/gopay-js-sdk/commit/8f94a753b497964aadc8bbee6f9a8783459ed7c8))
* improve loading spinner GPOMA-2349 ([6be74be](https://github.com/gopaycommunity/gopay-js-sdk/commit/6be74be5c66a003e0190e3491be8a0e38b3829e2))
* suppress all dependency audit advisories (dev toolchain only) GPOMA-2349 ([b0c91ec](https://github.com/gopaycommunity/gopay-js-sdk/commit/b0c91ec2fc514965610462385f90d958b18b04c6))
* suppress fast-uri HIGH advisories GPOMA-2349 ([af9aa16](https://github.com/gopaycommunity/gopay-js-sdk/commit/af9aa1663aeccab2ca940f1468c21bfebee8f164))
* update stress test to use new internal loading-spinner path GPOMA-2349 ([5ed3751](https://github.com/gopaycommunity/gopay-js-sdk/commit/5ed3751bc5dbe823b46a610b87d20df3e069e288))

## [1.6.5](https://github.com/gopaycommunity/gopay-js-sdk/compare/1.6.4...1.6.5) (2026-06-16)


### Bug Fixes

* add k8s domain to readme  GPOMA-2322 ([beb0923](https://github.com/gopaycommunity/gopay-js-sdk/commit/beb0923d7221c4c6492702d667d2570068ae8a63))
* add stress test GPOMA-2322 ([9fa803f](https://github.com/gopaycommunity/gopay-js-sdk/commit/9fa803f32eff2857e4234a79b624a4be4ff63189))
* address CodeRabbit comments — stress test improvements and engines field GPOMA-2322 ([8e6e56b](https://github.com/gopaycommunity/gopay-js-sdk/commit/8e6e56b410718f91bf7787b04f9b124472800305))
* disallow setting origin in applepay GPOMA-2322 ([cea3180](https://github.com/gopaycommunity/gopay-js-sdk/commit/cea318090ce086453cfa466310f9d85eb2a72e09))
* don't await ctrl.result after cancel — CANCELED keeps result pending for retry GPOMA-2322 ([ccaadac](https://github.com/gopaycommunity/gopay-js-sdk/commit/ccaadac22a49e378f7f0135efdb47659f84a2fb2))
* remove checkout example entry from Vite build and serve.js GPOMA-2322 ([88ae654](https://github.com/gopaycommunity/gopay-js-sdk/commit/88ae6548fa36300cee9fa2643611f3afe63088aa))
* remove return_url from charge GPOMA-2322 ([4715cb1](https://github.com/gopaycommunity/gopay-js-sdk/commit/4715cb1f66066bb79cec26b66526377193f4d37c))
* update tests to match new startApplePaySession signature (no origin param) GPOMA-2322 ([8d3717b](https://github.com/gopaycommunity/gopay-js-sdk/commit/8d3717b4d12ad10ed84d45bd73b410f099103847))

## [1.6.4](https://github.com/gopaycommunity/gopay-js-sdk/compare/1.6.3...1.6.4) (2026-06-11)


### Bug Fixes

* correct duplicate id on failure status block in checkout example GPOMA-2322 ([d581d44](https://github.com/gopaycommunity/gopay-js-sdk/commit/d581d44d7c8caf034ead8e3e6ae3eabd8a446234))
* default also server in checkout example GPOMA-2322 ([9468a1b](https://github.com/gopaycommunity/gopay-js-sdk/commit/9468a1bef8c1830a1a99397efb9c8c2dd7dcbb13))
* make success and failure appear the same to ensure demo success GPOMA-2322 ([c1f6a93](https://github.com/gopaycommunity/gopay-js-sdk/commit/c1f6a93753d37887097a146fea6ce11096a88e23))
* replace example logo image GPOMA-2322 ([463a5ec](https://github.com/gopaycommunity/gopay-js-sdk/commit/463a5ec8280c3e5bfb5683b8ba5dd46dfd37a70a))

## [1.6.3](https://github.com/gopaycommunity/gopay-js-sdk/compare/1.6.2...1.6.3) (2026-06-11)


### Bug Fixes

* hardcode dev credentials  GPOMA-2322 ([a4a703a](https://github.com/gopaycommunity/gopay-js-sdk/commit/a4a703a771891e719bed8a2bb5cccbf829a83c17))
* improve browser readme GPOMA-2322 ([019c938](https://github.com/gopaycommunity/gopay-js-sdk/commit/019c9382a1f2da05099ae66cac6358661971e679))

## [1.6.2](https://github.com/gopaycommunity/gopay-js-sdk/compare/1.6.1...1.6.2) (2026-06-11)


### Bug Fixes

* address CodeRabbit README comments GPOMA-2322 ([3b26d9c](https://github.com/gopaycommunity/gopay-js-sdk/commit/3b26d9ceeb3cfcfa4971c0a1959d628ffbabaa53))
* disable npm push, token requires 2fa GPOMA-2322 ([4a45ccf](https://github.com/gopaycommunity/gopay-js-sdk/commit/4a45ccf3b515b9e0804bb33afed868144af88bcb))
* reformat audit suppression entries to multi-line style GPOMA-2322 ([ad66e57](https://github.com/gopaycommunity/gopay-js-sdk/commit/ad66e57c8e30b27e15d49efd8a2c0c6c2b2df09b))
* suppress age-gated audit advisories GPOMA-2322 ([4738442](https://github.com/gopaycommunity/gopay-js-sdk/commit/4738442ef914c9df8848a34b2d2beb41a21ef292))
* update stale comment in release configs to reflect disabled npm publishing GPOMA-2322 ([506d0b5](https://github.com/gopaycommunity/gopay-js-sdk/commit/506d0b5924b74bbbd35c7ac9fe563ab47afbbda0))

## [1.6.1](https://github.com/gopaycommunity/gopay-js-sdk/compare/1.6.0...1.6.1) (2026-06-11)


### Bug Fixes

* add red theme GPOMA-2322 ([699be57](https://github.com/gopaycommunity/gopay-js-sdk/commit/699be57fbf2264d5c96c0988567822adb0e13b58))
* focus iframe GPOMA-2322 ([af8000e](https://github.com/gopaycommunity/gopay-js-sdk/commit/af8000edfc790018aaba35a173450d777c9b96f6))
* gopay branding on payment card GPOMA-2322 ([34eccd4](https://github.com/gopaycommunity/gopay-js-sdk/commit/34eccd413ef30abe6f1bcf8d371c8413e4839081))
* pretend always success GPOMA-2322 ([c3ff991](https://github.com/gopaycommunity/gopay-js-sdk/commit/c3ff991d3a8f67d19802357fe30b79e18b0efab8))
* readme detail on npm push  GPOMA-2322 ([0310bcb](https://github.com/gopaycommunity/gopay-js-sdk/commit/0310bcb02c8fa18a157412c549b84a330d35e083))

# [1.6.0](https://github.com/gopaycommunity/gopay-js-sdk/compare/1.5.5...1.6.0) (2026-06-11)


### Bug Fixes

* address CodeRabbit / reviewer comments GPOMA-2322 ([0fc7a11](https://github.com/gopaycommunity/gopay-js-sdk/commit/0fc7a11a4a14148d365a1db596aa1b38e29cf259))
* address CodeRabbit / reviewer comments GPOMA-2322 ([bcbc1e5](https://github.com/gopaycommunity/gopay-js-sdk/commit/bcbc1e50cd13d9759ec6b8e1ad857e612f655a9f))
* deduplicate lockfile and move sonar into parallel block GPOMA-2322 ([c67cfcc](https://github.com/gopaycommunity/gopay-js-sdk/commit/c67cfccbae0a0a4fee4f0aa80cf608227b680b8a))
* pipeline steps optimize GPOMA-2322 ([04d727b](https://github.com/gopaycommunity/gopay-js-sdk/commit/04d727b926132662eaeccf787096d7f8fbbece8d))
* release GPOMA-2322 ([e4941d5](https://github.com/gopaycommunity/gopay-js-sdk/commit/e4941d5c7713684b5671e4c1c455ee2a397e2412))
* release GPOMA-2322 ([adf6825](https://github.com/gopaycommunity/gopay-js-sdk/commit/adf6825eeafa9dceb33bcf1e99c90d733d59ec52))
* revert sonar to run after tests (needs coverage artifacts) GPOMA-2322 ([8aa4c5d](https://github.com/gopaycommunity/gopay-js-sdk/commit/8aa4c5dcacde5bdb57228bdd354cd00a5e7cfd62))
* update Dockerfile workspace name to @gopaycz/gopay-js-sdk GPOMA-2322 ([f69640e](https://github.com/gopaycommunity/gopay-js-sdk/commit/f69640e41c9ce8a908f9c71b30a0572ee9eec044))


### Features

* add demo checkout page GPOMA-2322 ([2bfd9de](https://github.com/gopaycommunity/gopay-js-sdk/commit/2bfd9de62c4cfc888abac2e3e1aa9dd10a93800b))
* set up npm publish GPOMA-2322 ([ce5d8f0](https://github.com/gopaycommunity/gopay-js-sdk/commit/ce5d8f0765fb32efb244b24e945eb38561e02813))

## [1.5.5](https://github.com/gopaycommunity/gopay-js-sdk/compare/1.5.4...1.5.5) (2026-06-09)


### Bug Fixes

* make return_url optional for charge calls GPOMA-2322 ([1496a8e](https://github.com/gopaycommunity/gopay-js-sdk/commit/1496a8ecc4c7c6298dc1e73d8a970f2de715fb6f))

## [1.5.4](https://github.com/gopaycommunity/gopay-js-sdk/compare/1.5.3...1.5.4) (2026-06-09)


### Bug Fixes

* bump the sdk version on every change GPOMA-2322 ([499d79c](https://github.com/gopaycommunity/gopay-js-sdk/commit/499d79c93eb396d8b13ef784ce9b5b18b8cda7e4))
* remove iframe 3DS mode from browser SDK example GPOMA-2322 ([1d73c15](https://github.com/gopaycommunity/gopay-js-sdk/commit/1d73c15fd4dc8479406216398843b5eb72e6f139))
* suppress age-gated dependency advisories (audit) GPOMA-2322 ([0ddbb1e](https://github.com/gopaycommunity/gopay-js-sdk/commit/0ddbb1e0d2d06afec6e89d0ea3a66474bdab796f))
* update browser-sdk-version to current GPOMA-2322 ([a32c3ed](https://github.com/gopaycommunity/gopay-js-sdk/commit/a32c3ed569de7ca3001a604775c676b23e7e790d))
* use full url for return url GPOMA-2322 ([fc3b425](https://github.com/gopaycommunity/gopay-js-sdk/commit/fc3b425bf4abf83b9b3525fab3121f51537bf7a4))
* use the same options for all charges redirect/iframe GPOMA-2322 ([3e468ec](https://github.com/gopaycommunity/gopay-js-sdk/commit/3e468ecedc30a168d1a9753eb65a8d6dfe2328b2))
* use the same options for all charges redirect/iframe GPOMA-2322 ([7f11303](https://github.com/gopaycommunity/gopay-js-sdk/commit/7f11303eca237980539eb8f809aba54e917274c7))

## [1.5.3](https://github.com/gopaycommunity/gopay-js-sdk/compare/1.5.2...1.5.3) (2026-06-09)


### Bug Fixes

* close unused example sections GPOMA-2322 ([70a9fe1](https://github.com/gopaycommunity/gopay-js-sdk/commit/70a9fe101ad254dc1ddac731b4a22af6ba9f2a1e))
* docker image will have the current version GPOMA-2322 ([d15d8f9](https://github.com/gopaycommunity/gopay-js-sdk/commit/d15d8f9450be66406f346199f4aa35f8b93a5f8e))
* make return_url consistent GPOMA-2322 ([44ca53e](https://github.com/gopaycommunity/gopay-js-sdk/commit/44ca53e3e2d7ecfb6ec13aeb4afa12343e7c8874))
* return_url is required by backend by mistake GPOMA-2322 ([3543b6a](https://github.com/gopaycommunity/gopay-js-sdk/commit/3543b6a2258ca39a56df397abefe819b2d2903b3))

## [1.5.2](https://github.com/gopaycommunity/gopay-js-sdk/compare/1.5.1...1.5.2) (2026-06-08)


### Bug Fixes

* remove applepay mock GPOMA-2322 ([b4deb57](https://github.com/gopaycommunity/gopay-js-sdk/commit/b4deb573f715fe2ecddb20ebb004d7fb05c1f3bd))

## [1.5.1](https://github.com/gopaycommunity/gopay-js-sdk/compare/1.5.0...1.5.1) (2026-06-05)


### Bug Fixes

* add example card encrypt GPOMA-2322 ([d910f37](https://github.com/gopaycommunity/gopay-js-sdk/commit/d910f375a2cb8788c412cfcb1cf67023e0a5d26f))
* add iframe charge flow GPOMA-2322 ([e4409c0](https://github.com/gopaycommunity/gopay-js-sdk/commit/e4409c01efc0ce64bb235e1a28316471b9a13f64))
* align placeholder text with page convention GPOMA-2322 ([3cf0ce2](https://github.com/gopaycommunity/gopay-js-sdk/commit/3cf0ce2de5c33f39da95ff6af4a169cd2cdbafb6))
* always use shareable key auth GPOMA-2322 ([b218c27](https://github.com/gopaycommunity/gopay-js-sdk/commit/b218c27e8fb4b731b5ade3cea0359fcc083e4b02))
* **ci:** rewrite lcov SF paths so Sonar resolves coverage correctly GPOMA-2322 ([8a1ceb0](https://github.com/gopaycommunity/gopay-js-sdk/commit/8a1ceb0a974477467237c1fb135f4ac9da814977))
* clean up button remounting GPOMA-2322 ([4befd24](https://github.com/gopaycommunity/gopay-js-sdk/commit/4befd24b3ca4258f3eea20ec78c2613c5d00d920))
* clean up card-form iframe remount GPOMA-2322 ([ce5c996](https://github.com/gopaycommunity/gopay-js-sdk/commit/ce5c996525e863c7063ef39f1bc0260703c067e7))
* don't mount iframe twice GPOMA-2322 ([1e4e7c2](https://github.com/gopaycommunity/gopay-js-sdk/commit/1e4e7c29cba6b73170e1ef31f76b853f94b43ff6))
* enable example button when pay now enabled GPOMA-2322 ([edbbd67](https://github.com/gopaycommunity/gopay-js-sdk/commit/edbbd670e4b0e317aae85604ac1391b067419461))
* example charge encrypted payload GPOMA-2322 ([23d0f2e](https://github.com/gopaycommunity/gopay-js-sdk/commit/23d0f2e6ffc4fc74ffe172021badc651244e136c))
* fail-fast on onClick capture, guard stale card controller GPOMA-2322 ([d0fd54d](https://github.com/gopaycommunity/gopay-js-sdk/commit/d0fd54de323c83b2d39ee222bfe7b2bc23c65136))
* fail-fast test assertions, prefillField helper, card-form remount guard GPOMA-2322 ([a44d22c](https://github.com/gopaycommunity/gopay-js-sdk/commit/a44d22c6e1873b069c06f62e2cd6528247d464f9))
* fix stale type name in README and clear 3DS prompt on remount GPOMA-2322 ([d2fd6ab](https://github.com/gopaycommunity/gopay-js-sdk/commit/d2fd6abb8c676f992b807183a6916d24136d7a00))
* readable pre-commit error GPOMA-2322 ([1d1cec3](https://github.com/gopaycommunity/gopay-js-sdk/commit/1d1cec37165c2f35636f59952cd852190f3c1fce))
* rename publishableKey to shareableKey across SDK and example GPOMA-2322 ([5d19e9b](https://github.com/gopaycommunity/gopay-js-sdk/commit/5d19e9bbeaa536954cd724e681d1f7f299ab1e33))
* rename shareable key GPOMA-2322 ([1966261](https://github.com/gopaycommunity/gopay-js-sdk/commit/19662617287cb542f3ff6ccf493555972240aff2))
* **test:** improve browser-sdk test coverage GPOMA-2322 ([93f9d7f](https://github.com/gopaycommunity/gopay-js-sdk/commit/93f9d7fae7ed44831f7ba06c2479f9c0e058ae44))
* **test:** improve test coverage GPOMA-2322 ([2cfb4eb](https://github.com/gopaycommunity/gopay-js-sdk/commit/2cfb4eba0359f0b1d8266aa9daf3cdfbb51ad983))
* **test:** suppress noNonNullAssertion in wallets tests GPOMA-2322 ([e64088a](https://github.com/gopaycommunity/gopay-js-sdk/commit/e64088ac167c95f50a4f0899e8b2ca7473f2b90c))

# [1.5.0](https://github.com/gopaycommunity/gopay-js-sdk/compare/1.4.0...1.5.0) (2026-06-02)


### Bug Fixes

* add typeof guard before .trim() in ID validators GPOMA-2311 ([42a00ae](https://github.com/gopaycommunity/gopay-js-sdk/commit/42a00ae93c062baf177a7dd2fa97bbaaba0b76cb))
* add version and show on example page GPOMA-2311 ([4469207](https://github.com/gopaycommunity/gopay-js-sdk/commit/4469207940f827516ec074aa10ca7885e55a219a))
* address CodeRabbit review comments GPOMA-2311 ([10ac0f6](https://github.com/gopaycommunity/gopay-js-sdk/commit/10ac0f6e2099594cffaf3bf0c63d72d1268ee358))
* improve error logging GPOMA-2311 ([9800092](https://github.com/gopaycommunity/gopay-js-sdk/commit/98000926ee4c6f5c6333f728b165e96903eb5ff6))
* remove refresh tokens GPOMA-2311 ([7267094](https://github.com/gopaycommunity/gopay-js-sdk/commit/726709485f6fe495bc81d585cdd3c1c22146affa))
* sanitize id's GPOMA-2311 ([6da9f7c](https://github.com/gopaycommunity/gopay-js-sdk/commit/6da9f7ca7dd6d443f05bee86629ba310259e1073))
* **sonar:** extract async payment-authorised handler to fix S2004 GPOMA-2311 ([671ba31](https://github.com/gopaycommunity/gopay-js-sdk/commit/671ba3124c4a4258879367983f5ae9d9499a33f3))
* **sonar:** move wallet helpers to module scope, fix async event handler GPOMA-2311 ([4380c54](https://github.com/gopaycommunity/gopay-js-sdk/commit/4380c549aefdbc70cd9fe4373257a8ea5da6d4e2))
* split example page to collapsible sections GPOMA-2311 ([e6ba695](https://github.com/gopaycommunity/gopay-js-sdk/commit/e6ba695e6f099c53548c8eeb3ee7cca7849b51f1))
* **test:** add xpay tests GPOMA-2311 ([610331c](https://github.com/gopaycommunity/gopay-js-sdk/commit/610331c7051bed27dd440433934c08c4a51f7d97))
* **test:** restore applePayLoadInfo deleted by refunds commit GPOMA-2311 ([0e4c4c0](https://github.com/gopaycommunity/gopay-js-sdk/commit/0e4c4c05470eee79740a28f0d1e7e30ed679ca07))
* **tests:** add vi.unstubAllGlobals() to payments-module teardown GPOMA-2311 ([bd9eeab](https://github.com/gopaycommunity/gopay-js-sdk/commit/bd9eeab0ef24400a092cf14b8925979ac44d8f12))
* **tests:** expand collapsible sections before browser smoke tests GPOMA-2311 ([0796d72](https://github.com/gopaycommunity/gopay-js-sdk/commit/0796d726fe89e0d07df83d34f6f644d69b43fcea))
* **tests:** fix apple-pay-mock browser smoke test GPOMA-2311 ([ceed284](https://github.com/gopaycommunity/gopay-js-sdk/commit/ceed284c60d14d982228a9133623775b74e45ce5))
* **tests:** remove refresh token GPOMA-2311 ([c3c14ab](https://github.com/gopaycommunity/gopay-js-sdk/commit/c3c14ab7d67473105a5003a79ab102eb26db8c34))
* type-safe 3DS narrowing, validate attachPayment args, typed JSON.parse GPOMA-2311 ([ed51c23](https://github.com/gopaycommunity/gopay-js-sdk/commit/ed51c23aa6f43455f678d6cc8b22d2e6321f079c))
* unify ID validation via requireNonEmptyString in internal/core GPOMA-2311 ([78489ec](https://github.com/gopaycommunity/gopay-js-sdk/commit/78489ec2e06c5d1c9a1c80e512053e0ad43c0e36))
* update apple pay validate merchant response schema GPOMA-2311 ([ef24150](https://github.com/gopaycommunity/gopay-js-sdk/commit/ef24150038c82754893f2f44b4c07a3a36ecc25a))
* update examples GPOMA-2311 ([7a893cc](https://github.com/gopaycommunity/gopay-js-sdk/commit/7a893cccb5c97f8c4ef07354746cedf7c2aeb87d))
* update packages GPOMA-2311 ([e9502dc](https://github.com/gopaycommunity/gopay-js-sdk/commit/e9502dc9abaaeead3d5a233dc08072daa6503635))
* update readme GPOMA-2311 ([21b9913](https://github.com/gopaycommunity/gopay-js-sdk/commit/21b9913a670612d5388c8a95e9c7b18aaf21bb6a))
* update tests GPOMA-2311 ([06e329d](https://github.com/gopaycommunity/gopay-js-sdk/commit/06e329d06fd239519a96a4c57d55c50b1a3493ff))
* validate redirectUrl in manual 3DS mode and auto-unstub globals in tests GPOMA-2311 ([b643bdb](https://github.com/gopaycommunity/gopay-js-sdk/commit/b643bdbd6e9181f16a3da9b0b99f424e98fd044e))
* **wallets:** settled flag, getInfo try/catch, wrap JSON.parse token GPOMA-2311 ([d48a025](https://github.com/gopaycommunity/gopay-js-sdk/commit/d48a0255e6443a86f96476724104271702e12604))


### Features

* add 3ds iframe redirect GPOMA-2311 ([4f026ef](https://github.com/gopaycommunity/gopay-js-sdk/commit/4f026eff43b0e18aa36f17cb57a0666988f3f107))
* implement refunds GPOMA-2311 ([139599c](https://github.com/gopaycommunity/gopay-js-sdk/commit/139599c6a7425ce18e683aa3bac989009dba9000))
* implement xpay buttons GPOMA-2311 ([2d21cec](https://github.com/gopaycommunity/gopay-js-sdk/commit/2d21cec10dd75bba5dc7ef5f7d1a94d26e395709))
* update scopes by new schema GPOMA-2311 ([919953f](https://github.com/gopaycommunity/gopay-js-sdk/commit/919953f3afc1091404b97e779590e33303ad055a))

# [1.4.0](https://github.com/gopaycommunity/gopay-js-sdk/compare/1.3.5...1.4.0) (2026-05-25)


### Bug Fixes

* address PR review issues GPOMA-2278 ([61fe87e](https://github.com/gopaycommunity/gopay-js-sdk/commit/61fe87e2c7fecd6006664be20e3fdf2e306a0fd9))
* apple Pay button rendering logic can hide native flow GPOMA-2278 ([b19240f](https://github.com/gopaycommunity/gopay-js-sdk/commit/b19240f9fd098d4bc09f7ab525cefb4ba6aec63e))
* biome rule useBlockStatements GPOMA-2278 ([72b3f69](https://github.com/gopaycommunity/gopay-js-sdk/commit/72b3f69c850069544c6f96ee1b769301fc20b32f))
* clear issued-token cache on logout GPOMA-2278 ([14183ba](https://github.com/gopaycommunity/gopay-js-sdk/commit/14183ba29f7b07a606a3256780f3b41601cd2856))
* clear tokens on clientId change GPOMA-2278 ([7147bbb](https://github.com/gopaycommunity/gopay-js-sdk/commit/7147bbb225bc78ec28c3fa08dbde26f43d20f823))
* defer tearing down the previous session GPOMA-2278 ([31069fc](https://github.com/gopaycommunity/gopay-js-sdk/commit/31069fc4547d79f42efaa17ffc9ce54fbe25678e))
* e2e tests GPOMA-2278 ([b3dcb4d](https://github.com/gopaycommunity/gopay-js-sdk/commit/b3dcb4d8ab58c4f5428e542c08ef4d95666fa9a6))
* exponential back-off on retry GPOMA-2278 ([af2aca6](https://github.com/gopaycommunity/gopay-js-sdk/commit/af2aca66b0066d755b9f14cd690cf5a11dbe2000))
* git login before push GPOMA-2278 ([6cf7eca](https://github.com/gopaycommunity/gopay-js-sdk/commit/6cf7eca6085d7156899d5a5726bd93b21aa1c540))
* if action_url were to change, do not redirect again GPOMA-2278 ([3d24afc](https://github.com/gopaycommunity/gopay-js-sdk/commit/3d24afc32e8f57f3e5d39d463cf7aa0632cf4d97))
* ignore claude tmp GPOMA-2278 ([9731553](https://github.com/gopaycommunity/gopay-js-sdk/commit/9731553e12c0e38476912f7e9a537584f6db5978))
* improve 3ds iframe security GPOMA-2278 ([b33c3dd](https://github.com/gopaycommunity/gopay-js-sdk/commit/b33c3dd2b727da9ff4b26aec7b4a8390ac71a667))
* improve browserdata typing GPOMA-2278 ([5e88839](https://github.com/gopaycommunity/gopay-js-sdk/commit/5e88839681e8dca930f0761e76f514c582129f1d))
* improve lifecycle GPOMA-2278 ([23ad90f](https://github.com/gopaycommunity/gopay-js-sdk/commit/23ad90f7992319a739dc618ee0cffc62e70244c4))
* improve screen readers GPOMA-2278 ([54b1275](https://github.com/gopaycommunity/gopay-js-sdk/commit/54b1275f8eaecc402e6514f34959f121568251fb))
* improve styling GPOMA-2278 ([0c8e885](https://github.com/gopaycommunity/gopay-js-sdk/commit/0c8e8851cf084f53b5a620a6df3576f83170af5a))
* lint also shared files GPOMA-2278 ([52b9e25](https://github.com/gopaycommunity/gopay-js-sdk/commit/52b9e25d82c6d8c49ffcd32de8f3c9cc932e4939))
* lint ignore generated files GPOMA-2278 ([a161ec2](https://github.com/gopaycommunity/gopay-js-sdk/commit/a161ec259cd4e01ae9f8d1f0e4d9434f4e3bf39a))
* mask payment_secret input field GPOMA-2278 ([698fbd7](https://github.com/gopaycommunity/gopay-js-sdk/commit/698fbd73ce48aa78db6a3269a3e8d3b4d4594da8))
* null paymentsApi before the async so any failure path leaves the SDK "not attached"  GPOMA-2278 ([fef6a76](https://github.com/gopaycommunity/gopay-js-sdk/commit/fef6a76f7f038d49228342ad1d3940aed643e245))
* prevent semver rollback in package metadata. GPOMA-2278 ([e55e3bb](https://github.com/gopaycommunity/gopay-js-sdk/commit/e55e3bbb82a6f2b4f03fd2842e0526ab7da303c0))
* redact known sensitive information log leak GPOMA-2278 ([963f4f3](https://github.com/gopaycommunity/gopay-js-sdk/commit/963f4f352bb7a7f9ea5db011b6ad4141a37e1118))
* redact payment_secret in error output, clear stale attach field GPOMA-2278 ([0cd0e4c](https://github.com/gopaycommunity/gopay-js-sdk/commit/0cd0e4cbd0a68655178cfd03779fbbb74bd205ba))
* reduce cognitive complexity in onMessage handler GPOMA-2278 ([b2ab98d](https://github.com/gopaycommunity/gopay-js-sdk/commit/b2ab98d10701cd7a2c03bcd1da8c5df8fc7ef349))
* release bumper absolute path GPOMA-2278 ([ac7827b](https://github.com/gopaycommunity/gopay-js-sdk/commit/ac7827b5171676f43602e6f72b62ac2688b91b28))
* release bumper GPOMA-2278 ([0aa1de0](https://github.com/gopaycommunity/gopay-js-sdk/commit/0aa1de035c6bafd8e7de1126898272f48392d25c))
* release GPOMA-2278 ([9976b5c](https://github.com/gopaycommunity/gopay-js-sdk/commit/9976b5c7e193f0027f154a0bd6fca5c178adf3c3))
* restore createTokenStore and buildUrl exports from core GPOMA-2278 ([7f5de05](https://github.com/gopaycommunity/gopay-js-sdk/commit/7f5de05489533ebc297f7ce02b66f8110a25965e))
* retry only idempotent http operations GPOMA-2278 ([68a78f5](https://github.com/gopaycommunity/gopay-js-sdk/commit/68a78f5de5f006e86bf88f2ea853bb29b778489e))
* separate attach payment browser sdk step GPOMA-2278 ([b338e4a](https://github.com/gopaycommunity/gopay-js-sdk/commit/b338e4abdd662ed8fac6128914f10e4773b9ec55))
* server example without payment buttons GPOMA-2278 ([7eaad0c](https://github.com/gopaycommunity/gopay-js-sdk/commit/7eaad0c49db14541227cd2743e0838bb6e2e1773))
* shared version bumper GPOMA-2278 ([1fda495](https://github.com/gopaycommunity/gopay-js-sdk/commit/1fda495f575e1cb33f7bd21ca5a267a6a29844c8))
* svg rendering of qr code GPOMA-2278 ([d329512](https://github.com/gopaycommunity/gopay-js-sdk/commit/d329512b6187fff4047dab57a6e9ad9130685800))
* **test:** improve test coverage GPOMA-2278 ([8273f0e](https://github.com/gopaycommunity/gopay-js-sdk/commit/8273f0ef8804aaac6af189a1d7e993cc551e65be))
* **test:** restore applePayLoadInfo to fix apple-pay-mock e2e test GPOMA-2278 ([ebd76e4](https://github.com/gopaycommunity/gopay-js-sdk/commit/ebd76e4ca6587fc69fc477b3df7c23e1399c6996))
* **test:** update  GPOMA-2278 ([7508f28](https://github.com/gopaycommunity/gopay-js-sdk/commit/7508f28fd2631f9da450ce7a14701b3fd2b0f8f3))
* throw typed errors GPOMA-2278 ([228d9f7](https://github.com/gopaycommunity/gopay-js-sdk/commit/228d9f74f7767fcaf32e46b4461f2b0b744c69aa))
* type all sdk errors GPOMA-2278 ([f32c08c](https://github.com/gopaycommunity/gopay-js-sdk/commit/f32c08c9dbd96efd57d404a9a785bc9831bf2665))
* update schema GPOMA-2278 ([3ce1aaf](https://github.com/gopaycommunity/gopay-js-sdk/commit/3ce1aafbabc172e019862639c73e1db38c3c9250))
* update yarn GPOMA-2278 ([0cb0b96](https://github.com/gopaycommunity/gopay-js-sdk/commit/0cb0b96bc374e07dd39082fd52e1f16df277adad))
* use expire from JWT GPOMA-2278 ([a5d75c0](https://github.com/gopaycommunity/gopay-js-sdk/commit/a5d75c01a51bfcc719b1746635865ce098623a09))
* use sdk error messages GPOMA-2278 ([c8555f9](https://github.com/gopaycommunity/gopay-js-sdk/commit/c8555f90cb068ffc68a36170a0f03561d7896e70))
* use translation-neutral iframe titles GPOMA-2278 ([d507d47](https://github.com/gopaycommunity/gopay-js-sdk/commit/d507d47a41ebb286c6369e5a0862a4239a4d3db3))
* validate auth token before setting GPOMA-2278 ([54e8503](https://github.com/gopaycommunity/gopay-js-sdk/commit/54e850328347f2e61dcbbefdf08b1aec97041543))


### Features

* separate npm package deploy GPOMA-2278 ([44642b7](https://github.com/gopaycommunity/gopay-js-sdk/commit/44642b7c4ca13e9e48a868b1c663aa228fffd291))
* separate npm package deploy GPOMA-2278 ([b9baffb](https://github.com/gopaycommunity/gopay-js-sdk/commit/b9baffb0edad789ab2fc7c6bd600da1f38ec191d))
* split sdk to server and client GPOMA-2270 ([f8e20e0](https://github.com/gopaycommunity/gopay-js-sdk/commit/f8e20e01acd178e4ca009c63a35c133630affc53))
* split sdk to server and client GPOMA-2278 ([9c52790](https://github.com/gopaycommunity/gopay-js-sdk/commit/9c52790e3c08b6835fd921dcd1c49e01c4d05678))

## [1.3.5](https://github.com/gopaycommunity/gopay-js-sdk/compare/1.3.4...1.3.5) (2026-04-30)


### Bug Fixes

* force vite to rewrite env.js reference to base path GPOMA-2270 ([898227e](https://github.com/gopaycommunity/gopay-js-sdk/commit/898227e0a2c229b50ebb7f23b642bd5f422baaa4))

## [1.3.4](https://github.com/gopaycommunity/gopay-js-sdk/compare/1.3.3...1.3.4) (2026-04-30)


### Bug Fixes

* docker handle sigint as well as sigterm GPOMA-2270 ([f05fb97](https://github.com/gopaycommunity/gopay-js-sdk/commit/f05fb97ae727f5dc8420255b12dda6593219f93e))
* improve applepay cancel lifecycle GPOMA-2270 ([8964a7e](https://github.com/gopaycommunity/gopay-js-sdk/commit/8964a7e22e8489cf1f5cf472787d1322440cc1ec))
* improve server url matching and shutdown GPOMA-2270 ([7c81cff](https://github.com/gopaycommunity/gopay-js-sdk/commit/7c81cfff661684bc60de25242d04084e410db1f4))
* lint GPOMA-2270 ([5dbc252](https://github.com/gopaycommunity/gopay-js-sdk/commit/5dbc2528b6050f0c0f0d9ae25991579f8a9b0239))
* update apple polyfill comment GPOMA-2270 ([1ab1a40](https://github.com/gopaycommunity/gopay-js-sdk/commit/1ab1a400ae3d17e18ec8fef356c0721b7867874f))
* use base path when docker is deployed behind a reverse proxy GPOMA-2270 ([99a25ac](https://github.com/gopaycommunity/gopay-js-sdk/commit/99a25acb7e99037c5ae3931df0a8dfe4cf7a2fc1))
* use base path when docker is deployed behind a reverse proxy GPOMA-2270 ([cfb4b23](https://github.com/gopaycommunity/gopay-js-sdk/commit/cfb4b23205489986571b212dfa2f196ac46801f0))

## [1.3.3](https://github.com/gopaycommunity/gopay-js-sdk/compare/1.3.2...1.3.3) (2026-04-28)


### Bug Fixes

* add /version endpoint GPOMA-2270 ([d62e900](https://github.com/gopaycommunity/gopay-js-sdk/commit/d62e900d7c62436701b02a80b99a7af8ca13b993))

## [1.3.2](https://github.com/gopaycommunity/gopay-js-sdk/compare/1.3.1...1.3.2) (2026-04-28)


### Bug Fixes

* docker image path GPOMA-2270 ([77d7b86](https://github.com/gopaycommunity/gopay-js-sdk/commit/77d7b8693fb888590562fdd1b3b6b8392436d178))
* don't put example in the docker name since i't only one docker GPOMA-2270 ([58c6afe](https://github.com/gopaycommunity/gopay-js-sdk/commit/58c6afe3e06758627e5b5ced67eb31d273436c1f))
* version tags without v GPOMA-2270 ([78023d7](https://github.com/gopaycommunity/gopay-js-sdk/commit/78023d79088e94c1ffd9780b86796ddf9c9cc744))

## [1.3.1](https://github.com/gopaycommunity/gopay-js-sdk/compare/v1.3.0...v1.3.1) (2026-04-27)


### Bug Fixes

* make version artifact GPOMA-2252 ([f292d15](https://github.com/gopaycommunity/gopay-js-sdk/commit/f292d15639b859dec14c171c5da9bfca247bf8ae))
* update packages GPOMA-2252 ([99886ba](https://github.com/gopaycommunity/gopay-js-sdk/commit/99886baf03b3c67bb7faf4c2d12e6ccc23b749e9))

# [1.3.0](https://github.com/gopaycommunity/gopay-js-sdk/compare/v1.2.0...v1.3.0) (2026-04-27)


### Bug Fixes

* add example page docker image GPOMA-2252 ([a590793](https://github.com/gopaycommunity/gopay-js-sdk/commit/a590793fe473cd096a6b919288c7adf1a14f5e57))
* allow iframe origin GPOMA-2252 ([4681791](https://github.com/gopaycommunity/gopay-js-sdk/commit/4681791d7bb256111999cbcddbade4a85a8625f2))
* button color GPOMA-2252 ([537ee46](https://github.com/gopaycommunity/gopay-js-sdk/commit/537ee466bd27f2da5e5a53a5265fa41ed6987494))
* check for login info before attempting login GPOMA-2252 ([ce2c66b](https://github.com/gopaycommunity/gopay-js-sdk/commit/ce2c66b8776920d85097963e0a1df35f3333f458))
* check for login info before attempting login GPOMA-2252 ([8e4a3e3](https://github.com/gopaycommunity/gopay-js-sdk/commit/8e4a3e354cb71c8f024ca1d68a02b3efcb118e72))
* check linkId GPOMA-2252 ([c61e14b](https://github.com/gopaycommunity/gopay-js-sdk/commit/c61e14b8b8af07437febc40d2f8f65fee631ef3e))
* clear client secret when setting clientId GPOMA-2252 ([b55bd7f](https://github.com/gopaycommunity/gopay-js-sdk/commit/b55bd7f7f106a04af72c5d8ceb3d8419eef3f987))
* clear tokens when setting client secret GPOMA-2252 ([64f59fb](https://github.com/gopaycommunity/gopay-js-sdk/commit/64f59fbc5d2a4bbd367c31b1006353d17222809c))
* example logged-in badge lifecycle GPOMA-2252 ([a77e630](https://github.com/gopaycommunity/gopay-js-sdk/commit/a77e630895389ce25365883263a5c228edd32786))
* input validation in example GPOMA-2252 ([3a7a63d](https://github.com/gopaycommunity/gopay-js-sdk/commit/3a7a63da82db500378154e535731956a209b65a5))
* move function to upper scope GPOMA-2252 ([0e42144](https://github.com/gopaycommunity/gopay-js-sdk/commit/0e42144b6fe1176eda417dc8d1ff52ea4eeb29ae))
* playwright server port GPOMA-2252 ([1f77ffa](https://github.com/gopaycommunity/gopay-js-sdk/commit/1f77ffa8c39cadf7a28d29f8a129cb6f4bda735e))
* prevent example button inactive state GPOMA-2252 ([8642e75](https://github.com/gopaycommunity/gopay-js-sdk/commit/8642e75b543b64dc5839ff4448f0036ce3efce32))
* replace class with function expression GPOMA-2252 ([32c0246](https://github.com/gopaycommunity/gopay-js-sdk/commit/32c0246abe0921035ee0e8ad0f413fc33844c124))
* serve extensionless files also GPOMA-2252 ([4df1c9e](https://github.com/gopaycommunity/gopay-js-sdk/commit/4df1c9e06e440c95a7b551fd183095bfe420c2a7))
* update packages GPOMA-2252 ([9f85ac7](https://github.com/gopaycommunity/gopay-js-sdk/commit/9f85ac7728d964cf40291d78f0be144f170ca581))
* use less memory for docker GPOMA-2252 ([25e0561](https://github.com/gopaycommunity/gopay-js-sdk/commit/25e0561a8ffecc68f92e43a2eac466efdd5799e0))


### Features

* add recurrences GPOMA-2252 ([c17b959](https://github.com/gopaycommunity/gopay-js-sdk/commit/c17b95923debc72deaa73973df9ac6382cea2c9b))

# [1.2.0](https://github.com/gopaycommunity/gopay-js-sdk/compare/v1.1.0...v1.2.0) (2026-04-17)


### Bug Fixes

* add github mirror pipeline step GPOMA-2233 ([cd5fdf2](https://github.com/gopaycommunity/gopay-js-sdk/commit/cd5fdf2bf263867b18e87323039ff7d217eafeb7))
* check for paymentid before firing network request GPOMA-2220 ([e110dd1](https://github.com/gopaycommunity/gopay-js-sdk/commit/e110dd196378aa0f30b6fbdac8aff712fdbdd38b))
* clamp maximum iframe height GPOMA-2220 ([34e6ee0](https://github.com/gopaycommunity/gopay-js-sdk/commit/34e6ee02c44fcd1237d7914940bbf935a1ca0785))
* clean up package.json GPOMA-2220 ([57e2693](https://github.com/gopaycommunity/gopay-js-sdk/commit/57e26939dcc5ab5ebe5cba200c1dbebb0ea6df24))
* coderabbit GPOMA-2194 ([f84c878](https://github.com/gopaycommunity/gopay-js-sdk/commit/f84c8785f86d25d4db7686fcfa0101459ee22ddf))
* disable sourcemaps for improved security GPOMA-2220 ([8b06e8d](https://github.com/gopaycommunity/gopay-js-sdk/commit/8b06e8d48eafe317e504c6fd7b910ba700ec3e52))
* do not call create payment after set token GPOMA-2220 ([c2a02fd](https://github.com/gopaycommunity/gopay-js-sdk/commit/c2a02fd7a95f7fd2e503d12459524742c085d325))
* do not log complete response GPOMA-2220 ([f819dfe](https://github.com/gopaycommunity/gopay-js-sdk/commit/f819dfe13ef607f2d5882d9c5f0d0ec4cb9078f4))
* docs GPOMA-2220 ([b1ae14f](https://github.com/gopaycommunity/gopay-js-sdk/commit/b1ae14fa40ea013889b67cb12690b0cab0b30956))
* **docs:** improve readme GPOMA-2220 ([64c2574](https://github.com/gopaycommunity/gopay-js-sdk/commit/64c25740a2e5eef6bf1a696db6a592b9a9c4f9c3))
* **docs:** update scopes info GPOMA-2220 ([d8b8650](https://github.com/gopaycommunity/gopay-js-sdk/commit/d8b865024a10a2f9347c1c94a573f683eaaf0115))
* improve cancel and error handling GPOMA-2220 ([891aabd](https://github.com/gopaycommunity/gopay-js-sdk/commit/891aabd2d67918d01e679b94fd8ea50cb8e5e65c))
* internal api rename  GPOMA-2233 ([ac1eec4](https://github.com/gopaycommunity/gopay-js-sdk/commit/ac1eec4de4b72563624ec1972fdfc4883d16aded))
* make onMessage more readable GPOMA-2220 ([4c92a54](https://github.com/gopaycommunity/gopay-js-sdk/commit/4c92a545fd02a27c5b9060e6911bf988afa5048d))
* move test files and improve folder structure GPOMA-2194 ([9d1c28d](https://github.com/gopaycommunity/gopay-js-sdk/commit/9d1c28db631d74fecc7f5d97959493e9a6413f9a))
* note why * origin is the only possible option GPOMA-2220 ([c25f637](https://github.com/gopaycommunity/gopay-js-sdk/commit/c25f637e5ea45ba3e4c7b61f810e130eb5f1f939))
* note why * origin is the only possible option GPOMA-2220 ([d67b80b](https://github.com/gopaycommunity/gopay-js-sdk/commit/d67b80b296fb8064965fa41421f9a654ff232db6))
* prevent release fail  GPOMA-2220 ([f54ee55](https://github.com/gopaycommunity/gopay-js-sdk/commit/f54ee559fbf886da707607f95026d6c6a1376256))
* publish whole source on npm and allow source map GPOMA-2233 ([6ee79ea](https://github.com/gopaycommunity/gopay-js-sdk/commit/6ee79ea687b5d6c7fb9ceb343c9a16e8ad7004e2))
* release error GPOMA-2233 ([8eeac2d](https://github.com/gopaycommunity/gopay-js-sdk/commit/8eeac2db639fd498097f6e3c13f3774059235b95))
* release pipeline GPOMA-2233 ([109c0af](https://github.com/gopaycommunity/gopay-js-sdk/commit/109c0af2eed4ffb5bf338b0d1af788da4f331c2e))
* remove duplicate pipeline steps GPOMA-2220 ([23f5c89](https://github.com/gopaycommunity/gopay-js-sdk/commit/23f5c891a216fb91812510b00c9d380fe701706f))
* remove unused and add font theming GPOMA-2220 ([9c4d97a](https://github.com/gopaycommunity/gopay-js-sdk/commit/9c4d97a87a11958bf63c1821b23c3b0499a7007c))
* remove unused dependency GPOMA-2194 ([5cc7c6b](https://github.com/gopaycommunity/gopay-js-sdk/commit/5cc7c6b6d46ee18c956d181554213f070849f7ae))
* share types GPOMA-2220 ([7f8ad7e](https://github.com/gopaycommunity/gopay-js-sdk/commit/7f8ad7e02e79b4aecb02ca44233a47b97223d8f0))
* show qr code preview GPOMA-2194 ([04c33f4](https://github.com/gopaycommunity/gopay-js-sdk/commit/04c33f409834577acdb22257cd9e7d97342c47f7))
* simplify styles GPOMA-2220 ([086758d](https://github.com/gopaycommunity/gopay-js-sdk/commit/086758d1ef9d44b0c58a9f27234277435abf7730))
* simplify styles GPOMA-2220 ([bda62c0](https://github.com/gopaycommunity/gopay-js-sdk/commit/bda62c025da2dadc6e4974c3309fe1cdd7c9fc41))
* **test:** improve test coverage GPOMA-2194 ([7abfb73](https://github.com/gopaycommunity/gopay-js-sdk/commit/7abfb73313ed0305bc5bdb6a48f4acb6a8e06faf))
* **test:** remove race condition in playwright GPOMA-2194 ([12d6b26](https://github.com/gopaycommunity/gopay-js-sdk/commit/12d6b26debc9ab509183633e612760709300e711))
* **test:** update tests GPOMA-2220 ([0bd1973](https://github.com/gopaycommunity/gopay-js-sdk/commit/0bd19735051bef5b436fce8fd93b5b1aefaee15a))
* **test:** update tests to handle example log messages GPOMA-2220 ([3191916](https://github.com/gopaycommunity/gopay-js-sdk/commit/3191916d5929065eeb406fe737440eecedbaa080))
* update iframe security GPOMA-2220 ([e310ba4](https://github.com/gopaycommunity/gopay-js-sdk/commit/e310ba49f5f45493085c95e470a01c86bc3ba1f2))
* update packages GPOMA-2194 ([490c39b](https://github.com/gopaycommunity/gopay-js-sdk/commit/490c39b2b84b809b98e1dcf002602b51dfb5f676))
* update packages GPOMA-2220 ([46f2009](https://github.com/gopaycommunity/gopay-js-sdk/commit/46f2009b78dc8b5e7b7d005cfe5bdceff210c703))
* update packages GPOMA-2220 ([6095b65](https://github.com/gopaycommunity/gopay-js-sdk/commit/6095b653c9b5fd553647b9fb04e3f6e8b2ffe36e))
* update packages GPOMA-2233 ([287db0f](https://github.com/gopaycommunity/gopay-js-sdk/commit/287db0f4bcf5bab473b66cf7ce0a56318103d489))
* update schema GPOMA-2220 ([6791517](https://github.com/gopaycommunity/gopay-js-sdk/commit/6791517bd2218792e5bc96a6caf2de02220a029b))
* update schema GPOMA-2233 ([b3d916d](https://github.com/gopaycommunity/gopay-js-sdk/commit/b3d916d0c73184d848248c0e2f896cb388f7f0c3))
* update tests GPOMA-2220 ([e5a7106](https://github.com/gopaycommunity/gopay-js-sdk/commit/e5a71066e06b5abf9780a0bfc8dfe5fd51499a08))
* use just claude agents file GPOMA-2194 ([fa0638e](https://github.com/gopaycommunity/gopay-js-sdk/commit/fa0638ed9353d7d5201168552ab1ebbcdfcd69ff))
* verify origins where possible GPOMA-2220 ([e3e042d](https://github.com/gopaycommunity/gopay-js-sdk/commit/e3e042d036d2a8304b7da12456fb89fc5f810c4a))


### Features

* add external payment button GPOMA-2220 ([09f2ee1](https://github.com/gopaycommunity/gopay-js-sdk/commit/09f2ee1a3b779feb508e5d89c8177d27f50af26f))
* add iframe communitaction and add logging to example GPOMA-2220 ([36b2288](https://github.com/gopaycommunity/gopay-js-sdk/commit/36b228833dbdc1cbd55f7493ba0d761532a7ea38))
* add initial card payment flow GPOMA-2194 ([810e572](https://github.com/gopaycommunity/gopay-js-sdk/commit/810e572292604528b9b7a23fd190324cb23155bf))
* add status calls GPOMA-2220 ([2a64bea](https://github.com/gopaycommunity/gopay-js-sdk/commit/2a64bea7261f1de84572cc02225115a5d0ba3724))
* add theming GPOMA-2220 ([2c40a24](https://github.com/gopaycommunity/gopay-js-sdk/commit/2c40a24159fd89e0b9f503e3a163738731fdbcc7))
* add tools for ssl cert generation GPOMA-2194 ([9579b70](https://github.com/gopaycommunity/gopay-js-sdk/commit/9579b70b129ad039bcb7d99d50da226f3be8f6d0))
* add typed custom theming GPOMA-2220 ([e1303f9](https://github.com/gopaycommunity/gopay-js-sdk/commit/e1303f994f11567a096f22242686478423d78478))
* authenticate is now void and split scripts GPOMA-2194 ([5fa7cc5](https://github.com/gopaycommunity/gopay-js-sdk/commit/5fa7cc5ada68dd36194d4ebee9b7e50a98cc99bb))
* enhance Apple Pay integration with new button styles and layout adjustments GPOMA-2194 ([22332bc](https://github.com/gopaycommunity/gopay-js-sdk/commit/22332bc162b453a322bfed0678fcc498a059d585))
* example in vite + tailwind GPOMA-2194 ([b33f122](https://github.com/gopaycommunity/gopay-js-sdk/commit/b33f122a51d3764a286ddbabebb909f3b65da295))
* fetch iframe from api GPOMA-2220 ([025d04b](https://github.com/gopaycommunity/gopay-js-sdk/commit/025d04ba89c957ff7c68b1844e33e73988a7a109))
* frame message controller GPOMA-2220 ([23387b9](https://github.com/gopaycommunity/gopay-js-sdk/commit/23387b901828f45dd2817cd3d939a9a0fd4b7579))
* remove ky dependency GPOMA-2220 ([41f41fe](https://github.com/gopaycommunity/gopay-js-sdk/commit/41f41fe790b1e7ad6ccc2eb4f24dbc47a4216e52))
* send browser_data GPOMA-2220 ([a210154](https://github.com/gopaycommunity/gopay-js-sdk/commit/a2101540347d8923fa9336096e0c1d64df634d9e))
* send locale to iframe instead of translations GPOMA-2220 ([466c763](https://github.com/gopaycommunity/gopay-js-sdk/commit/466c763af74a2c71b74939fdb5cbb93bc84e049b))
* simplify ApplePay flow and be more clear on charge example GPOMA-2194 ([921cd6d](https://github.com/gopaycommunity/gopay-js-sdk/commit/921cd6db241a7494daf3cde9c5e887e9eb0e80a8))
* simplify card payment flow GPOMA-2194 ([a6d9b32](https://github.com/gopaycommunity/gopay-js-sdk/commit/a6d9b328b361238c653b88f906d33c102e30e785))
* simplify card payment flow GPOMA-2194 ([12ded33](https://github.com/gopaycommunity/gopay-js-sdk/commit/12ded3399caa7e8549ebf708cf8d4423d874cfd8))
* support iframe height GPOMA-2220 ([a76936a](https://github.com/gopaycommunity/gopay-js-sdk/commit/a76936a25d17b1c542d4e45fc49d4543d46f3dd6))
* update error handling GPOMA-2220 ([648aae2](https://github.com/gopaycommunity/gopay-js-sdk/commit/648aae2503c1f573c4b28c5ada23aeed2cf0a45f))

# [1.1.0](https://github.com/gopaycommunity/gopay-js-sdk/compare/v1.0.0...v1.1.0) (2026-03-19)


### Bug Fixes

* add ApplePay real calls (in supported browsers) GPOMA-2195 ([eac1af2](https://github.com/gopaycommunity/gopay-js-sdk/commit/eac1af2d60f8478055c74a0f7ae1a520dfebabc1))
* improve ApplePay polyfill lifecycle GPOMA-2195 ([763d8fd](https://github.com/gopaycommunity/gopay-js-sdk/commit/763d8fd18ebb7b43616324116dbf0621686c4387))
* improve docs GPOMA-2195 ([8f69d08](https://github.com/gopaycommunity/gopay-js-sdk/commit/8f69d081df88105e681e935fa85ef4334a24f523))
* improve error reporting, parse only json body GPOMA-2195 ([b40eb22](https://github.com/gopaycommunity/gopay-js-sdk/commit/b40eb22474c1b8f26f6e3c66183a03b2c74ca0a2))


### Features

* add ApplePay example and tests GPOMA-2195 ([aa7ccb1](https://github.com/gopaycommunity/gopay-js-sdk/commit/aa7ccb1da2694ee5d6b036c6fa9a0359361485dd))
* add logout and structured error messages GPOMA-2195 ([828cadc](https://github.com/gopaycommunity/gopay-js-sdk/commit/828cadc74f9b0b989b95552c07ae2f0ba0ee5b45))

# 1.0.0 (2026-03-18)


### Bug Fixes

* add circular imports check and dead export check GPOMA-2169 ([90201eb](https://github.com/gopaycommunity/gopay-js-sdk/commit/90201ebf346d8cc221b47d36c95f9ff75c9045cb))
* add commitlint GPOMA-2169 ([50d8f7c](https://github.com/gopaycommunity/gopay-js-sdk/commit/50d8f7c56ce123932a61517813da405ec30d18b9))
* example check google pay loaded GPOMA-2196 ([d4955ef](https://github.com/gopaycommunity/gopay-js-sdk/commit/d4955ef6b16f8b232980fd6af6a96f7cc642dd38))
* format html manually GPOMA-2169 ([a854bea](https://github.com/gopaycommunity/gopay-js-sdk/commit/a854bea77bdd4c46445e75b6b6a7a06f5c4ec413))
* format package.json GPOMA-2169 ([3831b65](https://github.com/gopaycommunity/gopay-js-sdk/commit/3831b65b80e94c2595ab9e539707f74aa58fea36))
* improve client auth flow GPOMA-2169 ([b87f86b](https://github.com/gopaycommunity/gopay-js-sdk/commit/b87f86b8147a6f40656b7333f0ecd123400da2f6))
* improve lint GPOMA-2169 ([8552e93](https://github.com/gopaycommunity/gopay-js-sdk/commit/8552e9389c156f231788d7b513ac59f991dda65b))
* pin yarn version GPOMA-2169 ([a9698cd](https://github.com/gopaycommunity/gopay-js-sdk/commit/a9698cd4da1f9df6d2fd6d0be2e1c3f2c0f0c800))
* pipeline paths GPOMA-2169 ([62fa76a](https://github.com/gopaycommunity/gopay-js-sdk/commit/62fa76a0aa8120539c816206d5fc351726e2a5af))
* release config GPOMA-2196 ([03c31af](https://github.com/gopaycommunity/gopay-js-sdk/commit/03c31af01b555eb632982e708c3b85e340f4d042))
* tests GPOMA-2196 ([bd430b3](https://github.com/gopaycommunity/gopay-js-sdk/commit/bd430b3ee350b0a064f16399ad5e592e173e4162))
* update schema GPOMA-2169 ([b7a904a](https://github.com/gopaycommunity/gopay-js-sdk/commit/b7a904a7e544c89f32fa9b5841249fb02d698137))
* update sonar exclusions to include generated types GPOMA-2169 ([4699af2](https://github.com/gopaycommunity/gopay-js-sdk/commit/4699af25a168518d47f961f119a79da3e309dbbc))
* update yarn GPOMA-2169 ([b3811c7](https://github.com/gopaycommunity/gopay-js-sdk/commit/b3811c79aee2ebd65c272a4db6447b749ddef32d))


### Features

* add auth playwright test GPOMA-2169 ([edb89ae](https://github.com/gopaycommunity/gopay-js-sdk/commit/edb89aee227744df0836837a8ebf99e2fbf340f3))
* add auth token lifecycle GPOMA-2169 ([1f30632](https://github.com/gopaycommunity/gopay-js-sdk/commit/1f30632c346e67702a8ab3f26996b33fcf9ff6e3))
* add create payment call GPOMA-2169 ([8db7a55](https://github.com/gopaycommunity/gopay-js-sdk/commit/8db7a556464ac08e4b0ebf66752032f2c1cc7f6d))
* add Google Pay example GPOMA-2196 ([713faa9](https://github.com/gopaycommunity/gopay-js-sdk/commit/713faa9ae9f4e6c9f5155157f1558f44d8588187))
* add info calls GPOMA-2169 ([6cc2468](https://github.com/gopaycommunity/gopay-js-sdk/commit/6cc246875c3981a994423d833deebc4aeec0c722))
* add payment create GPOMA-2169 ([a9674ca](https://github.com/gopaycommunity/gopay-js-sdk/commit/a9674ca52c0fda4296900b016fb7526ea2f0312e))
* add playwright tests GPOMA-2169 ([87c2785](https://github.com/gopaycommunity/gopay-js-sdk/commit/87c27854ae9573f15d6b9b5c9fcb059b7d525cc7))
* add tests GPOMA-2169 ([ca4fd21](https://github.com/gopaycommunity/gopay-js-sdk/commit/ca4fd2112d44f6ff00a112b1e2e1d4bd9ac61890))
* add token browser flow GPOMA-2169 ([9a2abe2](https://github.com/gopaycommunity/gopay-js-sdk/commit/9a2abe2c84e3178f65245d99c2214a4071f1adf1))
* improve docs and error reporting GPOMA-2196 ([064295b](https://github.com/gopaycommunity/gopay-js-sdk/commit/064295bfa65e81d2e44e78e1a62fe3b23e293207))
* improve error reporting and documentantion GPOMA-2169 ([da503b6](https://github.com/gopaycommunity/gopay-js-sdk/commit/da503b6720ebc90a319e852f683986d75dcfb4ce))
* project structure ([8f73434](https://github.com/gopaycommunity/gopay-js-sdk/commit/8f73434a4a5428c1d9c3f627ea527952a3fa28b0))
