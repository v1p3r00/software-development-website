---
title: "crates.io pridáva bezpečnostnú záložku s upozorneniami RustSec"
description: "Stránky balíkov zobrazujú zasiahnuté verzie."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Tenký notebook s pracovnou plochou Linux Mint"
coverCredit: "Foto: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-správy, linux, Rust, bezpečnosť]
date: 2026-01-21 15:45
---

crates.io, oficiálny register balíkov pre programovací jazyk Rust, pridal na stránky balíkov kartu Security a rozšíril Trusted Publishing na GitLab. Tím crates.io zmeny opísal 21. januára 2026 v aktualizácii vývoja na blogu Rustu a Help Net Security o nich písal v ten istý deň.

## Bezpečnostné upozornenia pri každom balíku

Každá stránka balíka má novú kartu Security s upozorneniami z databázy RustSec a rozsahmi dotknutých verzií. Vývojári tak môžu skontrolovať známe problémy ešte pred pridaním závislosti. Tím funkciu označuje za rozpracovanú. Prácu financovala nadácia Open Source Security Foundation (OpenSSF) a implementácia pochádza z dielne Dirkjan Ochtman.

## Trusted Publishing na GitLabe

Trusted Publishing prišlo na crates.io v roku 2025 pre GitHub Actions. Umožňuje CI procesu publikovať balík cez OpenID Connect (OIDC) namiesto dlhodobého API tokenu. Teraz funguje aj s GitLab CI/CD, podľa blogu zatiaľ len s GitLab.com, nie s vlastnými inštaláciami GitLabu. Podľa Help Net Security by prepracovaný kód mal uľahčiť neskoršiu podporu platforiem ako Codeberg a Forgejo.

Vlastníci balíkov môžu zapnúť aj režim, v ktorom je publikovanie možné len cez Trusted Publishing. Podľa tímu to znižuje riziko neoprávneného publikovania pomocou uniknutých API tokenov. Trusted Publishing teraz blokuje spúšťače pull_request_target a workflow_run v GitHub Actions.

## Viac údajov na stránkach balíkov

- Stránky balíkov zobrazujú počet riadkov zdrojového kódu (SLOC), ktorý po publikovaní spočíta balík tokei.
- Index má nové pole pubtime s časom publikovania každej verzie. Mohlo by umožniť čakacie lehoty na nové verzie v Cargo a nástroje ako Renovate tak získajú dátumy vydania bez ďalších API požiadaviek.
- Počty stiahnutí teraz zahŕňajú len požiadavky z Cargo, takže boty, scrapery a zrkadlá sú odfiltrované.

## Ďalšie zmeny

Tím začal experimentálne prepisovať frontend do Svelte, najprv s cieľom preniesť súčasné funkcie jedna k jednej. Tokeny GitHub OAuth sú teraz uložené šifrovane, e-maily podporujú HTML a riedky (sparse) index sa poskytuje hlavne cez CDN Fastly.
Písali o tom aj: https://blog.rust-lang.org/2026/01/21/crates-io-development-update/

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/01/21/rust-crates-io-security-update/), 21. januára 2026
