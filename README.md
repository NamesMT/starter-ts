<!-- eslint-disable markdown/no-multiple-h1 -->
<div align="center">

<h1>Starter TS</h1>

<h3>I love TypeScript!</h3>
<img src="./branding.svg" alt="Project's branding image" width="320"/>

</div>

# starter-ts ![TypeScript heart icon](https://img.shields.io/badge/♡-%23007ACC.svg?logo=typescript&logoColor=white)

[![Codecov][codecov-src]][codecov-href]
[![TypeDoc][TypeDoc-src]][TypeDoc-href]

* [starter-ts ](#starter-ts-)
  * [Notes (remove this section when you use the template)](#notes-remove-this-section-when-you-use-the-template)
    * [\* Notable behaviors:](#-notable-behaviors)
  * [Overview](#overview)
  * [Features](#features)
  * [Start a project](#start-a-project)
  * [Releasing](#releasing)
  * [Roadmap](#roadmap)
  * [License](#license)

## Notes (remove this section when you use the template)

### * Notable behaviors:

- [antfu/eslint-config](https://github.com/antfu/eslint-config)
  - Style error silencing is commented out

## Overview

**starter-ts** is my starter/boilerplate for typescript projects.
This template assumes you are using Linux, or the included Dev Container.

## Features

+ 👌 TypeScript
+ 🧐 ESLint + stylistic formatting rules ([antfu](https://github.com/antfu/eslint-config))
+ 💯 Vitest
+ 📦 [tsdown](https://github.com/rolldown/tsdown)
+ 📚 A few more goodies like:
  + [changelogen](https://github.com/unjs/changelogen) release pipeline, driven by GitHub Actions
    with [npm trusted publishing](https://docs.npmjs.com/generating-provenance-statements)
  + [lint-staged](https://github.com/lint-staged/lint-staged) pre-commit hook

## Start a project

Choose **Use this template** on GitHub and clone your new repository. The npm package named `starter-ts` belongs to someone else. Installing it will not give you this template.

1. Set your package name, author, repository URLs and funding links in `package.json`. Update the README badges and license attribution as appropriate.
2. Use Node.js 24 and the pnpm version pinned in `package.json`.
3. Replace `shouldBe200` in `src/index.ts` and its test with your public API.

```sh
pnpm install
pnpm run check
pnpm run check:package
```

The last command builds the library and runs publint against the npm file list. The `prepack` hook also runs this check for `npm pack`, `pnpm pack` and `npm publish`. It catches missing JavaScript and declaration files even when tests importing the source pass.

## Releasing

Run `pnpm install` before checking a version locally. Use a higher SemVer without a leading `v` or build metadata. For example, `1.0.0-rc.10` follows `1.0.0-rc.2`.

Prereleases are marked on GitHub and published to npm under `next`, leaving `latest` unchanged.

If npm publication fails after the GitHub release, check npm for the exact version and any pending approvals. Once you confirm the upload failed, dispatch **Release** on `main` with the same version and **publish-only**. Select **dry-run** as well to check the retry without uploading. Only the release workflow and repository URL may differ from the tag.

Releases are version-first and dispatched by hand: one workflow run does the whole release,
so a `git push` on its own never publishes anything.

1. Go to **Actions → Release → Run workflow** and give it the version to ship, e.g. `0.2.0`.
2. [`.github/workflows/release.yml`](.github/workflows/release.yml) verifies the version,
   runs the tests and package checks, then lets [changelogen](https://github.com/unjs/changelogen) write
   the changelog, bump `package.json`, commit and tag `v<version>`. It pushes that commit and
   tag, creates the GitHub release, and publishes to npm with a short-lived
   [OIDC](https://docs.npmjs.com/generating-provenance-statements) token and `--provenance`.

Tick **dry-run** to create the commit and tag locally and validate the release notes. Missing or empty notes stop the workflow before it pushes anything.

Locally, `pnpm run release:check <version>` validates a version against `package.json`, and
`pnpm run release:preview` prints the changelog the next release would get.

One-time setup: publish the package once by hand (npm only offers a trusted publisher for a
package that already exists), then on npmjs.com enable **Settings → Publishing access → Trusted
Publishing** for your GitHub owner and repository with the workflow filename `release.yml`.

## Roadmap

- [ ] Become the legendary 10000x developer

## License

[![License][license-src]][license-href]

<!-- Badges -->

[codecov-src]: https://img.shields.io/codecov/c/gh/namesmt/starter-ts/main?labelColor=18181B&color=F0DB4F
[codecov-href]: https://codecov.io/gh/namesmt/starter-ts
[license-src]: https://img.shields.io/github/license/namesmt/starter-ts.svg?labelColor=18181B&color=F0DB4F
[license-href]: https://github.com/namesmt/starter-ts/blob/main/LICENSE
[TypeDoc-src]: https://img.shields.io/badge/Check_out-TypeDoc---?labelColor=18181B&color=F0DB4F
[TypeDoc-href]: https://namesmt.github.io/starter-ts/
