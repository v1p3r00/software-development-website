---
title: "Hamis kriptokonferencia-meghívóval támadtak biztonsági kutatókat"
description: "Egy kriptós hírportál munkatársának kiadott csaló Google Docs-dokumentumokkal terjesztett kártevőt."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Switchbe dugott hálózati kábelek"
coverCredit: "Fotó: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-hírek, biztonság, kártevők]
date: 2026-08-20 23:15
---

Valaki egy nem létező kriptokonferenciára szóló meghívókkal célozta meg a kiberbiztonsági szakembereket. A kampány 2026 augusztusában, a Las Vegas-i Black Hat és Def Con konferenciák körül zajlott, csaliként pedig egy valódi Google-dokumentumot használt. A Huntress biztonsági cég blogbejegyzésben írta le, a TechCrunch augusztus 20-án számolt be róla.

## Hogyan működött a megkeresés

A támadó egy ismert kriptohírportál munkatársának adta ki magát, és azt állította, hogy az oldal konferenciát szervez. A kapcsolatfelvétel az X-en kezdődött, nyilvános válaszokkal, majd közvetlen üzenetekkel. Az érdeklődő célpontok egy valódi Google-dokumentum linkjét kapták, amely a rendezvény tervezési anyagának látszott.

A trükk a dokumentumban volt. Egy Google Apps Script oldalsávot adott hozzá, amitől a dokumentum titkosítottnak tűnt, a célpontot pedig arra kérték, hogy írjon be egy visszafejtő kulcsot az olvasáshoz. A kulcs beírása indította el a kártevőhöz vezető láncot. Mivel a fájl a Google saját szerverein volt, átment azokon a szokásos ellenőrzéseken, amelyeken egy ismeretlen weboldalra mutató link fennakadhat.

## Más kártevő Macre és Windowsra

A Huntress szerint a kártevő a célpont operációs rendszerétől függött. A Mac-felhasználókat egy macOS-es adatlopó felé terelték, amely jelszavakat, böngészőadatokat és kriptotárcákat gyűjt. A Windows-felhasználók egy átalakított távoli asztali megtekintő eszközt kaptak, amellyel a támadó hozzáfér a géphez. A készlet része volt a Ledger nevű népszerű hardvertárca hamis telepítője is.

A Huntress egyik kutatója belement a játékba, hogy kiderítse, mit akar a támadó, így derült fény a teljes láncra.

## Ki áll mögötte

Senkit sem neveztek meg. A biztonsági kutatók vonzó célpontok, mert a gépeiken gyakran van exploitkód, sebezhetőségi részlet és hozzáférés ügyfélhálózatokhoz. Korábban észak-koreai állami hackerek és más kormányzati csoportok is indítottak hasonló akciókat kutatók ellen, de sem a TechCrunch, sem a Huntress nem kötötte ezt a kampányt egyikükhöz sem. Az X-fiók tulajdonosa nem válaszolt a TechCrunch üzenetére, a Google pedig nem reagált azonnal.

## Tanulságok mindenkinek

A kampány több gyakori figyelmeztető jelet egyesít: váratlan meghívás, megbízható platform mint terjesztési csatorna, és kérés egy kód beírására vagy valaminek a futtatására a tartalom feloldásához. A valódi megosztott dokumentumokhoz nem kell külön visszafejtő kulcs. Aki ilyen kérést kap, főleg nagy szakmai rendezvények idején, amikor sok a meghívás, előbb egy másik csatornán ellenőrizze a feladót, mielőtt tovább kattint.

Erről írt még a [Huntress](https://www.huntress.com/blog/google-doc-sidebar-malware-mac-windows).

Forrás: [TechCrunch](https://techcrunch.com/2026/08/20/someone-targeted-security-researchers-using-a-fake-crypto-conference-as-a-lure/), 2026. augusztus 20.
