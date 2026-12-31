# Changelog

## [2.5.14](https://github.com/Endika/Monete/compare/v2.5.13...v2.5.14) (2026-12-31)


### Bug Fixes

* **deps:** bump dev dependencies to clear security advisories ([692f2e4](https://github.com/Endika/Monete/commit/692f2e4811247a9714e09ee43fe072ea998a9c14))

## [2.5.13](https://github.com/Endika/Monete/compare/v2.5.12...v2.5.13) (2026-12-27)


### Bug Fixes

* let the keyboard close the dialogs and give them a name ([58d8265](https://github.com/Endika/Monete/commit/58d8265894ed1dfedad0539106bccf2b87f078c2))

## [2.5.12](https://github.com/Endika/Monete/compare/v2.5.11...v2.5.12) (2026-12-01)


### Bug Fixes

* **deps:** bump glob override to 14 and cross-spawn to 7.1 ([703aae3](https://github.com/Endika/Monete/commit/703aae32bb1627fc36d0e8215736ef58e092f7e3))

## [2.5.11](https://github.com/Endika/Monete/compare/v2.5.10...v2.5.11) (2026-11-30)


### Bug Fixes

* **party:** show an all-day party on the same day in every timezone ([8303cb0](https://github.com/Endika/Monete/commit/8303cb00f74d1c1cc412ff9e90f175b8eb348916))

## [2.5.10](https://github.com/Endika/Monete/compare/v2.5.9...v2.5.10) (2026-11-30)


### Bug Fixes

* **party:** compare an open end as the start ([9256d1d](https://github.com/Endika/Monete/commit/9256d1db9f85a0891bf17e2c539b6707fd3b4a49))
* **party:** refuse a party that ends before it starts ([9277b28](https://github.com/Endika/Monete/commit/9277b28d3a7e0bb35708feed9ae35838ecf55ad6))

## [2.5.9](https://github.com/Endika/Monete/compare/v2.5.8...v2.5.9) (2026-11-30)


### Bug Fixes

* **party:** keep the newest read when an older one lands after it ([652bb49](https://github.com/Endika/Monete/commit/652bb4944e66c02c64603bdba0646316af2178c0))

## [2.5.8](https://github.com/Endika/Monete/compare/v2.5.7...v2.5.8) (2026-11-30)


### Bug Fixes

* **ui:** draw the mascot's two-point curves as quadratic ([64c0685](https://github.com/Endika/Monete/commit/64c0685d7bd6430fe473429331e0c5d199146f23))

## [2.5.7](https://github.com/Endika/Monete/compare/v2.5.6...v2.5.7) (2026-11-25)


### Bug Fixes

* **questions:** add a preset once, however often it is tapped ([95e5cbf](https://github.com/Endika/Monete/commit/95e5cbf5699ec7c8a7632dd99b5d0d544e143188))

## [2.5.6](https://github.com/Endika/Monete/compare/v2.5.5...v2.5.6) (2026-11-25)


### Bug Fixes

* **host:** show a date answer as the same day in any timezone ([7c8deb7](https://github.com/Endika/Monete/commit/7c8deb79f133948059e88d4269220d2e38e940a4))

## [2.5.5](https://github.com/Endika/Monete/compare/v2.5.4...v2.5.5) (2026-11-25)


### Bug Fixes

* **geo:** accept a place on the equator or the Greenwich meridian ([3b59326](https://github.com/Endika/Monete/commit/3b5932659ddf22c2762ddee7e463cdb123095a13))

## [2.5.4](https://github.com/Endika/Monete/compare/v2.5.3...v2.5.4) (2026-11-25)


### Bug Fixes

* **host:** leave the time out of an all-day party's venue summary ([f3769db](https://github.com/Endika/Monete/commit/f3769db842d13d32de85cd2eb56a28ed5f0f60e2))
* **host:** stop an empty PIN field from removing the party PIN ([9d737e9](https://github.com/Endika/Monete/commit/9d737e9af04be409dc851100e731c087c8e7e43b))
* **pin:** keep the PIN of the party on screen across navigation ([1e73d67](https://github.com/Endika/Monete/commit/1e73d67762cd5fde62708348330812b8fda20d65))

## [2.5.3](https://github.com/Endika/Monete/compare/v2.5.2...v2.5.3) (2026-11-23)


### Bug Fixes

* **pwa:** precache the app again so installed apps update ([2c2dc46](https://github.com/Endika/Monete/commit/2c2dc46e23421e131f47f917781bf93550641608))

## [2.5.2](https://github.com/Endika/Monete/compare/v2.5.1...v2.5.2) (2026-09-27)


### Bug Fixes

* **geo:** throw on address-lookup failure instead of hiding it ([3216eab](https://github.com/Endika/Monete/commit/3216eab756264c1f6b9d1f6915992d6d2940b89d))
* **recents:** never let a non-array stored list crash or get erased ([b4e430b](https://github.com/Endika/Monete/commit/b4e430b3cf2f5ed96f8980e5f04d34a3b87d3263))
* skip Photon for stale queries and drop a mock-call assertion ([2032100](https://github.com/Endika/Monete/commit/20321002305a9e49946159a0e45e1327ee9491dc))
* surface address search/details failures instead of an empty list ([9243f68](https://github.com/Endika/Monete/commit/9243f6806201d735099e476b490483418a83a5b3))

## [2.5.1](https://github.com/Endika/Monete/compare/v2.5.0...v2.5.1) (2026-09-27)


### Bug Fixes

* **db:** drop the pre-PIN RPC overloads ([a5b0e10](https://github.com/Endika/Monete/commit/a5b0e10e0f35591076cb4f39c9724ce51b19bc60))

## [2.5.0](https://github.com/Endika/Monete/compare/v2.4.0...v2.5.0) (2026-09-27)


### Features

* **db:** gate party reads and rsvp writes behind the edit pin ([93a9f9b](https://github.com/Endika/Monete/commit/93a9f9b7eca862db89c7ea8ed25cc8dac767fee8))
* thread the party pin through reads and rsvp writes ([3942d59](https://github.com/Endika/Monete/commit/3942d59b6b3b3ec0d16559bc225234809a1d6b69))


### Bug Fixes

* **db:** make wrong-pin fails stick and only verify resets them ([5ad269f](https://github.com/Endika/Monete/commit/5ad269f261c067ef25934dff7e00cd0d8c02e6eb))
* **db:** serialize the pin throttle guard with a row lock ([dfcdb4b](https://github.com/Endika/Monete/commit/dfcdb4b8dd63f7e9f256b9844447c29b8dbc95f4))
* **db:** the guard's placeholder row must not anchor the window ([16b7c9f](https://github.com/Endika/Monete/commit/16b7c9fd9c39b7ac9b92b6f5369d133afcef3906))
* **i18n:** stop calling the pin gate an organizer-only area ([a74cafa](https://github.com/Endika/Monete/commit/a74cafa9d0da9878ec3a0160136549ee9d6c5608))
* keep the verified PIN in memory when storage throws ([55e4c09](https://github.com/Endika/Monete/commit/55e4c09e91d14db1f0f8aa9e8ec641ca126e7c2c))
* make wrong-pin fails stick and stop resetting on a correct write ([71b2b5c](https://github.com/Endika/Monete/commit/71b2b5c27e65e0be2c28eece30df7d6f18123aa4))
* recover a stale PIN, a throttled read, and a locked recents entry ([8a26769](https://github.com/Endika/Monete/commit/8a2676983f85c6193efc804fbed9c50921565e92))
* recover from a write that finds the PIN stale ([4565e8b](https://github.com/Endika/Monete/commit/4565e8b8d63b5fab5506c63a4c58893327e5759b))
* restore a locked recents entry once the party unlocks ([7891e03](https://github.com/Endika/Monete/commit/7891e034f2abaf592a98580e819054a33084c2c9))

## [2.4.0](https://github.com/Endika/Monete/compare/v2.3.0...v2.4.0) (2026-09-16)


### Features

* **ci:** add CodeQL static analysis ([769327c](https://github.com/Endika/Monete/commit/769327ca7e00c777ddb11b977df43291a660c30c))

## [2.3.0](https://github.com/Endika/Monete/compare/v2.2.3...v2.3.0) (2026-09-16)


### Features

* **ci:** block PRs that introduce high-severity dependency advisories ([81d3634](https://github.com/Endika/Monete/commit/81d363488e5e613df168ef7b013f1fdc92fff9e9))

## [2.2.3](https://github.com/Endika/Monete/compare/v2.2.2...v2.2.3) (2026-09-07)


### Bug Fixes

* repoint the GDPR retention cron at the monete schema ([679fd0d](https://github.com/Endika/Monete/commit/679fd0d02b67859c1b8537c68595fcbe144d49b4))

## [2.2.2](https://github.com/Endika/Monete/compare/v2.2.1...v2.2.2) (2026-09-07)


### Refactor

* move Monete to its own monete schema ([8860245](https://github.com/Endika/Monete/commit/8860245d81392afb396baf9ab3771fcf115652c8))

## [2.2.1](https://github.com/Endika/Monete/compare/v2.2.0...v2.2.1) (2026-09-05)


### Chores

* run lint, prettier and typecheck over tests too ([f7e903b](https://github.com/Endika/Monete/commit/f7e903b9c2cba77d45ce55d403f90472e77f503f))

## [2.2.0](https://github.com/Endika/Monete/compare/v2.1.8...v2.2.0) (2026-09-05)


### Features

* distinguish a deleted party from an unreachable backend ([d6493b1](https://github.com/Endika/Monete/commit/d6493b10be1f93d48e433ea41971464cbe73d38b))


### Bug Fixes

* reset party state on id change and surface the load failure ([4bc86d7](https://github.com/Endika/Monete/commit/4bc86d73a0c8a668abd74078295e7581bcdd8923))


### Chores

* **deps:** bump the npm-minor-patch group with 12 updates ([de44a0e](https://github.com/Endika/Monete/commit/de44a0e532fe935712061e2bfca70eff538b3362))

## [2.1.8](https://github.com/Endika/Monete/compare/v2.1.7...v2.1.8) (2026-09-04)


### Bug Fixes

* override browserslist to 4.28.7 to clear the transitive advisory ([13614fa](https://github.com/Endika/Monete/commit/13614fa182d12b34b019ccc1caae4dee34e617f1))


### Chores

* **deps-dev:** bump the npm-minor-patch group with 6 updates ([6e3cb1d](https://github.com/Endika/Monete/commit/6e3cb1d12099d89861de01510aae6c373f01f09f))
* **deps:** bump fast-uri in the security-npm group across 1 directory ([34e5151](https://github.com/Endika/Monete/commit/34e515123c8958dc60f31907ef8d58c18aa70fb8))
* **deps:** bump the npm-minor-patch group with 10 updates ([526a707](https://github.com/Endika/Monete/commit/526a7070ac0a28027ca63b557f7f969867220bf2))
* **deps:** bump the npm-minor-patch group with 12 updates ([bfe6628](https://github.com/Endika/Monete/commit/bfe6628bf085ea3df814eac0e39b3f2f0a2a0857))
* **deps:** bump the npm-minor-patch group with 6 updates ([de1d171](https://github.com/Endika/Monete/commit/de1d171e8b9523bf74c6b6cfe0bde79b289487ff))
* **deps:** bump the npm-minor-patch group with 7 updates ([39fa0cd](https://github.com/Endika/Monete/commit/39fa0cde7769605bbd26e9f73f188bd55c231a10))

## [2.1.7](https://github.com/Endika/Monete/compare/v2.1.6...v2.1.7) (2026-08-04)


### Chores

* **deps:** bump brace-expansion ([6402eb6](https://github.com/Endika/Monete/commit/6402eb605d635af5738b47afe026e8adcdbfc266))
* **deps:** bump fast-uri from 3.1.2 to 3.1.5 ([6c4f6ea](https://github.com/Endika/Monete/commit/6c4f6ea35b1edd54dfc70a6ce7940c3cfeda9b9f))

## [2.1.6](https://github.com/Endika/Monete/compare/v2.1.5...v2.1.6) (2026-08-01)


### Chores

* **deps-dev:** bump @testing-library/jest-dom from 6.9.1 to 7.0.0 ([f1de202](https://github.com/Endika/Monete/commit/f1de202183c9fc58a95f2a20c50f2c5b247ffd0a))
* **deps-dev:** bump jsdom from 29.1.1 to 30.0.0 ([e2a4af2](https://github.com/Endika/Monete/commit/e2a4af2a294a8d4a8579cb3787f4d1a431f6a0f6))
* **deps:** bump the npm-minor-patch group with 10 updates ([3c9c9f6](https://github.com/Endika/Monete/commit/3c9c9f6584ebedfad423e2d45a627650fa15046e))
* **deps:** bump the npm-minor-patch group with 5 updates ([28cc066](https://github.com/Endika/Monete/commit/28cc066409ea2668638a296e2e6a8bf7d62a577e))

## [2.1.5](https://github.com/Endika/Monete/compare/v2.1.4...v2.1.5) (2026-07-20)


### Chores

* **deps:** bump the npm-minor-patch group with 11 updates ([d7e1fce](https://github.com/Endika/Monete/commit/d7e1fceb89272b25050f1824c43799174c539800))

## [2.1.4](https://github.com/Endika/Monete/compare/v2.1.3...v2.1.4) (2026-07-13)


### Bug Fixes

* prevent accidental pinch and double-tap zoom on mobile ([49376ef](https://github.com/Endika/Monete/commit/49376ef0a337a7ea8717503ecf9e9e5f8a4d9e94))


### Chores

* **deps:** bump the npm-minor-patch group with 10 updates ([4e13a93](https://github.com/Endika/Monete/commit/4e13a93ce47e900db9860f9151d3d74b72d03f5a))

## [2.1.3](https://github.com/Endika/Monete/compare/v2.1.2...v2.1.3) (2026-07-06)


### Chores

* **ci:** drop redundant deploy dispatch from release flow ([64493da](https://github.com/Endika/Monete/commit/64493dad70940f206d5dd65ad150229c4250e902))
* **deps:** bump the npm-minor-patch group across 1 directory with 17 updates ([82deffa](https://github.com/Endika/Monete/commit/82deffa608a7229522e6d19c698a5d4cd55bd514))
* **deps:** sync package-lock.json with bumped dependencies ([237a29d](https://github.com/Endika/Monete/commit/237a29d7d9a2f43d9f4027ef7903a4ac44551f56))

## [2.1.2](https://github.com/Endika/Monete/compare/v2.1.1...v2.1.2) (2026-07-06)


### Bug Fixes

* **ci:** stop release-please auto-merge loop ([7ca19e0](https://github.com/Endika/Monete/commit/7ca19e08348e4733798f21ffac047c7f7c9de650))


### Chores

* **deps:** bump the npm-minor-patch group with 12 updates ([dff0a6d](https://github.com/Endika/Monete/commit/dff0a6dabe6e91f9add900bfb9962a9adddcdf0e))

## [2.1.1](https://github.com/Endika/Monete/compare/v2.1.0...v2.1.1) (2026-06-21)


### Chores

* **deps:** bump the npm-minor-patch group with 11 updates ([3352e43](https://github.com/Endika/Monete/commit/3352e4318be14fed789d748bf6025beaac132f44))
* **deps:** bump the npm-minor-patch group with 8 updates ([e188523](https://github.com/Endika/Monete/commit/e1885233db0a9a6f357358b643384a60e602e075))

## [2.1.0](https://github.com/Endika/Monete/compare/v2.0.1...v2.1.0) (2026-06-08)


### Features

* **gdpr:** add party erasure, retention and privacy notice ([72366f5](https://github.com/Endika/Monete/commit/72366f57735b0b1b93f7233fdb2576282cc067ed))

## [2.0.1](https://github.com/Endika/Monete/compare/v2.0.0...v2.0.1) (2026-06-08)


### Bug Fixes

* **security:** throttle server-side PIN guessing ([5021695](https://github.com/Endika/Monete/commit/5021695a0e829b7f86677f1302b0e12d583c34f0))

## [2.0.0](https://github.com/Endika/Monete/compare/v1.11.2...v2.0.0) (2026-06-08)


### ⚠ BREAKING CHANGES

* **security:** route all DB access through SECURITY DEFINER RPCs

### Features

* **security:** route all DB access through SECURITY DEFINER RPCs ([ac79d9a](https://github.com/Endika/Monete/commit/ac79d9ad3136153b2da84aa63e8a28910c06014d))

## [1.11.2](https://github.com/Endika/Monete/compare/v1.11.1...v1.11.2) (2026-06-06)


### Chores

* **deps:** bump the npm-minor-patch group with 12 updates ([b721b5d](https://github.com/Endika/Monete/commit/b721b5d6603e158bf66e8cea907caa33f36f4f3a))

## [1.11.1](https://github.com/Endika/Monete/compare/v1.11.0...v1.11.1) (2026-06-02)


### Bug Fixes

* sync my-events list title after editing event details ([70d88d6](https://github.com/Endika/Monete/commit/70d88d6d350c757ad618e14b267ff925ea2231e1))

## [1.11.0](https://github.com/Endika/Monete/compare/v1.10.0...v1.11.0) (2026-06-02)


### Features

* **host:** expand guest rows to view their answers inline ([4742e1f](https://github.com/Endika/Monete/commit/4742e1f38404dee071da1ddc3890532d63fc21e8))

## [1.10.0](https://github.com/Endika/Monete/compare/v1.9.0...v1.10.0) (2026-05-30)


### Features

* **event:** optional venue name with places autofill ([eb06d8d](https://github.com/Endika/Monete/commit/eb06d8d1543a92a08151114d5c7cbfa579ea9772))

## [1.9.0](https://github.com/Endika/Monete/compare/v1.8.0...v1.9.0) (2026-05-30)


### Features

* **rsvp:** host can mark birthday children (1 or N) ([ceec1b1](https://github.com/Endika/Monete/commit/ceec1b1bdd94ea90b0fd6fba4c7169916528d934))


### Bug Fixes

* **host:** use child id as headcount row key ([6bdf8d4](https://github.com/Endika/Monete/commit/6bdf8d44695b6012b1496f466fe041839bc1c5f7))


### Documentation

* add app icon to README header ([a5a52f9](https://github.com/Endika/Monete/commit/a5a52f9ab71e5bed79f2c4613dbfbec490fda52c))

## [1.8.0](https://github.com/Endika/Monete/compare/v1.7.0...v1.8.0) (2026-05-30)


### Features

* **host:** explicit remove-PIN button and status ([0b9ee00](https://github.com/Endika/Monete/commit/0b9ee00741526a963714803bd4da2c62780bea65))
* **host:** show numeric family question totals in headcount ([06b4a5b](https://github.com/Endika/Monete/commit/06b4a5bf2c1bbc6c2a4465420124ee04b3253788))
* **pwa:** install-app affordance in footer via shared hook ([4023501](https://github.com/Endika/Monete/commit/4023501d195f168014de54dc26587ab559796580))
* **ui:** pin-gate help text and example placeholders ([1e0eaf8](https://github.com/Endika/Monete/commit/1e0eaf873744dd0ae5b6e2b213ffc3d7ae653e5c))
* **ui:** saving/saved feedback on save and submit buttons ([3b0dae6](https://github.com/Endika/Monete/commit/3b0dae61330d91b6ee8c3e8f93d4c147be4c70b9))


### Bug Fixes

* **ui:** propagate submit errors and clean up saving timer ([cd66b64](https://github.com/Endika/Monete/commit/cd66b6459ea06906f0f88c168818ac6550f53242))

## [1.7.0](https://github.com/Endika/Monete/compare/v1.6.1...v1.7.0) (2026-05-29)


### Features

* **i18n:** inclusive child/adult/guest wording (es/gl/ca/va) ([5041b18](https://github.com/Endika/Monete/commit/5041b18c18115a56d8b7572b67926f9f68fa77bf))

## [1.6.1](https://github.com/Endika/Monete/compare/v1.6.0...v1.6.1) (2026-05-29)


### Bug Fixes

* **ui:** scrollable modal with sticky close button ([3b077a5](https://github.com/Endika/Monete/commit/3b077a5a7c27d0f8c60f7bc49fc1a44d5aea3098))

## [1.6.0](https://github.com/Endika/Monete/compare/v1.5.2...v1.6.0) (2026-05-29)


### Features

* **i18n:** inclusive 'we are the family of' label ([48deca5](https://github.com/Endika/Monete/commit/48deca50386d9b76f9b75ab55bd50e3b0394db49))

## [1.5.2](https://github.com/Endika/Monete/compare/v1.5.1...v1.5.2) (2026-05-29)


### Bug Fixes

* **guest:** hide 'not listed' button once a family is claimed ([ced838f](https://github.com/Endika/Monete/commit/ced838f1a4accb12d6cf4fcda9847e8ba7033947))

## [1.5.1](https://github.com/Endika/Monete/compare/v1.5.0...v1.5.1) (2026-05-29)


### Bug Fixes

* **guest:** show 'this is us' only when no family claimed ([b2f92ae](https://github.com/Endika/Monete/commit/b2f92ae58681805e54830457076d7248adbfb1b7))

## [1.5.0](https://github.com/Endika/Monete/compare/v1.4.0...v1.5.0) (2026-05-29)


### Features

* **geo:** google places autocomplete with photon fallback ([6b3c4b6](https://github.com/Endika/Monete/commit/6b3c4b6675a21b7df679c3a818d729af0ae58e99))

## [1.4.0](https://github.com/Endika/Monete/compare/v1.3.0...v1.4.0) (2026-05-29)


### Features

* **map:** embedded google map with keyless fallback ([a18f631](https://github.com/Endika/Monete/commit/a18f6316951af9f3827c64b93ddf9c5b3cf99de8))

## [1.3.0](https://github.com/Endika/Monete/compare/v1.2.0...v1.3.0) (2026-05-29)


### Features

* **guest:** claim your family via this-is-us, with un-claim ([c5e2393](https://github.com/Endika/Monete/commit/c5e239336a2cefdf75fa8c39925e73ead967e982))


### Bug Fixes

* **ui:** use LanguageSwitcher (flag icons) in footer ([a643ff2](https://github.com/Endika/Monete/commit/a643ff25a8b1c059518a3c01fa796c8787dd765c))

## [1.2.0](https://github.com/Endika/Monete/compare/v1.1.0...v1.2.0) (2026-05-29)


### Features

* **domain:** sibling flag, event coords, schema 3 ([d1969c6](https://github.com/Endika/Monete/commit/d1969c63597c2ac14634d6aad7fd506771752a4f))
* **geo:** photon address search and maps coords link ([415f1c5](https://github.com/Endika/Monete/commit/415f1c5a5b6eea5a24245dff3edd0200a5965789))
* **guest:** autofill first child and sibling checkbox ([46f4873](https://github.com/Endika/Monete/commit/46f4873ff5fb4ed77e58878f3fd658393b97cd00))
* **guest:** which-family prompt, not-listed, back ([a78312b](https://github.com/Endika/Monete/commit/a78312b2803faa20d70f6694d1d78a9340c1bb5f))
* **host:** sibling tags and invited/sibling breakdown ([7ea9756](https://github.com/Endika/Monete/commit/7ea975677895080fdfa0d503093925eb5c540354))
* **i18n:** v1.2 keys and festive exclamation polish ([066476a](https://github.com/Endika/Monete/commit/066476a2654925c29eb81a0e8bebf63330a2f3fd))
* **presentation:** headcount invited vs siblings ([774fd33](https://github.com/Endika/Monete/commit/774fd33811504ac1ebc3b32fdaf576fc96939d6a))
* **ui:** clickable header logo with home nav ([a9d377c](https://github.com/Endika/Monete/commit/a9d377ce24691ed426d48df624d6db59802c167b))
* **ui:** keyless address autocomplete with coords ([a437308](https://github.com/Endika/Monete/commit/a43730805dda17ad2ee42a919cbe2d77a0bd614d))


### Bug Fixes

* **calendar:** render menu in-flow so it is not clipped ([1249ec4](https://github.com/Endika/Monete/commit/1249ec49faa8f386dab9925fcad04ea3348ecc89))
* **v1.2:** forward lat/lng, preserve isSibling on edit, autofill guard ([8659f93](https://github.com/Endika/Monete/commit/8659f935f17f10019df3807467eb7ada7a0084d4))

## [1.1.0](https://github.com/Endika/Monete/compare/v1.0.1...v1.1.0) (2026-05-29)


### Features

* **application:** rsvp edit/remove handlers + allDay dtos ([7922e2a](https://github.com/Endika/Monete/commit/7922e2acb3de225ec86aa5939c966dd832403182))
* **calendar:** two reliable add-to-calendar options ([9dbe924](https://github.com/Endika/Monete/commit/9dbe924fdf228c33142714c3d49b472318d2b7fe))
* **db:** party_sizes monitoring view migration ([4762eea](https://github.com/Endika/Monete/commit/4762eeab2b59c1d1c1ef111f465757f0fed38bff))
* **domain:** add allDay to event details, bump schema to 2 ([afef3a2](https://github.com/Endika/Monete/commit/afef3a2b49f3bf7765e80cd7d7556a40b90a436e))
* **domain:** update and remove rsvp by id ([df05f87](https://github.com/Endika/Monete/commit/df05f8746e6c3875d6b0ebbd46a99177d5b21dc0))
* **guest:** participant list, open edit, add another family ([f4c0add](https://github.com/Endika/Monete/commit/f4c0add291c18b03c4256ef9d8cd832dc2d0e9c0))
* **home:** my-parties dashboard (organizing/attending) ([c7e1ff9](https://github.com/Endika/Monete/commit/c7e1ff954e9b09ee6a581954adfaa4325f9c1c14))
* **host:** add/edit/delete participant responses ([e3eb903](https://github.com/Endika/Monete/commit/e3eb9030169c7bb087bb02a125ae8bba04665c35))
* **i18n:** keys for my-parties, edit, calendar, maps ([a75d4de](https://github.com/Endika/Monete/commit/a75d4de180567e3006137023eafff5620b5dbac3))
* **i18n:** language switcher with flag icons ([9409230](https://github.com/Endika/Monete/commit/9409230b0876b6e58f0dac3d6dde19d8d3f13d6d))
* **persistence:** device-local recents store ([2a5e591](https://github.com/Endika/Monete/commit/2a5e59178481b0a3e1ad94c2f1648552d4073f4b))
* **persistence:** rsvp edit/remove migration and repo test ([a5581c8](https://github.com/Endika/Monete/commit/a5581c8a368769c449e64395169b4b13f05ffd6e))
* **persistence:** update/remove rsvp on repository ([991f3e3](https://github.com/Endika/Monete/commit/991f3e3a73ec2c00f4527d27481b4988330f5836))
* **ui:** date-first time fields and maps address link ([1eab6c7](https://github.com/Endika/Monete/commit/1eab6c765cc98a878e5f9c21bc1f03a1c6ba95bc))
* **util:** all-day calendar (.ics and google) ([412a8f6](https://github.com/Endika/Monete/commit/412a8f6cf1378c960709b7f7fce81e6db8cf1889))
* **util:** event date/time compose and split ([fa7f1d5](https://github.com/Endika/Monete/commit/fa7f1d55c53078b6ac56b834d6ee292bd2997a2d))
* **util:** google maps search url ([541b2d4](https://github.com/Endika/Monete/commit/541b2d4b991f05e04a33c5a4ca1c911986d32f0a))


### Bug Fixes

* **util:** store event times as utc iso for dto validity ([6eafdfb](https://github.com/Endika/Monete/commit/6eafdfb8b285bbbbb237b47c9aec4883fe33c0f4))
* **v1.1:** forward allDay, reseed edit form, i18n hardcoded labels ([3769a70](https://github.com/Endika/Monete/commit/3769a70b8bb586888a0bbbdb71d1aa56cc8a2916))

## [1.0.1](https://github.com/Endika/Monete/compare/v1.0.0...v1.0.1) (2026-05-29)


### Bug Fixes

* **routing:** build party links with base path ([2950f9b](https://github.com/Endika/Monete/commit/2950f9bc31bbaba3ddc89a1b46901f187db9b6d6))

## [1.0.0](https://github.com/Endika/Monete/compare/v0.1.0...v1.0.0) (2026-05-29)


### Features

* **application:** create party handler ([bc95dc9](https://github.com/Endika/Monete/commit/bc95dc93ec0f4dc511c99d5968e6d13827a5e5b5))
* **application:** host config handlers ([164399d](https://github.com/Endika/Monete/commit/164399d7515d7d0e8b9923c6ae3de66696491176))
* **application:** optimistic retry helper ([a52e81e](https://github.com/Endika/Monete/commit/a52e81e6e1dbca3d11e869651302fdc57d5eb9a3))
* **application:** submit rsvp and refresh party handlers ([b0731ff](https://github.com/Endika/Monete/commit/b0731ffb27005407a5ce062dd1c333706d00ee74))
* **app:** routing shell and entry point ([3b4943a](https://github.com/Endika/Monete/commit/3b4943a29837635458b94850f440671ffeca8d7f))
* **di:** container and wiring ([d6271dd](https://github.com/Endika/Monete/commit/d6271dd68b3c0063404773487b99a7921d6214a7))
* **domain:** add EditPin value object ([fa48f80](https://github.com/Endika/Monete/commit/fa48f80e80fda17df5e2a5a2d5b99049a5bcfb21))
* **domain:** add Party entity types and create ([046f000](https://github.com/Endika/Monete/commit/046f0001ba578ff09b76d6b5dcdb09aa7b61e8fd))
* **domain:** add PartyId value object ([6b3380e](https://github.com/Endika/Monete/commit/6b3380ef41e1113eb6e238c5f6cee377b63343c7))
* **domain:** edit party details and pin ([f0026f7](https://github.com/Endika/Monete/commit/f0026f7f58456fe5a6d999c8da47a078ea80ac04))
* **domain:** party question management ([359bfde](https://github.com/Endika/Monete/commit/359bfde2d9e8902acfe181a190df77409ef2d9e7))
* **domain:** validate and build family rsvp ([a8f138b](https://github.com/Endika/Monete/commit/a8f138b41100143b43b8b682502434fef16b94ba))
* **guest:** add to calendar button ([1f42b91](https://github.com/Endika/Monete/commit/1f42b91b0f7ada16ad5b2a38649ea992deb9682c))
* **guest:** rsvp form and guest page ([c362b01](https://github.com/Endika/Monete/commit/c362b019ddb31bfda8a19d587194f81f1406da17))
* **home:** create party form ([e080e12](https://github.com/Endika/Monete/commit/e080e125329baacc2fa5721c0809a5315904bf42))
* **host:** headcount view and venue summary ([76e80f1](https://github.com/Endika/Monete/commit/76e80f1bd912038e804191b26be014df4f904035))
* **host:** pin gate and host dashboard ([6b22895](https://github.com/Endika/Monete/commit/6b22895eaa56ec083373eaa80b5bb23edb65622d))
* **host:** question builder and standard presets ([fb2740a](https://github.com/Endika/Monete/commit/fb2740a86de615fcefe7d909b09d949e848ac82e))
* **i18n:** config and base locales ([4aa30a6](https://github.com/Endika/Monete/commit/4aa30a69faef78e0846b05e2c3a83e124dfb0e2d))
* **i18n:** translate es, gl, eu, ca, va locales ([08cab0f](https://github.com/Endika/Monete/commit/08cab0f47c2506ccd76fb7c9902ca904540af541))
* **persistence:** in-memory party repository fake ([b66c035](https://github.com/Endika/Monete/commit/b66c035df00975f29cc58a598c38f132a4991c3b))
* **persistence:** parties table, append_rsvp rpc, schema guard ([b21fa52](https://github.com/Endika/Monete/commit/b21fa52eb982be7c1671f0491617186c1bdf83e6))
* **persistence:** party repository port and schema version ([adc4763](https://github.com/Endika/Monete/commit/adc476311a3b619d04e5089f13d8e53ff0a48e31))
* **persistence:** party snapshot zod schema ([0f4e83e](https://github.com/Endika/Monete/commit/0f4e83e017af3d67ca734419801ca80650ef8561))
* **persistence:** supabase party repository ([0ad4c54](https://github.com/Endika/Monete/commit/0ad4c54445407dd9d1d9432229970aac60286350))
* **presentation:** calendar links and whatsapp share ([f69b879](https://github.com/Endika/Monete/commit/f69b8792c4f887c366f6279926fd89f6c6e9cb65))
* **presentation:** headcount derivation ([aa97c7e](https://github.com/Endika/Monete/commit/aa97c7ebf0e107cb1c0d5ce3b2607ac301c83a2f))
* **presentation:** primitives, container and party context ([daa3811](https://github.com/Endika/Monete/commit/daa3811788063ef8dbe23503fe68f65b3cd0b739))
* **presentation:** venue summary formatter ([315e18d](https://github.com/Endika/Monete/commit/315e18dc0722ca45ddc96318534943ba1436c992))
* **ui:** childlike crayon monkey mascot ([b5ff0f7](https://github.com/Endika/Monete/commit/b5ff0f711ff6fba7cc2e8ed945fcf5d5f4a94aa6))
* **ui:** festive redesign of screens and warmer Spanish copy ([839d43f](https://github.com/Endika/Monete/commit/839d43f00272bfe08699c6d620dda94e1dd91402))
* **ui:** festive theme foundation and primitives ([babdc64](https://github.com/Endika/Monete/commit/babdc64283c4c19adc74dfc717a2549c105c8069))
* **ui:** footer version, PWA banners, language switcher ([d9685dc](https://github.com/Endika/Monete/commit/d9685dc81022b05005278f52e83df4cba4629681))
* **ui:** hand-drawn freehand monkey mascot ([8cbc23d](https://github.com/Endika/Monete/commit/8cbc23d1794b56bcc3197771416ad269999c3497))
* **ui:** monkey mascot, favicon and PWA icons ([3a92820](https://github.com/Endika/Monete/commit/3a92820df5c9d0decc9747ba982df6a43e4bc0ab))
* **ui:** redraw mascot as a cheerful cartoon monkey ([f444b4c](https://github.com/Endika/Monete/commit/f444b4ccfbc6c4f20bdec7de18006a2f0541f7ed))
* **ui:** refine monkey mascot and icons for legibility ([63d2da8](https://github.com/Endika/Monete/commit/63d2da823e00a5f25c7f0a980096bfcd2ede59b8))
* **ui:** warm cheerful cartoon monkey mascot ([83dbde1](https://github.com/Endika/Monete/commit/83dbde18ef7e556aac966d5b80d29d226ba63e14))


### Bug Fixes

* **domain:** copy answer maps and event to preserve immutability ([36daa02](https://github.com/Endika/Monete/commit/36daa0285788243c9a69e0fc4ee4167800472601))
* **presentation:** form sync, stable keys, i18n, modal, feedback ([43190db](https://github.com/Endika/Monete/commit/43190db015c465eb5340707fe269e4d0812d4f79))


### Chores

* **deps-dev:** bump @commitlint/cli from 20.5.3 to 21.0.2 ([c806e8b](https://github.com/Endika/Monete/commit/c806e8b191c9b6cb964ae193939d1f112ee58023))
* **deps-dev:** bump @commitlint/config-conventional ([2476a83](https://github.com/Endika/Monete/commit/2476a83f50a32dd90b82bb9c64834310f8d2935b))
* ignore internal planning notes ([35b2aef](https://github.com/Endika/Monete/commit/35b2aefa38c43bccbbd9a2135cbeb05e669fb41e))
* readme and release flow alignment ([47d5481](https://github.com/Endika/Monete/commit/47d5481eff48e76c737c132662ef41cf6d1e26e5))
* release Monete 1.0.0 ([7115d6b](https://github.com/Endika/Monete/commit/7115d6b74eeab6cafa3d7f857d655d03f5fed0f4))
* scaffold Monete from sibling-app template ([aea7daa](https://github.com/Endika/Monete/commit/aea7daa4e60c2ea828e782a8e783d3ce957b37d9))
