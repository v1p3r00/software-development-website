---
title: "Mód s path tracingom pre Dark Souls 2 pridáva smerovú AO textúr"
description: "Beta DS2LightingEngine od Ganaboy opravuje aj obraz na kartách AMD a Intel."
cover: "/images/library/lib-gaming-pc/cover.webp"
coverAlt: "Herná zostava PC s monitorom, klávesnicou a reproduktormi"
coverCredit: "Foto: Brian Wong / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Gaming_PC-Setup_-_Astaroth-_The_Completed_System.jpg"
tags: [it-správy, hry, modding, grafika]
date: 2026-05-01 21:15
---

Vyšla nová beta režimu path tracing v módovej úprave osvetlenia DS2LightingEngine pre Dark Souls 2. Zostava z 1. mája 2026 aplikuje smerovú textúrovú ambient occlusion na všetko v hre a opravuje viacero problémov na systémoch s AMD, Intel a Linuxom. DSOGaming o aktualizácii informoval 1. mája 2026.

## Čo mód robí

DS2LightingEngine nahrádza osvetlenie hry Dark Souls 2, ktorá prvýkrát vyšla v roku 2014. Režim path tracing simuluje, ako sa svetlo odráža v scéne, čo výrazne mení vzhľad podzemí, hradov a jaskýň v hre. Mód vzniká pod prezývkou Ganaboy a verzia s path tracingom je stále v beta fáze.

## Smerová textúrová AO

Dark Souls 2 má v mnohých textúrach zapečenú ambient occlusion, teda tieňovanie, ktoré stmavuje záhyby a kúty. V tejto aktualizácii sa táto textúrová AO uplatňuje v kroku spracovania path tracingu, takže teraz spolupracuje so svetlom z path tracingu. Podľa poznámok k vydaniu sa smerová textúrová AO teraz uplatňuje na všetko. Cieľom je dodať povrchom viac hĺbky.

## Opravy pre viac grafických kariet

Aktualizácia opravuje viacero problémov mimo hardvéru Nvidia:

- ružové farby a chyby žiary na kartách AMD pod Linuxom a na GPU Intel
- presýtené farby na kartách AMD
- viacero problémov v BVH, dátovej štruktúre pre ray tracing, v oblastiach Brume Tower a Shulva, pričom do nej pribudli aj statické látky

## Ďalšie zmeny

Zostava pridáva nové LUT na farebné ladenie. Sú 8-bitové, nie 16-bitové, preto ich podľa poznámok používatelia HDR môžu radšej vynechať. Pribudli dve nové predvoľby atmosféry, upravené osvetlenie v Heide's Tower of Flame a Things Betwixt a aktualizovaný zoznam dynamicky svietiacich objektov. Nová časť výkonnostného menu zobrazuje štatistiky BVH. Pri chybách typu assertion sa odporúča prepnúť tiene od slnka na PCSS.

## Kde ho získať

Beta sa šíri cez oficiálny server autora módu na Discorde. Path tracing je náročný a mód je určený hráčom s výkonnými grafickými kartami. Patrí k rastúcemu počtu komunitných projektov, ktoré prinášajú path tracing do starších hier.

Písali o tom aj: [PC Gamer](https://www.pcgamer.com/games/dark-souls/the-creators-of-a-popular-dark-souls-2-lighting-mod-are-experimenting-with-path-tracing-and-oh-boy-it-no-longer-looks-like-an-xbox-360-game/)

Zdroj: [DSOGaming](https://www.dsogaming.com/mods/new-dark-souls-2-path-tracing-mod-update-released-adding-directional-texture-ao-to-everything/), 1. mája 2026
