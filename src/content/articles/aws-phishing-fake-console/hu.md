---
title: "Hamis AWS-riasztásokkal térítik el a fiókokat az adathalászok"
description: "A Datadog szerint a linkek az AWS-konzol másolt bejelentkező oldalára visznek."
cover: "/images/library/lib-security-hacker-conf-2/cover.webp"
coverAlt: "Munkaasztalok egy hackerkonferencia versenyterében"
coverCredit: "Fotó: ArnoldReinhold / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Contest_area_Def_Con_24.agr.jpg"
tags: [it-hírek, biztonság, adathalászat, felhő]
date: 2026-03-10 15:45
---

Támadók hamis AWS biztonsági riasztásokat küldenek, amelyek az AWS Management Console bejelentkezési oldalának meggyőző másolatára vezetnek, ahol valós időben lopják el a hitelesítő adatokat és valószínűleg az MFA-kódokat is. A kutatást a Datadog Security Labs tette közzé, a Help Net Security 2026. március 10-én számolt be róla. A kampány legalább 2026 február vége óta fut.

## A csali

Az e-mailek „AWS Organization Security Email" üzenetnek adják ki magukat, és a noreply@security[.]aws feladócímet hamisítják. Gyanús fiókaktivitásra figyelmeztetnek, és gyors cselekvésre sürgetik a címzettet, ami klasszikus nyomásgyakorló taktika.

A linkek az AWS konzol bejelentkezési oldalának jó minőségű másolatára vezetnek. Az adathalász oldalak elgépelésre építő, AWS-szolgáltatásokra vagy belső felhőeszközökre hasonlító domaineken futnak. A domaineket röviddel a használatuk előtt regisztrálták, így a hírnévalapú szűrők nehezebben fogják meg őket, és lassabb az eltávolításuk.

## Közbeékelődéses támadás

Az adathalász készlet egy úgynevezett adversary-in-the-middle (AiTM) megoldás. Nem csak a jelszót gyűjti, hanem élő proxyként áll az áldozat és a valódi AWS bejelentkezési szolgáltatás közé. Minden, amit az áldozat beír, a jelszó és a hitelesítő alkalmazás egyszeri kódja is, valós időben továbbítódik az AWS-hez, miközben a támadó a hitelesítési tokenekkel együtt rögzíti. Mivel a bejelentkezés valóban sikerül, az áldozat nem feltétlenül vesz észre semmit.

Ez a technika kijátssza a többfaktoros hitelesítés gyakori formáit, például az alkalmazásból vagy SMS-ben kapott kódokat, mert a támadó azonnal felhasználja a kódot.

## Gyors folytatás

A támadók gyorsan léptek. A Datadog kutatói szerint az egyik megfigyelt esetben a támadó a hitelesítő adatok beküldése után 20 percen belül bejelentkezett a feltört AWS-fiókba. A bejelentkezés a 185.209.196[.]132 címről, a Mullvad VPN szolgáltatás egyik kilépési pontjáról érkezett.

A Datadog nem írta le, mit csinált a támadó a fiókban. Az ilyen hozzáférés lehetséges következményei közé tartozik az érzékeny adatok megtekintése, erőforrások módosítása, új infrastruktúra indítása, valamint új IAM-felhasználók létrehozása a későbbi hozzáféréshez.

## Megosztott készlet

A kutatók két további szervert is találtak ugyanazzal az adathalász adminfelülettel. Ezek újonnan létrehozott, Microsoft 365-öt és Apple iCloudot utánzó domainekhez kapcsolódtak, amelyek még nem voltak élesek. A Datadog szerint a készletet több támadócsoport is használhatja.

## Védekezés

A Datadog és a Help Net Security javaslatai:

- figyelni a szokatlan AWS konzolbejelentkezéseket, például VPN kilépési pontokról vagy új helyekről érkezőket
- erős MFA-t megkövetelni, különösen hardveres biztonsági kulcsokat, amelyeket egy AiTM-proxy nem tud továbbítani, mert a valódi weboldalhoz kötődnek
- megtanítani a munkatársaknak, hogy gyanakodva kezeljék a sürgető felhőbiztonsági riasztásokat, és e-mail linkek helyett közvetlenül nyissák meg a konzolt

## Miért fontos

A felhős adminfiókok egész környezetekhez adnak hozzáférést, nem csak egy postafiókhoz. Ahogy a kódalapú MFA-t megkerülő adathalász készletek egyre könnyebben beszerezhetők, az adathalászatnak ellenálló hitelesítés alapkövetelménnyé válik mindenkinek, aki felhőkonzolokhoz fér hozzá.

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/03/10/aitm-phishing-aws-accounts/), 2026. március 10.
