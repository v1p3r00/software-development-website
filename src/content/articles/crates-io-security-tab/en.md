---
title: "crates.io adds a security tab with RustSec advisories"
description: "Crate pages now list affected versions."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Slim laptop running the Linux Mint desktop"
coverCredit: "Photo: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-news, linux, rust, security]
date: 2026-01-21 15:45
---

crates.io, the official package registry for the Rust programming language, has added a Security tab to crate pages and extended Trusted Publishing to GitLab. The crates.io team described the changes in a development update on the Rust blog on 21 January 2026, and Help Net Security covered them the same day.

## Security advisories on every crate

Each crate page now has a Security tab that lists advisories from the RustSec database together with the affected version ranges. Developers can check for known problems before they add a dependency. The team calls the feature a work in progress. The work was funded by the Open Source Security Foundation (OpenSSF) and implemented by Dirkjan Ochtman.

## Trusted Publishing on GitLab

Trusted Publishing arrived on crates.io in 2025 for GitHub Actions. It lets a CI pipeline publish a crate through OpenID Connect (OIDC) instead of a long-lived API token. It now also works with GitLab CI/CD. The post notes: "Note that this currently only works with GitLab.com. Self-hosted GitLab instances are not supported yet." According to Help Net Security, the refactored code should make later support for platforms such as Codeberg and Forgejo easier.

Crate owners can also switch on a "Trusted Publishing Only" mode. The team wrote: "This reduces the risk of unauthorized publishes from leaked API tokens." Trusted Publishing now blocks the pull_request_target and workflow_run triggers in GitHub Actions.

## More data on crate pages

- Crate pages show source lines of code (SLOC), counted after publication with the tokei crate.
- The index has a new pubtime field that records when each version was published. It could support cooldown periods for new versions in Cargo and lets tools such as Renovate find release dates without extra API requests.
- Download counts now include only Cargo requests, so bots, scrapers and mirrors are filtered out.

## Other changes

The team has started an experimental port of the frontend to Svelte, aiming for a one-to-one copy of current features first. GitHub OAuth tokens are now encrypted at rest, emails support HTML, and the sparse index is served mainly through the Fastly CDN.
Also reported by: https://blog.rust-lang.org/2026/01/21/crates-io-development-update/

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/01/21/rust-crates-io-security-update/), 21 January 2026
