---
title: "Várhat a csomagfrissítéssel a GitHub Dependabot"
description: "A késleltetés időt ad a kártékony kiadások kiszűrésére, amilyen a chalk és debug csomagokat érintő 2025-ös npm-támadás volt."
cover: "/images/library/lib-security-hacker-conf-2/cover.webp"
coverAlt: "Munkaasztalok egy hackerkonferencia versenyterében"
coverCredit: "Fotó: ArnoldReinhold / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Contest_area_Def_Con_24.agr.jpg"
tags: [it-hírek, biztonság, fejlesztés, nyílt forráskód]
date: 2026-07-27 07:15
---

A GitHub Dependabot mostantól legalább három napot vár egy csomag kiadása után, mielőtt pull requestet nyit egy verziófrissítéshez. A változásról a Help Net Security 2026. július 27-én írt. A GitHub 2026. július 14-én, a változásnaplójában jelentette be az alapértelmezett várakozási időt, védekezésül az ellátási lánc elleni támadások ellen, amelyekben a támadók népszerű csomagok fertőzött verzióit teszik közzé.

## Mi változott

A Dependabot a GitHub beépített eszköze, amely naprakészen tartja egy projekt függőségeit: pull requestet nyit, amikor új verzió jelenik meg. Eddig egy kiadás után perceken belül megnyithatta a pull requestet. Az új alapbeállítás szerint egy kiadásnak legalább három naposnak kell lennie, mielőtt a Dependabot rutinszerű verziófrissítésként javasolja.

A projektek a dependabot.yml fájl cooldown beállításával módosíthatják az időablakot. Meghosszabbíthatják vagy lerövidíthetik, és eltérő várakozást állíthatnak be a megbízható belső csomagokra és a nyilvános csomagtárolókra.

A biztonsági frissítéseket ez nem érinti. Ha biztonsági figyelmeztetés jelenik meg, a Dependabot továbbra is azonnal megnyitja a javítást.

## Miért három nap

Az elképzelés az, hogy a kártékony kiadásokat általában gyorsan észreveszik. 2025 szeptemberében egy támadó adathalászattal megszerezte egy npm-karbantartó hozzáférését, és fertőzött verziókat tett közzé a chalk, a debug és mintegy tucatnyi más, széles körben használt csomagból. Ezek a verziók körülbelül két órán át voltak elérhetők, mielőtt eltávolították őket. A Help Net Security szerint 21 ellátási lánc elleni incidens vizsgálata azt mutatta, hogy a kártékony verziókat általában órákon belül felfedezik. Egy rövid késleltetés így azt jelenti, hogy a legtöbb projekt egyáltalán nem telepíti őket.

A probléma mérete nagy. A GitHub Advisory Database a 2026 májusáig tartó egy évben több mint 6500 npm-kártevőről szóló figyelmeztetést rögzített.

## Korlátok

Maga a GitHub is világossá teszi, hogy a várakozási idő nem teljes védelem. Carlin Cherry, a GitHub termékmenedzsere szerint kevés hatása van az olyan támadások ellen, amelyek hosszabb távra játszanak, például a kiadásokba telepített és alvó állapotban hagyott hátsó kapuk ellen. Egy türelmes támadó, vagy aki hosszú időre átvesz egy projektet, bármilyen késleltetést kivárhat.

A Help Net Security további intézkedéseket sorol fel, amelyek a várakozási idővel együtt ajánlottak:

- Lockfájlok használata, hogy a buildek pontosan az ellenőrzött verziókat telepítsék.
- A csomagok telepítési szkriptjeinek letiltása a CI-ben, mert ez gyakori módja annak, hogy kártékony csomagok kódot futtassanak.
- A build tokenek jogosultságainak korlátozása arra, amire az adott feladatnak szüksége van.
- A függőségfrissítések átnézése az összefésülés előtt, automatikus összefésülés helyett.

## Mit jelent a fejlesztőknek

A legtöbb projekt számára a változás valamivel lassabb rutinfrissítéseket és valamivel nagyobb biztonságot jelent, külön munka nélkül. Azok a csapatok, amelyeknek gyorsan kellenek az új verziók, például a saját belső csomagjaikból, rövidebb várakozást állíthatnak be ezekre a dependabot.yml-ben.

Erről írt még a [GitHub Changelog](https://github.blog/changelog/2026-07-14-dependabot-version-updates-introduce-default-package-cooldown/).

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/07/27/github-dependabot-cooldown/), 2026. július 27.
