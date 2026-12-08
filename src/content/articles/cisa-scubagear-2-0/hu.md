---
title: "Megjelent a CISA ScubaGear 2.0 és ScubaGoggles 1.1 eszköze"
description: "A nyílt forrású programok a Microsoft 365 és a Google Workspace beállításait vetik össze a CISA biztonsági alapkövetelményeivel."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Switchbe dugott hálózati kábelek"
coverCredit: "Fotó: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-hírek, biztonság, nyílt forráskód, közszféra]
date: 2026-10-28 11:45
---

Az amerikai Kiberbiztonsági és Infrastruktúra-biztonsági Ügynökség (CISA) kiadta a ScubaGear 2.0-t és a ScubaGoggles 1.1.0-t. A két ingyenes eszköz azt ellenőrzi, hogy a Microsoft 365 és a Google Workspace bérleményei biztonságosan vannak-e beállítva. A Help Net Security 2026. október 28-án számolt be a kiadásokról. A CISA szerint a ScubaGear 2.0 az eszköz 2022 októberi megjelenése óta a legátfogóbb frissítés.

## Mit csinálnak az eszközök

Mindkét eszköz a CISA SCuBA (Secure Cloud Business Applications) projektjéből származik. A projekt biztonsági alapkonfigurációkat, vagyis ajánlott beállítások listáit írja azokhoz a felhős irodai csomagokhoz, amelyeket az amerikai szövetségi polgári hivatalok használnak. Az eszközök a bérlemény valódi beállításait vetik össze ezekkel, és jelentést készítenek. Nyílt forráskódúak, bárki futtathatja őket, nem csak állami szervek.

## ScubaGear 2.0 a Microsoft 365-höz

A ScubaGear három lépésben dolgozik. Beolvassa a Microsoft 365 bérlemény konfigurációját, összeveti a beállításokat az Open Policy Agent Rego nyelvén írt szabályokkal, és HTML, JSON és CSV formában adja ki az eredményt. Az alapkonfigurációk lefedik az Entra ID-t, a Defender for Office 365-öt, az Exchange Online-t, a OneDrive for Businesst, a Power BI-t, a Power Platformot, a SharePoint Online-t és a Teamst.

A 2.0 fő változása, hogy az eszköz most minden támogatott Microsoft 365 termékkel közvetlen REST API-hívásokon keresztül kommunikál. A CISA szerint ettől gyorsabb és pontosabb a vizsgálat. Az átállás lépésenként történt: az 1.6.0 az Entra ID-t vitte át közvetlen Microsoft Graph-hívásokra, az 1.8.0 a SharePointot és a Power Platformot. A CISA 2024-ben több mint 30 000 ScubaGear-letöltést számolt.

## ScubaGoggles 1.1.0 a Google Workspace-hez

A 2023-ban indult ScubaGoggles a Google Admin SDK-n és más Google API-kon keresztül exportálja a beállításokat, és a Gmail, a Calendar, a Chat, a Classroom, a Drive és Docs, a Meet, valamint a Sites és a Groups for Business alapkonfigurációival veti össze. Az 1.1.0 új alapkonfigurációt hoz az assured controls funkciókhoz, ez a Google adatszuverenitási és hozzáférés-szabályozási készlete, és több ellenőrzést a Gemini AI-asszisztenshez. A CISA szerint a szűkös erőforrású csapatok így egy kifejezetten Google Workspace-környezetre szabott, megbízható szabálykészletet vezethetnek be.

## Miért fontos

A rosszul beállított felhős bérlemények gyakori belépési pontot jelentenek. Az olyan beállítások, mint a régi hitelesítési módok, a külső megosztás vagy a hiányzó naplózás, könnyen elsikkadnak a nagy adminfelületeken. Egy megismételhető vizsgálat érthető jelentéssel segít a kis informatikai csapatoknak megtalálni ezeket a hiányosságokat. Mindkét eszköz elérhető a GitHubon: [ScubaGear](https://github.com/cisagov/ScubaGear) és [ScubaGoggles](https://github.com/cisagov/Scubagoggles).

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/10/28/cisa-scubagear-scubagoggles-update/), 2026. október 28.
