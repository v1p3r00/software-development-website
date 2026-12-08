---
title: "Biztonsági füllel és RustSec-figyelmeztetésekkel bővült a crates.io"
description: "A csomagoldalak mutatják az érintett verziókat."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Vékony laptop Linux Mint asztallal"
coverCredit: "Fotó: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-hírek, linux, Rust, biztonság]
date: 2026-01-21 15:45
---

A crates.io, a Rust programozási nyelv hivatalos csomagtára, biztonsági fület kapott a csomagoldalakon, a Trusted Publishing pedig már GitLabbal is működik. A crates.io csapata 2026. január 21-én a Rust blogon megjelent fejlesztési beszámolóban ismertette a változásokat, a Help Net Security még aznap írt róluk.

## Biztonsági figyelmeztetések minden csomagnál

Minden csomag oldalán új Security fül jelent meg, amely a RustSec adatbázis figyelmeztetéseit sorolja fel az érintett verziótartományokkal együtt. A fejlesztők így még azelőtt megnézhetik az ismert problémákat, hogy függőségként felvesznek egy csomagot. A csapat szerint a funkció még fejlesztés alatt áll. A munkát az Open Source Security Foundation (OpenSSF) finanszírozta, a megvalósítás Dirkjan Ochtman munkája.

## Trusted Publishing GitLabon

A Trusted Publishing 2025-ben jelent meg a crates.io-n a GitHub Actionshöz. Lehetővé teszi, hogy egy CI-folyamat OpenID Connecten (OIDC) keresztül tegyen közzé csomagot, hosszú élettartamú API-token nélkül. Most már a GitLab CI/CD-vel is működik, de a beszámoló szerint egyelőre csak a GitLab.com-mal, saját üzemeltetésű GitLab-példányokkal még nem. A Help Net Security szerint az átírt kód megkönnyíti majd más platformok, például a Codeberg és a Forgejo későbbi támogatását.

A csomagtulajdonosok bekapcsolhatnak egy olyan módot is, amelyben csak Trusted Publishinggel lehet közzétenni. A csapat szerint ez csökkenti a kiszivárgott API-tokenekkel végzett jogosulatlan közzététel kockázatát. A Trusted Publishing ezentúl letiltja a GitHub Actions pull_request_target és workflow_run eseményindítóit.

## Több adat a csomagoldalakon

- A csomagoldalak mutatják a forráskódsorok számát (SLOC), amelyet közzététel után a tokei csomag számol ki.
- Az indexben új pubtime mező rögzíti, mikor jelent meg az egyes verziók. Ez lehetővé teheti a Cargóban a várakozási időt új verzióknál, és a Renovate-hez hasonló eszközök extra API-kérés nélkül láthatják a kiadási dátumokat.
- A letöltésszám mostantól csak a Cargo kéréseit tartalmazza, így a botok, adatgyűjtők és tükörszerverek kimaradnak.

## Egyéb változások

A csapat kísérleti jelleggel elkezdte átírni a felületet Svelte-re, elsőként a mostani funkciók egy az egyben történő átvitelére törekedve. A GitHub OAuth tokeneket mostantól titkosítva tárolják, az e-mailek HTML-formázást kaptak, a ritka (sparse) indexet pedig főként a Fastly CDN szolgálja ki.
Erről írt még: https://blog.rust-lang.org/2026/01/21/crates-io-development-update/

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/01/21/rust-crates-io-security-update/), 2026. január 21.
