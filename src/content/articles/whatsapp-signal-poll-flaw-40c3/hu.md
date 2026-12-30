---
title: "A WhatsApp és a Signal szavazásai más eredményt mutathatnak ugyanabban a csoportban"
description: "A 40C3 konferencián kutatók megmutatták, hogyan küldhet egy csoporttag mindenkinek más üzenetet és szavazási eredményt. A titkosítást nem törték fel."
cover: "/images/library/lib-security-hacker-conf-2/cover.webp"
coverAlt: "Munkaasztalok egy hackerkonferencia versenyterében"
coverCredit: "Fotó: ArnoldReinhold / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Contest_area_Def_Con_24.agr.jpg"
tags: [it-hírek, security, apps]
date: 2026-12-30 07:36
image: /articles/whatsapp-signal-poll-flaw-40c3/share-hu.jpg
---

Egy WhatsApp- vagy Signal-csoport tagja el tudja érni, hogy a többiek ugyanannak az üzenetnek vagy szavazásnak más-más változatát lássák. Ezt Aljosha Judmayer és Gabriel Gegenhuber kutatók mutatták be 2026. december 27-én Hamburgban, a 40C3 hackerkonferencián. A Notebookcheck szerint az iMessage és a Threema is érintett.

A végpontok közötti titkosítást, amely miatt csak a résztvevők olvashatják a beszélgetést, nem törték fel. Kívülállók továbbra sem látják az üzeneteket. A gond az, hogy a titkosítás önmagában nem garantálja, hogy a csoportban mindenki ugyanazt kapja, és az alkalmazások erre nem figyelmeztetnek egyértelműen.

## Mi látszott a bemutatón

A Notebookcheck által idézett német Heise szerint a közönségből nagyjából 200-an léptek be egy tesztcsoportba, és ugyanannál az üzenetnél eltérő tartalmat láttak. A részletek alkalmazásonként különböznek:

- **WhatsApp:** a szavazás létrehozója egyes tagoknak az ellenkező kérdést mutathatta, és az ő szavazatuk is beleszámított az eredménybe.
- **Signal és Threema:** a létrehozó címzettenként megváltoztathatta a válaszok sorrendjét, így egy szavazat a többieknél más válasz mellett jelent meg.
- **Threema:** a lezáráskor a létrehozó tetszőleges végeredményt is beállíthatott.
- **iMessage:** az összesítőben egy szavazat rossz név alatt jelenhetett meg, a részletes nézet viszont a helyes nevet mutatta.

## Ki tudja ezt megcsinálni

A támadónak a csoportban kell lennie, vagy meg kell szereznie egy tag fiókját. Az alkalmazások szokásos gombjaival nem megy, a kutatók módosított klienseket használtak. A Notebookcheck nem talált arra utaló jelentést, hogy valódi támadásban is bevetették volna.

A kutatás a Bécsi Egyetemen és az SBA Research kutatóközpontban készült. A „Send and Pretend” című tanulmányt a USENIX Security 2026 konferencián mutatták be.

## Mit mondanak az alkalmazások készítői

A kutatók 2026. február elején szóltak a négy szolgáltatónak, a tanulmányt nyáron tették közzé. Judmayer a német ZDF-nek azt mondta, hogy mind a négyen megerősítették az eredményeket, és kisebb szavazási hibákat ki is javítottak. Néhány módszer emiatt már nem biztos, hogy működik, de nem világos, melyik.

Az alapvető gond megmaradt. A közeljövőben egyik szolgáltató sem tervezi újra a csoportos beszélgetéseit. A Heise szerint a WhatsApp és a Signal úgy sorolta be a hibát, hogy nem fogja javítani.

## Mit jelent ez neked

Emiatt nem kell lemondanod a titkosított üzenetküldőkről. A vacsora helyszínéről nyugodtan szavazhattok. Akkor légy óvatosabb, ha a csoport pénzről, egyesületi tisztségről vagy munkahelyi ügyről dönt.

- Erősítsd meg az eredményt telefonon vagy személyesen, és kérdezd meg a tagokat, hogyan szavaztak.
- A képernyőkép nem bizonyít semmit az egész csoportról, csak azt mutatja, mi jelent meg egyetlen telefonon.
- Időnként nézd át a taglistát, és vedd ki, akit senki sem ismer. Egy ismerősöd fiókját is feltörhetik, ezért furcsa üzenetnél inkább hívd fel.
- Céges döntéshez olyan eszközt használj, amely egy helyen rögzíti a szavazatokat, például közös dokumentumot vagy szavazórendszert, és írd be az eredményt a jegyzőkönyvbe.

Forrás: [Notebookcheck](https://www.notebookcheck.net/WhatsApp-and-Signal-polls-can-show-group-members-different-results.1490899.0.html), [USENIX Security 2026](https://www.usenix.org/conference/usenixsecurity26/presentation/gegenhuber)
