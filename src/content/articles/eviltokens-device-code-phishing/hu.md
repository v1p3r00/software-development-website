---
title: "Az EvilTokens csomag áll a Microsoft 365 elleni eszközkódos adathalászat mögött"
description: "Az eszközkészletet szolgáltatásként árulják Telegramon."
cover: "/images/library/lib-reverse-engineering/cover.webp"
coverAlt: "Elektronikus áramköri lap közelről"
coverCredit: "Fotó: Martin Brown / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:A2_MODULE_CIRCUIT_BOARD_-_NARA_-_17426419.jpg"
tags: [it-hírek, biztonság, adathalászat]
date: 2026-03-31 20:45
---

Egy új, EvilTokens nevű adathalász készlet áll a Microsoft 365 felhasználói elleni eszközkódos adathalászat erős növekedése mögött a Sekoia és a Mnemonic kutatói szerint. A Help Net Security 2026. március 31-én számolt be az eredményekről. A készletet szolgáltatásként árulják Telegramon, és az adathalász lépés mellé eszközöket ad a feltört postafiókok átvételéhez és átkutatásához.

## Hogyan működik az eszközkódos adathalászat

A Microsoft eszközengedélyezési folyamata billentyűzet nélküli eszközökhöz készült. A Microsoft leírása szerint így lehet bejelentkezni korlátozott beviteli lehetőségű eszközökre, például okostévére, IoT-eszközre vagy nyomtatóra. Az eszköz egy rövid kódot mutat, a felhasználó pedig telefonról vagy számítógépről beírja azt a Microsoft valódi bejelentkezési oldalán.

A támadók ezzel élnek vissza. Ők maguk indítanak egy valódi eszközengedélyezési kérést, és ráveszik a célpontot, hogy beírja a kódot. Mivel az áldozat a Microsoft saját oldalán, saját jelszavával és többfaktoros hitelesítéssel lép be, semmi sem tűnik gyanúsnak. A támadó ezután megszerzi a hozzáférési és frissítési tokeneket, amelyekkel bejut a fiókba.

## Mit kínál az EvilTokens

A készlet csalioldalakat ad csalikkal és utasításokkal, amelyeket a vásárló vagy az EvilTokens üzemeltetője tárol. Automatizálja a Microsoft API-hívásait, megbízhatónak látszó feladóktól küld e-maileket, és nagy nyelvi modellekkel írja az adathalász leveleket. A sablonok karantén-értesítéseket, naptármeghívókat, SharePoint-hozzáférési kérelmeket, jelszólejárati figyelmeztetéseket, DocuSign- és Adobe Acrobat Sign-kérelmeket, OneDrive-megosztásokat és eFax-értesítéseket utánoznak.

Sikeres támadás után az „AI Analysis” és a „Keyword Scanner” funkció segít átválogatni az ellopott postafiókot, láthatóan a pénzügyekkel kapcsolatos üzenetekre összpontosítva. A Sekoia szerint a támadó a megszerzett frissítési tokennel újabb eszközt regisztrálhat az Entra ID-ben, és elsődleges frissítési tokent (PRT) szerezhet. Ennek birtokában a Sekoia szerint a támadó észrevétlenül hitelesítheti magát az áldozat nevében. A Sekoia szerint az EvilTokens az egyetlen ismert készlet, amely az eszközkódos adathalászatot fiókátvételi és a betörés utáni eszközökkel kombinálja. A Mnemonic szerint a szolgáltatást nemcsak a kezdeti hozzáférésre, hanem a betörés utáni gyorsabb átválogatásra is építették.

## Kiket céloznak

Az eddig dokumentált kampányok főleg a pénzügy, a HR, valamint a szállítás és logisztika munkatársait érték.

## Hogyan lehet védekezni

A kutatók ajánlásai:

- a munkatársak tanítása, hogy ne bízzanak a váratlan bejelentkezési vagy kódkérésekben, és annak elmagyarázása, mi az eszközengedélyezési kérés
- a feltételes hozzáférés (Conditional Access) használata az eszközkódos bejelentkezés tiltására, vagy jóváhagyott felhasználókra, eszközökre és helyekre korlátozására
- az ismert kampányokhoz kötött infrastruktúrából érkező szokatlan bejelentkezések figyelése
- a frissítési tokenek visszavonása, ahol felmerül a fiók feltörésének gyanúja

## Miért fontos

Az eszközkódos adathalászat kikerüli a szokásos tanácsot, hogy ellenőrizzük a webcímet, mert a bejelentkezési oldal valódi. Egy kész készlet csökkenti az ilyen támadásokhoz szükséges tudást, a beépített postafiók-elemzés pedig a betörés után felgyorsítja az üzleti e-mail-csalást.
Erről írt még: [Sekoia](https://blog.sekoia.io/new-widespread-eviltokens-kit-device-code-phishing-as-a-service-part-1/)

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/03/31/eviltokens-phishing-microsoft-365/), 2026. március 31.
