## [1.25.0](https://github.com/ruchernchong/simplycpf/compare/v1.24.0...v1.25.0) (2026-12-08)

### Features

* cut over CPF rate tables at Singapore midnight ([f57e1bb](https://github.com/ruchernchong/simplycpf/commit/f57e1bb01845332741600aa08f0c14c6d233fdcc))

## [1.24.0](https://github.com/ruchernchong/simplycpf/compare/v1.23.7...v1.24.0) (2026-12-08)

### Features

* apply 1 Jan 2027 CPF rates by projected year ([4b50093](https://github.com/ruchernchong/simplycpf/commit/4b50093c30ef7dd3f56551be8f1b836c30f90f3b))

## [1.23.7](https://github.com/ruchernchong/simplycpf/compare/v1.23.6...v1.23.7) (2026-12-06)

### Bug Fixes

* bump pnpm to 12.26.0 for CVE-2026-145650 ([0a5b47c](https://github.com/ruchernchong/simplycpf/commit/0a5b47c8c4ee485d196dfd12f7980973abb15ffc))

## [1.23.6](https://github.com/ruchernchong/simplycpf/compare/v1.23.5...v1.23.6) (2026-11-30)

### Bug Fixes

* dedupe @upstash/redis to 1.41.1 ([a9fbcd8](https://github.com/ruchernchong/simplycpf/commit/a9fbcd801e8e71a25c323c7bf926185cd478dfff))

## [1.23.5](https://github.com/ruchernchong/simplycpf/compare/v1.23.4...v1.23.5) (2026-11-30)

### Bug Fixes

* resolve income ceiling in force on the requested date ([dd4d250](https://github.com/ruchernchong/simplycpf/commit/dd4d25094c86a0e0c3656394108e544194acf38b))

## [1.23.4](https://github.com/ruchernchong/simplycpf/compare/v1.23.3...v1.23.4) (2026-11-30)

### Performance Improvements

* cache year blocks with max profile ([29430cc](https://github.com/ruchernchong/simplycpf/commit/29430cccad833fc245f0b881b4848270c77113cb))
* drop ceiling date effect ([b49c3f8](https://github.com/ruchernchong/simplycpf/commit/b49c3f8d6c1d6c45c9423aa69b2f2c74e072c54e))
* enable cache components ([1cbad52](https://github.com/ruchernchong/simplycpf/commit/1cbad52030a46944a8d513d592b734a2f5c67b3c))

## [1.23.3](https://github.com/ruchernchong/simplycpf/compare/v1.23.2...v1.23.3) (2026-11-30)

### Bug Fixes

* cap post-55 ra contributions at age-55 frs ([dc2753e](https://github.com/ruchernchong/simplycpf/commit/dc2753e08d1628f87575f8fcd0cab8247b7d37da))
* route cpf extra interest and post-55 contributions correctly ([891c0ba](https://github.com/ruchernchong/simplycpf/commit/891c0bae068a9afeca15723300464b34d88055ca))
* use cohort frs when projection starts after 55 ([f57088e](https://github.com/ruchernchong/simplycpf/commit/f57088e9ecae3c6b910ccfc9812d2b2748809d45))

## [1.23.2](https://github.com/ruchernchong/simplycpf/compare/v1.23.1...v1.23.2) (2026-11-30)

### Performance Improvements

* skip proxy for static assets and posthog ([5c5c235](https://github.com/ruchernchong/simplycpf/commit/5c5c23544a01cf457b9d2f460f5a683f0d706626))

## [1.23.1](https://github.com/ruchernchong/simplycpf/compare/v1.23.0...v1.23.1) (2026-11-30)

### Bug Fixes

* use HeroUI Pro subpath imports ([0043d37](https://github.com/ruchernchong/simplycpf/commit/0043d37a2d98263114479b3621504fb8df68bda6))

## [1.23.0](https://github.com/ruchernchong/simplycpf/compare/v1.22.2...v1.23.0) (2026-08-03)

### Features

* add accrued interest screen for oa used on a home ([a05a18f](https://github.com/ruchernchong/simplycpf/commit/a05a18f59e90e25702ea3b34ee1b8d99958dfab4))
* add API rate limiting ([1cbe3c6](https://github.com/ruchernchong/simplycpf/commit/1cbe3c6183453bca4defcbe215b14942a7e4c4de))
* add cpf at 55 screen ([1f6881a](https://github.com/ruchernchong/simplycpf/commit/1f6881a01c23cde8424c3e60c7d6f12654d2294f))
* add cpf self-check screen ([3e25152](https://github.com/ruchernchong/simplycpf/commit/3e251522f7438525a562c76abdb845c28950bab7))
* add oa accrued interest calculation ([8c87b49](https://github.com/ruchernchong/simplycpf/commit/8c87b49a329d6cf828ed37dc7136faf5213b5056))
* add projection inputs selector ([d14e04c](https://github.com/ruchernchong/simplycpf/commit/d14e04cb3735de253e31c73602a2cccaa25a37d5))
* add shared split bar, page header and stat band ([5c64d3c](https://github.com/ruchernchong/simplycpf/commit/5c64d3cb2c218eb710f77a82a8e8e4db0264358c))
* align globals.css with HeroUI theme shape and SimplyCPF tokens ([6d43aa7](https://github.com/ruchernchong/simplycpf/commit/6d43aa7afc5dc2b22a914bb87b4f2f3766cf5648))
* apply the brand kit to icons and og cards ([609f3d6](https://github.com/ruchernchong/simplycpf/commit/609f3d60e9e8fb486212d39a7f85e8d447cbb030))
* emit page schema in the html and close seo gaps ([68f2ce7](https://github.com/ruchernchong/simplycpf/commit/68f2ce71be8164d1d2b21d69fdfbc101d1d00763))
* let every screen take your own numbers ([339f61f](https://github.com/ruchernchong/simplycpf/commit/339f61fdb050317e0ffedd262b2280b703c75d12))
* migrate product headings and ledes to HeroUI Typography ([ebcec39](https://github.com/ruchernchong/simplycpf/commit/ebcec39f61696cb7a3c284de90a4cf67a3591c58))
* protect cheat sheet download with BotID ([4d75912](https://github.com/ruchernchong/simplycpf/commit/4d75912f247fdb5a1d96e222f1a6e76c5edc9499))
* rebuild calculator screen with heroui components ([b2efb8d](https://github.com/ruchernchong/simplycpf/commit/b2efb8d7ecb44289b18677dfff2f7e1d045439b2))
* rebuild cheat sheet as a printable reference card ([fc2aa88](https://github.com/ruchernchong/simplycpf/commit/fc2aa8814264a209ca9c1fa1c865e5a509fb41da))
* rebuild comparison screen as side-by-side columns ([9cab855](https://github.com/ruchernchong/simplycpf/commit/9cab8556e3991bf2dd4143ea0db6178a335f7cca))
* rebuild cpf life screen with three plan shapes ([c491559](https://github.com/ruchernchong/simplycpf/commit/c491559575cc046dfeee5d82352b3c7fd168b078))
* rebuild design tokens on heroui theme variables ([3d0e735](https://github.com/ruchernchong/simplycpf/commit/3d0e73537249e04a6f193940165778466a3e9e45))
* rebuild home page around the five questions ([f43767a](https://github.com/ruchernchong/simplycpf/commit/f43767a79cace73a6934935cc85b08bce362f15d))
* rebuild rates screen with contribution tables ([5202d91](https://github.com/ruchernchong/simplycpf/commit/5202d912b39f50b37e8e038c1c02a248d057f2cf))
* rebuild site header and footer for the new nav ([9aea6c5](https://github.com/ruchernchong/simplycpf/commit/9aea6c54c92e9ccf524287962fadb212b72bc60b))
* restore product UI with HeroUI OSS and Pro primitives ([17062de](https://github.com/ruchernchong/simplycpf/commit/17062de9e23b6ceb760f8d06c82fb4bd17275ee6))

### Bug Fixes

* address Greptile review on SEO KPI blocks ([3ae21d4](https://github.com/ruchernchong/simplycpf/commit/3ae21d47b0168820b932708328ac6e65af0deb17))
* address the review on the nav and shadcn migration ([b8b10e6](https://github.com/ruchernchong/simplycpf/commit/b8b10e6ce36b6d5c261944376e6a7de6e870c8f7))
* align Age 55+ KPI tile and Link mock with review feedback ([d4aa3bb](https://github.com/ruchernchong/simplycpf/commit/d4aa3bb71d68c9385b32883021edcd240ba353ec))
* align spacing and share the projection selector shallowly ([fe21fca](https://github.com/ruchernchong/simplycpf/commit/fe21fca1b2e1ae73f1baf35321b24098aa9c5cdf))
* anchor cpf life payouts to published cpf figures ([dabc3a3](https://github.com/ruchernchong/simplycpf/commit/dabc3a3ed9a4ed474ddcefa3839ae99d3fad841f))
* correct senior cpf rates to the 1 jan 2026 tables ([be7aecf](https://github.com/ruchernchong/simplycpf/commit/be7aecfd51ef5115941a7444197d7ec785d985e0))
* declare pnpm workspace package ([4e6d179](https://github.com/ruchernchong/simplycpf/commit/4e6d179b2cf89b250e62b28f38b7363c06436adb))
* derive the quoted ceiling from the data-as-of year ([6a2c111](https://github.com/ruchernchong/simplycpf/commit/6a2c11188b4caf8793f11796e2efc249776ab761))
* disable husky during semantic-release commits ([efeda04](https://github.com/ruchernchong/simplycpf/commit/efeda0469e2c89122df7f97fa5fe8e37939122ba))
* drop Typography render props and keep HomeConfusions as RSC ([a31b9be](https://github.com/ruchernchong/simplycpf/commit/a31b9bef165389a0c3f9fd09b561efbc01d43aa6))
* extract readiness questions data to clear Sonar duplication ([47a851b](https://github.com/ruchernchong/simplycpf/commit/47a851b41d04828af774e2897b7b6341d2aec46b))
* keep four shadcn primitives until their last consumers migrate ([8e67ba3](https://github.com/ruchernchong/simplycpf/commit/8e67ba3dc80587898eb65d75937a56632f05cfc2))
* pass HEROUI_AUTH_TOKEN to release install step ([04fa1de](https://github.com/ruchernchong/simplycpf/commit/04fa1debff6c8708b10805646f9e9f66ed51952c))
* pin number formatting to en-sg ([76fbc6e](https://github.com/ruchernchong/simplycpf/commit/76fbc6ed55ecdac0413dd8e5f327ebe3e9851542))
* pin react aria formatting to the en-sg locale ([a47bd14](https://github.com/ruchernchong/simplycpf/commit/a47bd14d9adc61ac2024be878ba38bfba21dbd6b))
* put the new header and footer spacing on the grid ([0d0cf05](https://github.com/ruchernchong/simplycpf/commit/0d0cf0586186e551e931ca68d739e5901d7efac2))
* put the shared primitives on the grid and type their returns ([dad5a30](https://github.com/ruchernchong/simplycpf/commit/dad5a300dddeec1d41d85976d14a81e6656067b7))
* reduce readiness form duplication for Sonar quality gate ([6438869](https://github.com/ruchernchong/simplycpf/commit/64388694ee5dc08fac47d82baf6aa1923f8a2c0d))
* restore gap between header and page body ([ae55d22](https://github.com/ruchernchong/simplycpf/commit/ae55d22d35e1218bcfaa5578d3dbbbdd977674fe))
* restore max-w on what-if scenario description ([6afeda8](https://github.com/ruchernchong/simplycpf/commit/6afeda86e2c1324df62f4e867a8d505c88c1d9cf))
* restore Vercel build and address Greptile review ([8aaa0ba](https://github.com/ruchernchong/simplycpf/commit/8aaa0baa1b2970ff89ea8a17af0ccbaa27635525))
* sort ceiling dates with an explicit comparator ([7719c49](https://github.com/ruchernchong/simplycpf/commit/7719c4973756e5b9bc2eec2c6e472e0a748c9f4b))
* store readiness questions in JSON to clear Sonar CPD ([a2d3df3](https://github.com/ruchernchong/simplycpf/commit/a2d3df3c3f98b54957ea4ef5402edf7c6b9494d8))
* treat 55 as the retirement account age, and align spacing ([d994a7b](https://github.com/ruchernchong/simplycpf/commit/d994a7ba411e630217bd2fc910e3f10e991a1554))
* update imports and finish src cleanup after renames ([e652840](https://github.com/ruchernchong/simplycpf/commit/e65284051f1deddaec9e14a7e276789ca12cebf2))
* use packageManager pnpm version in release workflow ([d13c157](https://github.com/ruchernchong/simplycpf/commit/d13c157790db6d2da4d1e99c87cdb07550c965a3))
* use RSC-safe KPI.Value in SEO statistic blocks ([2f905eb](https://github.com/ruchernchong/simplycpf/commit/2f905eb81c54c83f10c87b1cc6d04e1012c77b1a))

## [1.22.2](https://github.com/ruchernchong/simplycpf/compare/v1.22.1...v1.22.2) (2026-04-19)

### Bug Fixes

* remove effect that wiped inputs on unchecking remember ([c5ca8a9](https://github.com/ruchernchong/simplycpf/commit/c5ca8a991a95bb5a3b991a0d0095fa9b5fd755d0))
* use items prop on Select to display correct labels ([b055067](https://github.com/ruchernchong/simplycpf/commit/b0550670c00861b935b14f6eb62bbf6326bffa53))

## [1.22.1](https://github.com/ruchernchong/simplycpf/compare/v1.22.0...v1.22.1) (2026-04-19)

### Bug Fixes

* resolve circular font-sans and broken font-mono in globals.css ([f2a51e6](https://github.com/ruchernchong/simplycpf/commit/f2a51e6c1c64fa23fcc42df5ba988bbe7b015061))

## [1.22.0](https://github.com/ruchernchong/simplycpf/compare/v1.21.0...v1.22.0) (2026-04-18)

### Features

* add FAQ pages, OG images, and age-specific calculator routes ([38df827](https://github.com/ruchernchong/simplycpf/commit/38df8279ed5ded4d918c604daf806eec5a2a8cfd))

## [1.21.0](https://github.com/ruchernchong/simplycpf/compare/v1.20.0...v1.21.0) (2026-04-18)

### Features

* add CPF lead magnets with optional email delivery ([fbfd4e9](https://github.com/ruchernchong/simplycpf/commit/fbfd4e901724304e692209cfb66e0349fc5f5199))
* add CPF LIFE estimator and expand documentation ([87db88e](https://github.com/ruchernchong/simplycpf/commit/87db88eee936a6b6d6487130d51d1dfd4c0b1ab7))
* add CPF projection page ([36b0719](https://github.com/ruchernchong/simplycpf/commit/36b0719145aa621f10363cad2de4c8f3d91dadc2))
* add CPF what-if scenario engine ([0e9025a](https://github.com/ruchernchong/simplycpf/commit/0e9025a8e670e3f1b6093e23491deeb20adb6b91))
* add CPF what-if simulator page ([00d1573](https://github.com/ruchernchong/simplycpf/commit/00d15734f637e76086ec0813b7f8a8e0b2ab35e1))
* add PR graduated rates and SEO content blocks ([763e295](https://github.com/ruchernchong/simplycpf/commit/763e29540dda5530fb61883b782be153f3c3ba59))
* add schema helpers and CPF projection engine ([07473f2](https://github.com/ruchernchong/simplycpf/commit/07473f277d2d2e84ba6d51aed0d1cfd303d8387d))
* add shareable URLs for projection tools ([6d82bce](https://github.com/ruchernchong/simplycpf/commit/6d82bce7611bcdebf1f2b1d1730ef62869ebc22f))
* expand CPF projection and reference APIs ([8df9416](https://github.com/ruchernchong/simplycpf/commit/8df94160d94c1cc55ab3e2b9cf7af1e94d902d22))
* improve navigation theming and accessibility ([7354270](https://github.com/ruchernchong/simplycpf/commit/7354270a391691a0b060b27ab1e0a4017ac73044))

### Bug Fixes

* add CPF LIFE to main navigation tabs ([e7773d2](https://github.com/ruchernchong/simplycpf/commit/e7773d2393d322896e3f19e00b7495705e14f298))
* correct CPF projection engine logic ([cdb947b](https://github.com/ruchernchong/simplycpf/commit/cdb947b30d5f7e1366c7aef8ad5a68fa7a6cfccd))
* correct CPF retirement sums, BHS, and permanent resident rates ([4b323e3](https://github.com/ruchernchong/simplycpf/commit/4b323e3b9cc25098eab590341959057a4e34bb17))
* prevent ReDoS in email regex and fix incomplete string encoding ([1030961](https://github.com/ruchernchong/simplycpf/commit/10309612c52d4c307c9cf07c6909a62e394f0138))
* surface lead magnets in navigation ([269d525](https://github.com/ruchernchong/simplycpf/commit/269d5252a5a2cb3747651759e74a5d9f335cd1d9))

## [1.20.0](https://github.com/ruchernchong/simplycpf/compare/v1.19.0...v1.20.0) (2026-04-17)

### Features

* add health check endpoint for uptime monitoring ([aca8552](https://github.com/ruchernchong/simplycpf/commit/aca8552810eed11b5dcd49cfec6fc1a3ebd491a4))

## [1.19.0](https://github.com/ruchernchong/simplycpf/compare/v1.18.1...v1.19.0) (2026-04-12)

### Features

* integrate PostHog analytics replacing GA ([1178c1f](https://github.com/ruchernchong/simplycpf/commit/1178c1fce8b41944486abb1381709031c70c376f))

## [1.18.1](https://github.com/ruchernchong/simplycpf/compare/v1.18.0...v1.18.1) (2026-04-12)

### Bug Fixes

* update CPF ceiling numbers, remove unused stats ([1e8c87a](https://github.com/ruchernchong/simplycpf/commit/1e8c87a7b9febf7fb4ac0566a10c0211327357ac))

## [1.18.0](https://github.com/ruchernchong/simplycpf/compare/v1.17.0...v1.18.0) (2026-04-12)

### Features

* add Vercel Portless for local dev at simplycpf.localhost ([4d34c5e](https://github.com/ruchernchong/simplycpf/commit/4d34c5e67540bd9f75282f346bc23f3654ce1b9f))

### Bug Fixes

* remove share feature exposing private data in URLs ([e8d73dd](https://github.com/ruchernchong/simplycpf/commit/e8d73ddd311512f83619478775ae02716bb0741d))

## [1.17.0](https://github.com/ruchernchong/simplycpf/compare/v1.16.0...v1.17.0) (2026-04-12)

### Features

* add GA4 setup, event tracking, and coverage exclusions ([5a6dd76](https://github.com/ruchernchong/simplycpf/commit/5a6dd76f6446ed4be0daa35afad1728bd5289a19))
* add share results, URL params, trust badges, CRO tweaks ([6035e29](https://github.com/ruchernchong/simplycpf/commit/6035e29c996fa836fbdc857c601b59667485df01))
* apply loss aversion, anchoring, endowment framing ([8345972](https://github.com/ruchernchong/simplycpf/commit/83459729ab7c915ce912790fd6b36efc51220852))
* enhance metadata, sitemap, robots, schema, and AI routes ([11b6ada](https://github.com/ruchernchong/simplycpf/commit/11b6adabc9d4c624299f85c32341c0f84b0e369c))
* rewrite page headlines, intros, and metadata ([d094e4b](https://github.com/ruchernchong/simplycpf/commit/d094e4bd46af9cc3d9ceccc4fd80a81675f98ccc))

### Bug Fixes

* resolve SonarQube issues (globalThis, replaceAll, spacing) ([6460ba9](https://github.com/ruchernchong/simplycpf/commit/6460ba9dbc01c997bb2d6294c6342291411c2212))

## [1.16.0](https://github.com/ruchernchong/simplycpf/compare/v1.15.3...v1.16.0) (2026-04-11)

### Features

* add formStepAtom and useFormStep hook for progressive reveal ([98e77fc](https://github.com/ruchernchong/simplycpf/commit/98e77fc64100e90d1d51a7e18bd4c60ae0b3e181))
* add income prompt hint when birth date is valid ([ed5c1ff](https://github.com/ruchernchong/simplycpf/commit/ed5c1ff501c20f9268221378c6b75d7fa1f3ddfa))
* add progressive reveal to calculator content ([d133797](https://github.com/ruchernchong/simplycpf/commit/d1337977dd23af85335c5da2db9e6d79f1908772)), closes [#55](https://github.com/ruchernchong/simplycpf/issues/55)
* add StepSection animated wrapper for progressive reveal ([ece362c](https://github.com/ruchernchong/simplycpf/commit/ece362ce978b3fee29764b2bea0d7e2e698cfc50))

## [1.15.3](https://github.com/ruchernchong/simplycpf/compare/v1.15.2...v1.15.3) (2026-04-11)

### Bug Fixes

* activate Jotai Provider in root layout ([53bdb0a](https://github.com/ruchernchong/simplycpf/commit/53bdb0a69525f47db4e9e46eadec8b4b4523fa81))
* make settingsAtom SSR-safe to prevent hydration mismatch ([b7432cf](https://github.com/ruchernchong/simplycpf/commit/b7432cfe1fc93176405382e4762a9fa336582b45)), closes [#61](https://github.com/ruchernchong/simplycpf/issues/61)

## [1.15.2](https://github.com/ruchernchong/simplycpf/compare/v1.15.1...v1.15.2) (2026-01-02)

### Bug Fixes

* disable Twoslash to resolve build error ([3a03d2a](https://github.com/ruchernchong/simplycpf/commit/3a03d2a744bbece6f3752cf79988d8e8fd453dd0))

## [1.15.1](https://github.com/ruchernchong/simplycpf/compare/v1.15.0...v1.15.1) (2026-01-01)

### Bug Fixes

* seo metadata and icon conflicts ([72825fe](https://github.com/ruchernchong/simplycpf/commit/72825fe8a8ad1898c4d333d69e88334922b51268))

## [1.15.0](https://github.com/ruchernchong/simplycpf/compare/v1.14.1...v1.15.0) (2026-01-01)

### Features

* add llms.txt route ([d992a5a](https://github.com/ruchernchong/simplycpf/commit/d992a5ab9aaf79a0ac077e2775195943325a7fbf))

## [1.14.1](https://github.com/ruchernchong/cpf-contribution-calculator/compare/v1.14.0...v1.14.1) (2026-01-01)

### Bug Fixes

* white background and siteName ([6b7b5d4](https://github.com/ruchernchong/cpf-contribution-calculator/commit/6b7b5d4a374d606ddb4beeb3f720093cb7988c85))

## [1.14.0](https://github.com/ruchernchong/cpf-contribution-calculator/compare/v1.13.0...v1.14.0) (2026-01-01)

### Features

* add ceiling comparison card ([7fc395c](https://github.com/ruchernchong/cpf-contribution-calculator/commit/7fc395c12096b56311315b23cd2566049c6bdb94))
* add PDF export functionality ([f8ed71b](https://github.com/ruchernchong/cpf-contribution-calculator/commit/f8ed71b726df154292969966ec55f4212fad5c45))
* animate ceiling comparison card ([4ad1011](https://github.com/ruchernchong/cpf-contribution-calculator/commit/4ad1011e297a34118b60f8cd7721a2e415561f74))

### Bug Fixes

* correct ceiling comparison arrows and colors ([3036632](https://github.com/ruchernchong/cpf-contribution-calculator/commit/3036632095d4cea33670219c7662755bb56d15da))
* hide ceiling card when no results ([1f91f1a](https://github.com/ruchernchong/cpf-contribution-calculator/commit/1f91f1af9b6ef94f80267762da4276906d6b20dc))
* income input focus loss ([6cfae98](https://github.com/ruchernchong/cpf-contribution-calculator/commit/6cfae987bf4ccef6495c3c280ccea4293e897914))
* resolve lint errors and add accessibility ([8e4aab9](https://github.com/ruchernchong/cpf-contribution-calculator/commit/8e4aab92c2daa2b0e889dfed666839415644045a))

### Performance Improvements

* add indefinite API caching ([df928a1](https://github.com/ruchernchong/cpf-contribution-calculator/commit/df928a1fb85cb705e9e8f797a794b02bd9596f71))

## [1.13.0](https://github.com/ruchernchong/cpf-contribution-calculator/compare/v1.12.1...v1.13.0) (2025-12-26)

### Features

* add Fumadocs OpenAPI integration ([1050b65](https://github.com/ruchernchong/cpf-contribution-calculator/commit/1050b657554d7e7b85ff910f1cb6590fd34c188e))

## [1.12.1](https://github.com/ruchernchong/cpf-contribution-calculator/compare/v1.12.0...v1.12.1) (2025-12-26)

### Bug Fixes

* import errors in docs ([ba7b095](https://github.com/ruchernchong/cpf-contribution-calculator/commit/ba7b09516054679272f95f6029e827db9f6d9206))

## [1.12.0](https://github.com/ruchernchong/cpf-contribution-calculator/compare/v1.11.2...v1.12.0) (2025-12-26)

### Features

* add 9 new CPF API endpoints with nuqs ([c0fcd5c](https://github.com/ruchernchong/cpf-contribution-calculator/commit/c0fcd5ca32b1736448bc0ae10f2893e6d7b09d9d))
* add age-groups and calculate endpoints ([dc9558d](https://github.com/ruchernchong/cpf-contribution-calculator/commit/dc9558d558c946cd6c02d1d635ebd7ffdefd6a71))
* add developer portal with docs ([714fd7d](https://github.com/ruchernchong/cpf-contribution-calculator/commit/714fd7d404bf682a509eacfd20c336ec47926d38))

### Bug Fixes

* footer test failures ([986ab0d](https://github.com/ruchernchong/cpf-contribution-calculator/commit/986ab0d27fef06dd0583aee061dd20cecbd73497))
* timeline selection visual feedback ([107df47](https://github.com/ruchernchong/cpf-contribution-calculator/commit/107df47cf1e3e058434fa9dfd02d2cb3b0b49960))

### Reverts

* restore full disclaimer text ([616d264](https://github.com/ruchernchong/cpf-contribution-calculator/commit/616d2647cb62d6c4e17466e0689ff1633b46579e))

## <small>1.11.2 (2025-12-25)</small>

* chore: remove turbo.json ([b7ecf78](https://github.com/ruchernchong/cpf-contribution-calculator/commit/b7ecf78))
* chore: update Biome config and fix lint issues ([7b845eb](https://github.com/ruchernchong/cpf-contribution-calculator/commit/7b845eb))
* chore: update package manager version in package.json ([9a83025](https://github.com/ruchernchong/cpf-contribution-calculator/commit/9a83025))
* chore: update pnpm version and pin action hash ([69b7623](https://github.com/ruchernchong/cpf-contribution-calculator/commit/69b7623))
* chore: update project node version ([52ad2e7](https://github.com/ruchernchong/cpf-contribution-calculator/commit/52ad2e7))
* chore: upgrade to Next.js 16.1 ([3f8d22c](https://github.com/ruchernchong/cpf-contribution-calculator/commit/3f8d22c))
* chore: upgrade to Vitest 4 with auto thresholds ([28ef88a](https://github.com/ruchernchong/cpf-contribution-calculator/commit/28ef88a))
* chore(deps): bump actions/checkout from 5 to 6 ([f17fa20](https://github.com/ruchernchong/cpf-contribution-calculator/commit/f17fa20))
* chore(deps): bump body-parser ([fc9a56b](https://github.com/ruchernchong/cpf-contribution-calculator/commit/fc9a56b))
* chore(deps): bump dependencies to latest ([5831a27](https://github.com/ruchernchong/cpf-contribution-calculator/commit/5831a27))
* chore(deps): bump glob in the npm_and_yarn group across 1 directory ([e02418c](https://github.com/ruchernchong/cpf-contribution-calculator/commit/e02418c))
* chore(deps): bump js-yaml in the npm_and_yarn group across 1 directory ([272477e](https://github.com/ruchernchong/cpf-contribution-calculator/commit/272477e))
* chore(deps): bump the npm_and_yarn group across 1 directory with 2 updates ([ab5e29a](https://github.com/ruchernchong/cpf-contribution-calculator/commit/ab5e29a))
* chore(deps): fix CVE-2025-66478 ([89cd357](https://github.com/ruchernchong/cpf-contribution-calculator/commit/89cd357))
* fix: allow Vercel Analytics in CSP ([81d4239](https://github.com/ruchernchong/cpf-contribution-calculator/commit/81d4239))
* fix: set security headers on response ([9e3a827](https://github.com/ruchernchong/cpf-contribution-calculator/commit/9e3a827))
* fix: suppress Base UI button warning ([26d453b](https://github.com/ruchernchong/cpf-contribution-calculator/commit/26d453b))
* refactor: add React 19.2 & Next.js 16 features ([4e431fc](https://github.com/ruchernchong/cpf-contribution-calculator/commit/4e431fc))
* refactor: migrate to Base UI primitives ([288258d](https://github.com/ruchernchong/cpf-contribution-calculator/commit/288258d))
* Delete .github/dependabot.yml ([dc4fc0f](https://github.com/ruchernchong/cpf-contribution-calculator/commit/dc4fc0f))
* Merge branch 'main' of https://github.com/ruchernchong/cpf-contribution-calculator ([397c7e0](https://github.com/ruchernchong/cpf-contribution-calculator/commit/397c7e0))
* Merge pull request #72 from ruchernchong/dependabot/npm_and_yarn/npm_and_yarn-3c67cbb9cd ([79063c5](https://github.com/ruchernchong/cpf-contribution-calculator/commit/79063c5)), closes [#72](https://github.com/ruchernchong/cpf-contribution-calculator/issues/72)
* Merge pull request #73 from ruchernchong/dependabot/npm_and_yarn/npm_and_yarn-bdc76aff73 ([ae630ac](https://github.com/ruchernchong/cpf-contribution-calculator/commit/ae630ac)), closes [#73](https://github.com/ruchernchong/cpf-contribution-calculator/issues/73)
* Merge pull request #74 from ruchernchong/dependabot/github_actions/actions/checkout-6 ([d61863a](https://github.com/ruchernchong/cpf-contribution-calculator/commit/d61863a)), closes [#74](https://github.com/ruchernchong/cpf-contribution-calculator/issues/74)
* Merge pull request #75 from ruchernchong/dependabot/npm_and_yarn/npm_and_yarn-42c243e405 ([2498812](https://github.com/ruchernchong/cpf-contribution-calculator/commit/2498812)), closes [#75](https://github.com/ruchernchong/cpf-contribution-calculator/issues/75)
* Merge pull request #76 from ruchernchong/dependabot/npm_and_yarn/npm_and_yarn-6cd352a169 ([ea8741d](https://github.com/ruchernchong/cpf-contribution-calculator/commit/ea8741d)), closes [#76](https://github.com/ruchernchong/cpf-contribution-calculator/issues/76)

## <small>1.11.1 (2025-10-31)</small>

* fix: typescript error in distribution pie chart reduce type ([1be8798](https://github.com/ruchernchong/cpf-contribution-calculator/commit/1be8798))
* chore: upgrade Biome to 2.3 ([6195243](https://github.com/ruchernchong/cpf-contribution-calculator/commit/6195243))
* chore(deps): bump actions/checkout from 4 to 5 ([db30ffb](https://github.com/ruchernchong/cpf-contribution-calculator/commit/db30ffb))
* chore(deps): bump actions/setup-node from 4 to 6 ([72a028b](https://github.com/ruchernchong/cpf-contribution-calculator/commit/72a028b))
* chore(deps): bump the npm_and_yarn group across 1 directory with 3 updates ([083b8f3](https://github.com/ruchernchong/cpf-contribution-calculator/commit/083b8f3))
* Change package-ecosystem to 'github-actions' ([0a6dc1a](https://github.com/ruchernchong/cpf-contribution-calculator/commit/0a6dc1a))
* Merge pull request #69 from ruchernchong/dependabot/github_actions/actions/checkout-5 ([ced22b6](https://github.com/ruchernchong/cpf-contribution-calculator/commit/ced22b6)), closes [#69](https://github.com/ruchernchong/cpf-contribution-calculator/issues/69)
* Merge pull request #70 from ruchernchong/dependabot/github_actions/actions/setup-node-6 ([31ab825](https://github.com/ruchernchong/cpf-contribution-calculator/commit/31ab825)), closes [#70](https://github.com/ruchernchong/cpf-contribution-calculator/issues/70)
* Merge pull request #71 from ruchernchong/dependabot/npm_and_yarn/npm_and_yarn-250d5178dd ([66d2640](https://github.com/ruchernchong/cpf-contribution-calculator/commit/66d2640)), closes [#71](https://github.com/ruchernchong/cpf-contribution-calculator/issues/71)
* refactor: distribution pie charts ([70b0d5f](https://github.com/ruchernchong/cpf-contribution-calculator/commit/70b0d5f))

## 1.11.0 (2025-10-17)

* refactor: clean up folder structure ([c79c567](https://github.com/ruchernchong/cpf-contribution-calculator/commit/c79c567))
* refactor: convert tabs to page-based routing ([94b6079](https://github.com/ruchernchong/cpf-contribution-calculator/commit/94b6079))
* refactor: extract structured data to component ([39aa3c8](https://github.com/ruchernchong/cpf-contribution-calculator/commit/39aa3c8))
* refactor: remove dark theme styling ([ffba01a](https://github.com/ruchernchong/cpf-contribution-calculator/commit/ffba01a))
* refactor: restore SEO metadata to page files ([a7b200e](https://github.com/ruchernchong/cpf-contribution-calculator/commit/a7b200e))
* refactor: use shadcn tabs for navigation ([aa41243](https://github.com/ruchernchong/cpf-contribution-calculator/commit/aa41243))
* style: fix banner detail on mobile viewport ([90241c0](https://github.com/ruchernchong/cpf-contribution-calculator/commit/90241c0))
* style: fix gap between navigation tabs and content ([ab905b1](https://github.com/ruchernchong/cpf-contribution-calculator/commit/ab905b1))
* style: fix tabs overflow on mobile viewport ([3768ad4](https://github.com/ruchernchong/cpf-contribution-calculator/commit/3768ad4))
* feat: add investment comparison calculator ([e6fda4c](https://github.com/ruchernchong/cpf-contribution-calculator/commit/e6fda4c))
* feat: replace absolute URLs with VERCEL_URL ([aa9f0e8](https://github.com/ruchernchong/cpf-contribution-calculator/commit/aa9f0e8))
* docs: add documentation maintenance guidelines ([cc0d482](https://github.com/ruchernchong/cpf-contribution-calculator/commit/cc0d482))
* chore: add shadcn MCP server config ([34ebe01](https://github.com/ruchernchong/cpf-contribution-calculator/commit/34ebe01))
* chore: migrate commitlint to json and add rules ([931427c](https://github.com/ruchernchong/cpf-contribution-calculator/commit/931427c))

## 1.10.0 (2025-10-17)

* refactor: streamline home page ([b9f8606](https://github.com/ruchernchong/cpf-contribution-calculator/commit/b9f8606))
* refactor: tidy layout ([94790ee](https://github.com/ruchernchong/cpf-contribution-calculator/commit/94790ee))
* feat: add CPF interest rates with SGS yields ([70966ac](https://github.com/ruchernchong/cpf-contribution-calculator/commit/70966ac))
* feat: add DaisyUI timeline for income ceiling ([0a2070d](https://github.com/ruchernchong/cpf-contribution-calculator/commit/0a2070d))
* feat: add income ceiling banner ([be960ed](https://github.com/ruchernchong/cpf-contribution-calculator/commit/be960ed))

## 1.9.0 (2025-10-16)

* refactor: rename all files to kebab-case ([3097fc0](https://github.com/ruchernchong/cpf-contribution-calculator/commit/3097fc0))
* docs: enhance CLAUDE.md and README.md ([b764deb](https://github.com/ruchernchong/cpf-contribution-calculator/commit/b764deb))
* chore: add AGENTS.md symlink to CLAUDE.md ([6950fc3](https://github.com/ruchernchong/cpf-contribution-calculator/commit/6950fc3))
* chore: update pnpm to 10.18.3 ([024f2a0](https://github.com/ruchernchong/cpf-contribution-calculator/commit/024f2a0))
* chore: upgrade Next.js to v16 beta ([49d1019](https://github.com/ruchernchong/cpf-contribution-calculator/commit/49d1019))
* chore(release): 1.8.1 [skip ci] ([dbba726](https://github.com/ruchernchong/cpf-contribution-calculator/commit/dbba726))
* feat: add CPF distribution rates table by age group ([a2d4e5c](https://github.com/ruchernchong/cpf-contribution-calculator/commit/a2d4e5c))
* ci: update pnpm packageManager version to 10.18.3 ([7c9b3f0](https://github.com/ruchernchong/cpf-contribution-calculator/commit/7c9b3f0))
* fix: address CVE-2025-7783 ([435885f](https://github.com/ruchernchong/cpf-contribution-calculator/commit/435885f))

## <small>1.8.1 (2025-10-16)</small>

* ci: update pnpm packageManager version to 10.18.3 ([7c9b3f0](https://github.com/ruchernchong/cpf-contribution-calculator/commit/7c9b3f0))
* fix: address CVE-2025-7783 ([435885f](https://github.com/ruchernchong/cpf-contribution-calculator/commit/435885f))
* chore: update pnpm to 10.18.3 ([024f2a0](https://github.com/ruchernchong/cpf-contribution-calculator/commit/024f2a0))

## 1.8.0 (2025-10-16)

* feat: add disclaimers to Footer and About page ([e3186c9](https://github.com/ruchernchong/cpf-contribution-calculator/commit/e3186c9))
* feat: add Vercel Analytics ([8cc239c](https://github.com/ruchernchong/cpf-contribution-calculator/commit/8cc239c))
* feat: add year slider for CPF income ceiling comparison ([ba76119](https://github.com/ruchernchong/cpf-contribution-calculator/commit/ba76119))
* feat: set slider default to current year ([8b5eec6](https://github.com/ruchernchong/cpf-contribution-calculator/commit/8b5eec6))
* feat: setup semantic-release ([0f5a536](https://github.com/ruchernchong/cpf-contribution-calculator/commit/0f5a536))
* chore: add lint-staged ([e48204e](https://github.com/ruchernchong/cpf-contribution-calculator/commit/e48204e))
* chore: configure commitlint hooks ([c10ff23](https://github.com/ruchernchong/cpf-contribution-calculator/commit/c10ff23))
* chore: prepare for husky deprecation ([91ebecb](https://github.com/ruchernchong/cpf-contribution-calculator/commit/91ebecb))
* chore: remove deprecated install command in husky ([996cff1](https://github.com/ruchernchong/cpf-contribution-calculator/commit/996cff1))
* chore: remove eslint ([b908f57](https://github.com/ruchernchong/cpf-contribution-calculator/commit/b908f57))
* chore: remove jest config ([372e558](https://github.com/ruchernchong/cpf-contribution-calculator/commit/372e558))
* chore: remove private from package.json ([3c764db](https://github.com/ruchernchong/cpf-contribution-calculator/commit/3c764db))
* chore: setup Turborepo ([1fb7f8b](https://github.com/ruchernchong/cpf-contribution-calculator/commit/1fb7f8b))
* chore: update biome.json config ([ae140b5](https://github.com/ruchernchong/cpf-contribution-calculator/commit/ae140b5))
* chore: upgrade Tailwind CSS and shadcn/ui ([69afe44](https://github.com/ruchernchong/cpf-contribution-calculator/commit/69afe44))
* refactor: Add header and footer components, improve layout structure ([c1ecde1](https://github.com/ruchernchong/cpf-contribution-calculator/commit/c1ecde1))
* refactor: merge FAQs into About page ([786e8aa](https://github.com/ruchernchong/cpf-contribution-calculator/commit/786e8aa))
* refactor: modernize calculator UI components ([e8f3c6b](https://github.com/ruchernchong/cpf-contribution-calculator/commit/e8f3c6b))
* refactor: remove FAQs from landing page ([6909c22](https://github.com/ruchernchong/cpf-contribution-calculator/commit/6909c22))
* refactor: replace About section with Disclaimer in Footer ([d3acf94](https://github.com/ruchernchong/cpf-contribution-calculator/commit/d3acf94))
* refactor: update header text to focus on CPF ceiling changes ([e4802f1](https://github.com/ruchernchong/cpf-contribution-calculator/commit/e4802f1))
* refactor: use src for Next.js project ([bffed08](https://github.com/ruchernchong/cpf-contribution-calculator/commit/bffed08))
* Add 'Coming Soon!' badge next to API nav item ([cf56cbf](https://github.com/ruchernchong/cpf-contribution-calculator/commit/cf56cbf))
* Add analytics ([aa65795](https://github.com/ruchernchong/cpf-contribution-calculator/commit/aa65795))
* Add and update components with shadcn/ui ([84cb279](https://github.com/ruchernchong/cpf-contribution-calculator/commit/84cb279))
* Add animated numbers using Framer Motion ([8d47260](https://github.com/ruchernchong/cpf-contribution-calculator/commit/8d47260))
* Add base url ([0dc0da2](https://github.com/ruchernchong/cpf-contribution-calculator/commit/0dc0da2))
* Add dark mode toggle and optimize UI elements ([a5d89ad](https://github.com/ruchernchong/cpf-contribution-calculator/commit/a5d89ad))
* Add Jotai ([61a0ee0](https://github.com/ruchernchong/cpf-contribution-calculator/commit/61a0ee0))
* Add missing package ([5b971e5](https://github.com/ruchernchong/cpf-contribution-calculator/commit/5b971e5))
* Add OG and Twitter image for preview ([7edf8cf](https://github.com/ruchernchong/cpf-contribution-calculator/commit/7edf8cf))
* Add tests ([ac59f53](https://github.com/ruchernchong/cpf-contribution-calculator/commit/ac59f53))
* Add type instead of any to useLocalStorage hook ([8d7770e](https://github.com/ruchernchong/cpf-contribution-calculator/commit/8d7770e))
* Add vitest ([ff8c89d](https://github.com/ruchernchong/cpf-contribution-calculator/commit/ff8c89d))
* Add Year-over-Year Comparison Table component ([52bdcaa](https://github.com/ruchernchong/cpf-contribution-calculator/commit/52bdcaa))
* Bump braces in the npm_and_yarn group across 1 directory ([0afbdf5](https://github.com/ruchernchong/cpf-contribution-calculator/commit/0afbdf5))
* Bump next from 14.1.0 to 14.1.1 ([2b4309c](https://github.com/ruchernchong/cpf-contribution-calculator/commit/2b4309c))
* Bump the npm_and_yarn group across 1 directory with 3 updates ([84ec724](https://github.com/ruchernchong/cpf-contribution-calculator/commit/84ec724))
* Bump vite in the npm_and_yarn group across 1 directory ([7754a19](https://github.com/ruchernchong/cpf-contribution-calculator/commit/7754a19))
* Bump ws in the npm_and_yarn group across 1 directory ([5771f8c](https://github.com/ruchernchong/cpf-contribution-calculator/commit/5771f8c))
* Clean up ([fb6574d](https://github.com/ruchernchong/cpf-contribution-calculator/commit/fb6574d))
* Clean up for clarity ([58b9106](https://github.com/ruchernchong/cpf-contribution-calculator/commit/58b9106))
* Clean up function ([a44c645](https://github.com/ruchernchong/cpf-contribution-calculator/commit/a44c645))
* Create API route for CPF income ceiling ([0e6e6df](https://github.com/ruchernchong/cpf-contribution-calculator/commit/0e6e6df))
* Deploy on push to main ([0830097](https://github.com/ruchernchong/cpf-contribution-calculator/commit/0830097))
* Disable incremental cache since app is SSR only ([81402c0](https://github.com/ruchernchong/cpf-contribution-calculator/commit/81402c0))
* Enhance currency formatting with decimal places ([42db6d7](https://github.com/ruchernchong/cpf-contribution-calculator/commit/42db6d7))
* Fix a really weird bug with OG images not working ([e5f6ef0](https://github.com/ruchernchong/cpf-contribution-calculator/commit/e5f6ef0))
* Fix build errors due to SSR ([efbf23e](https://github.com/ruchernchong/cpf-contribution-calculator/commit/efbf23e))
* Fix build errors from redux config ([85c2f4c](https://github.com/ruchernchong/cpf-contribution-calculator/commit/85c2f4c))
* Fix content layout ([56ecf4b](https://github.com/ruchernchong/cpf-contribution-calculator/commit/56ecf4b))
* Fix CVE-2024-4067 ([1fada4a](https://github.com/ruchernchong/cpf-contribution-calculator/commit/1fada4a))
* Fix CVE-2025-24964 ([853f53e](https://github.com/ruchernchong/cpf-contribution-calculator/commit/853f53e))
* Fix income ceiling not updated on date change ([2a11f35](https://github.com/ruchernchong/cpf-contribution-calculator/commit/2a11f35))
* Fix input not storing in localStorage correctly ([07bf435](https://github.com/ruchernchong/cpf-contribution-calculator/commit/07bf435))
* Fix inputs not storing on browser correctly ([0242b3f](https://github.com/ruchernchong/cpf-contribution-calculator/commit/0242b3f))
* Fix missing key in FAQ component ([6f24b05](https://github.com/ruchernchong/cpf-contribution-calculator/commit/6f24b05))
* Fix negative additonal wage ([3b41dad](https://github.com/ruchernchong/cpf-contribution-calculator/commit/3b41dad))
* Fix OG image not loading correctly ([c12a2a3](https://github.com/ruchernchong/cpf-contribution-calculator/commit/c12a2a3))
* Fix plugins removed while setting up shadcn/ui ([481e951](https://github.com/ruchernchong/cpf-contribution-calculator/commit/481e951))
* Fix prettier not working properly ([e0ce49b](https://github.com/ruchernchong/cpf-contribution-calculator/commit/e0ce49b))
* Fix styling of form inputs ([61eaf9d](https://github.com/ruchernchong/cpf-contribution-calculator/commit/61eaf9d))
* Fix tests ([8ebff18](https://github.com/ruchernchong/cpf-contribution-calculator/commit/8ebff18))
* Fix unescaped apostrophe in CalculatedResult.tsx ([773fd9b](https://github.com/ruchernchong/cpf-contribution-calculator/commit/773fd9b))
* Fix user authentication and improve UI consistency. ([a456729](https://github.com/ruchernchong/cpf-contribution-calculator/commit/a456729))
* Hide income ceiling in mobile view ([e056aba](https://github.com/ruchernchong/cpf-contribution-calculator/commit/e056aba))
* Merge and update dependencies ([7a9345d](https://github.com/ruchernchong/cpf-contribution-calculator/commit/7a9345d))
* Merge branch 'main' of https://github.com/ruchernchong/cpf-contribution-calculator ([e4f0e7f](https://github.com/ruchernchong/cpf-contribution-calculator/commit/e4f0e7f))
* Merge branch 'main' of https://github.com/ruchernchong/cpf-contribution-calculator ([f6bd4ad](https://github.com/ruchernchong/cpf-contribution-calculator/commit/f6bd4ad))
* Merge pull request #50 from ruchernchong/49-switch-to-light-theme ([291b7c7](https://github.com/ruchernchong/cpf-contribution-calculator/commit/291b7c7)), closes [#50](https://github.com/ruchernchong/cpf-contribution-calculator/issues/50)
* Merge pull request #52 from ruchernchong/51-fix-no-default-data-on-load ([c37f9fc](https://github.com/ruchernchong/cpf-contribution-calculator/commit/c37f9fc)), closes [#52](https://github.com/ruchernchong/cpf-contribution-calculator/issues/52)
* Merge pull request #54 from ruchernchong/53-use-shadcnui ([ddd90f1](https://github.com/ruchernchong/cpf-contribution-calculator/commit/ddd90f1)), closes [#54](https://github.com/ruchernchong/cpf-contribution-calculator/issues/54)
* Merge pull request #57 from ruchernchong/56-refactor-code-base-to-use-redux ([d03beeb](https://github.com/ruchernchong/cpf-contribution-calculator/commit/d03beeb)), closes [#57](https://github.com/ruchernchong/cpf-contribution-calculator/issues/57)
* Merge pull request #60 from ruchernchong/58-move-redux-to-jotai ([f0bd487](https://github.com/ruchernchong/cpf-contribution-calculator/commit/f0bd487)), closes [#60](https://github.com/ruchernchong/cpf-contribution-calculator/issues/60)
* Merge pull request #62 from ruchernchong/dependabot/npm_and_yarn/next-14.1.1 ([ec427a0](https://github.com/ruchernchong/cpf-contribution-calculator/commit/ec427a0)), closes [#62](https://github.com/ruchernchong/cpf-contribution-calculator/issues/62)
* Merge pull request #63 from ruchernchong/dependabot/npm_and_yarn/npm_and_yarn-2f6774edab ([956133b](https://github.com/ruchernchong/cpf-contribution-calculator/commit/956133b)), closes [#63](https://github.com/ruchernchong/cpf-contribution-calculator/issues/63)
* Merge pull request #64 from ruchernchong/dependabot/npm_and_yarn/npm_and_yarn-5134b82be1 ([7daa82a](https://github.com/ruchernchong/cpf-contribution-calculator/commit/7daa82a)), closes [#64](https://github.com/ruchernchong/cpf-contribution-calculator/issues/64)
* Merge pull request #65 from ruchernchong/dependabot/npm_and_yarn/npm_and_yarn-7dee4490f7 ([563f5f8](https://github.com/ruchernchong/cpf-contribution-calculator/commit/563f5f8)), closes [#65](https://github.com/ruchernchong/cpf-contribution-calculator/issues/65)
* Merge pull request #66 from ruchernchong/dependabot/npm_and_yarn/npm_and_yarn-be4b90d81e ([9206bbe](https://github.com/ruchernchong/cpf-contribution-calculator/commit/9206bbe)), closes [#66](https://github.com/ruchernchong/cpf-contribution-calculator/issues/66)
* Migrate Prettier to Biome ([042b542](https://github.com/ruchernchong/cpf-contribution-calculator/commit/042b542))
* Move from bun to pnpm ([c00441a](https://github.com/ruchernchong/cpf-contribution-calculator/commit/c00441a))
* Refactor ([2ff98f2](https://github.com/ruchernchong/cpf-contribution-calculator/commit/2ff98f2))
* Refactor code for improved clarity and efficiency. ([d33627d](https://github.com/ruchernchong/cpf-contribution-calculator/commit/d33627d))
* Refactor code layout and remove user input validation module. ([61ba16e](https://github.com/ruchernchong/cpf-contribution-calculator/commit/61ba16e))
* Refactor CPF ceiling selection to use dates instead of years. ([320248a](https://github.com/ruchernchong/cpf-contribution-calculator/commit/320248a))
* Refactor CPF Income Ceilings to KV pair ([b0895b9](https://github.com/ruchernchong/cpf-contribution-calculator/commit/b0895b9))
* Refactor CPFYearSlider and remove console.log ([e475bd0](https://github.com/ruchernchong/cpf-contribution-calculator/commit/e475bd0))
* Refactor dark theme colours ([691a2ee](https://github.com/ruchernchong/cpf-contribution-calculator/commit/691a2ee))
* Refactor OG and Twitter images ([0721e56](https://github.com/ruchernchong/cpf-contribution-calculator/commit/0721e56))
* Refactor project: remove linting tools and dependencies ([0012dcc](https://github.com/ruchernchong/cpf-contribution-calculator/commit/0012dcc))
* Refactor Redux to Jotai ([1e587fe](https://github.com/ruchernchong/cpf-contribution-calculator/commit/1e587fe))
* Refactor to use CPF_INCOME_CEILING constant for income ceilings lookup. ([5bd3990](https://github.com/ruchernchong/cpf-contribution-calculator/commit/5bd3990))
* Refactor to use Redux ([2bce001](https://github.com/ruchernchong/cpf-contribution-calculator/commit/2bce001))
* Refactor type to interface ([94b3244](https://github.com/ruchernchong/cpf-contribution-calculator/commit/94b3244))
* Refactor user input with improved validation, state management, and type safety ([ecdbaa1](https://github.com/ruchernchong/cpf-contribution-calculator/commit/ecdbaa1))
* Refactor userInputAtom: remove type dependency ([1d1f43b](https://github.com/ruchernchong/cpf-contribution-calculator/commit/1d1f43b))
* Refactor variable names for clarity ([e46074f](https://github.com/ruchernchong/cpf-contribution-calculator/commit/e46074f))
* Remove Calculate button ([c498e9a](https://github.com/ruchernchong/cpf-contribution-calculator/commit/c498e9a))
* Remove descriptive paragraph from hero section ([5f6dfbe](https://github.com/ruchernchong/cpf-contribution-calculator/commit/5f6dfbe))
* Remove generate files ([2b94843](https://github.com/ruchernchong/cpf-contribution-calculator/commit/2b94843))
* Remove localhost from .env.example ([5d0e1fb](https://github.com/ruchernchong/cpf-contribution-calculator/commit/5d0e1fb))
* Remove manifest file ([a6da58a](https://github.com/ruchernchong/cpf-contribution-calculator/commit/a6da58a))
* Remove Redux ([ae3589d](https://github.com/ruchernchong/cpf-contribution-calculator/commit/ae3589d))
* Remove SST and migrate to Vercel ([8ce41c5](https://github.com/ruchernchong/cpf-contribution-calculator/commit/8ce41c5))
* Remove unused link ([a284a6e](https://github.com/ruchernchong/cpf-contribution-calculator/commit/a284a6e))
* Remove YearOverYearTable and related atoms ([ec50ccb](https://github.com/ruchernchong/cpf-contribution-calculator/commit/ec50ccb))
* Setup shadcn/ui ([c6fe566](https://github.com/ruchernchong/cpf-contribution-calculator/commit/c6fe566))
* Switch to light theme ([03124e6](https://github.com/ruchernchong/cpf-contribution-calculator/commit/03124e6))
* Update components: CalculatedResult and UserInput ([f906e1a](https://github.com/ruchernchong/cpf-contribution-calculator/commit/f906e1a))
* Update distribution chart and view ([3b6eff1](https://github.com/ruchernchong/cpf-contribution-calculator/commit/3b6eff1))
* Update distribution view ([f5e2b86](https://github.com/ruchernchong/cpf-contribution-calculator/commit/f5e2b86))
* Update favicon ([bb59d43](https://github.com/ruchernchong/cpf-contribution-calculator/commit/bb59d43))
* Update footer ([aba9fe5](https://github.com/ruchernchong/cpf-contribution-calculator/commit/aba9fe5))
* Update Footer text ([fcca63a](https://github.com/ruchernchong/cpf-contribution-calculator/commit/fcca63a))
* Update icons ([47ed0de](https://github.com/ruchernchong/cpf-contribution-calculator/commit/47ed0de))
* Update metadata ([8d9f801](https://github.com/ruchernchong/cpf-contribution-calculator/commit/8d9f801))
* Update Next.js to 14.1 ([8956cd2](https://github.com/ruchernchong/cpf-contribution-calculator/commit/8956cd2))
* Update OG and Twitter images ([e73bce8](https://github.com/ruchernchong/cpf-contribution-calculator/commit/e73bce8))
* Update page width ([5a177c2](https://github.com/ruchernchong/cpf-contribution-calculator/commit/5a177c2))
* Update project name ([dc3de72](https://github.com/ruchernchong/cpf-contribution-calculator/commit/dc3de72))
* Update Recharts for React 19 compatibility ([6f21d6b](https://github.com/ruchernchong/cpf-contribution-calculator/commit/6f21d6b))
* Update robots and sitemap ([231583b](https://github.com/ruchernchong/cpf-contribution-calculator/commit/231583b))
* Update robots.txt ([68433a2](https://github.com/ruchernchong/cpf-contribution-calculator/commit/68433a2))
* Update SEO ([ef5cf86](https://github.com/ruchernchong/cpf-contribution-calculator/commit/ef5cf86))
* Update Typescript to v5; use verbatimModuleSyntax ([3134f62](https://github.com/ruchernchong/cpf-contribution-calculator/commit/3134f62))
* Update UI ([bb4cc5f](https://github.com/ruchernchong/cpf-contribution-calculator/commit/bb4cc5f))
* Updated project with Next.js v15.1.3 and date format improvements. ([a69e760](https://github.com/ruchernchong/cpf-contribution-calculator/commit/a69e760))
* Refactor: Move CPF constants to separate file. ([b4346b0](https://github.com/ruchernchong/cpf-contribution-calculator/commit/b4346b0))
* fix: handle undefined values in calculation results ([761c889](https://github.com/ruchernchong/cpf-contribution-calculator/commit/761c889))
* fix: remove double card component around slider ([d983e13](https://github.com/ruchernchong/cpf-contribution-calculator/commit/d983e13))
