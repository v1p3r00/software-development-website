---
title: "Nulladik napi hibák helyett egyszerű adathalász levelekkel terjed a DarkMe"
description: "A távoli hozzáférést adó kártevőt korábban kereskedőket és kriptofelhasználókat támadó csoporthoz kötötték."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Switchbe dugott hálózati kábelek"
coverCredit: "Fotó: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-hírek, biztonság, kártevők]
date: 2026-09-23 16:45
---

A DarkMe távoli hozzáférést biztosító trójai, amelyet korábban pénzügyi kereskedők elleni nulladik napi támadásokkal terjesztettek, most egy jóval egyszerűbb, hagyományos adathalász leveleken alapuló kampányban tért vissza. A Huntress biztonsági cég két ügyfelénél is ugyanazt a kártevőt találta. A Help Net Security 2026. szeptember 23-án számolt be az eredményekről.

## Nulladik napi hibákról hamis képre

A DarkMe-t korábban a Water Hydra vagy DarkCasino néven ismert csoporthoz kötötték, amely 2024-ben Windows nulladik napi hibákat használt devizakereskedők és kriptofelhasználók ellen, ahogy a Trend Micro és a SonicWall leírta. Az új kampány kihagyja a drága exploitokat. Az áldozatok e-mailt kapnak egy linkkel, amely látszólag egy PNG képre mutat, valójában viszont egy image.pif nevű fájlt tölt le.

A Huntress elemzői szerint ez azért működik, mert a modern Windows rendszerek programként futtatják a .pif fájlokat, függetlenül attól, mit sugall a kiterjesztés vagy mit mutat az ikon. A fájl futtatása letöltések, szkriptek, DLL-hívások és kódinjektálás láncát indítja el.

## A megfelelő áldozat keresése

A betöltők mintegy 329 alkalmazást keresnek a fertőzött gépen, köztük üzenetküldőket, kriptotárcákat, kereskedési terminálokat és VPN klienseket. A Huntress ezt fordított sandbox-ellenőrzésnek nevezi. Ha egyik program sincs meg, a kártevő leáll, így elkerüli a biztonsági kutatók tesztgépeit. Megfelelő célponton registry-értékekkel rögzíti magát, felméri a rendszert, és process hollowing technikával tölti be a végső kártevőt.

Ez a DarkMe, egy Visual Basic 6-ban írt távoli hozzáférést biztosító trójai és információlopó. Kriptotárcákat céloz, és képernyőképeket is készíthet. Az indításához használt végső parancssort egy 2024-es kampányban is látták, ami hasznos fogódzót ad a védekezőknek.

## Ki áll mögötte

Andrew Brandt, a Huntress munkatársa szerint a cég nem tudja megerősíteni a kapcsolatot a Water Hydrával. A lefordított DLL-ekben talált spanyol lokalizáció arra utal, hogy a fejlesztő Spanyolországban lehet. A cél pénzügyinek tűnik, és a támadók gyerekeket is céloznak Roblox Robux vagy Steam kulcs ajánlatokkal. Az áldozatok köre a szűk devizakereskedői rétegről az átlagos vállalati felhasználókra tolódott.

Brandt és James Northey szerint amíg ezek a régi adathalász módszerek működnek, a támadóknak nincs okuk drága exploitokat elhasználni.

## Hogyan védekezzünk

A Huntress közzétette a kompromittálási jeleket, valamint az észlelési és eltávolítási útmutatót. A szervezetek tiltsák vagy jelöljék meg a .pif és más futtatható mellékleteket és letöltéseket, és tanítsák meg a munkatársaknak, hogy egy fájl ikonja vagy neve nem mutatja meg, mi is valójában.

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/09/23/darkme-rat-phishing-email-hits-corporate-targets/), 2026. szeptember 23.
