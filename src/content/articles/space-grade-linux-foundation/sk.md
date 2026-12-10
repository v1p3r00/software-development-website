---
title: "Linux Foundation zakladá Space Grade Linux Foundation pre spoločný Linux pre vesmírne systémy"
description: "Nová nadácia bude spravovať Space Grade Linux, referenčnú distribúciu na báze Yocto, ktorá vznikla v NASA Goddard. Medzi členmi sú ESA, NEC, SES a Wind River."
cover: "/images/library/lib-space-satellite/cover.webp"
coverAlt: "Malé satelity vypustené na obežnú dráhu z vesmírnej stanice"
coverCredit: "Foto: NASA Johnson Space Center / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:A_trio_of_CubeSats_is_ejected_into_Earth_orbit_from_a_small_satellite_orbital_deployer_(iss072e352045).jpg"
tags: [it-správy, linux, open source, vesmír]
date: 2026-12-10 07:24
---

Linux Foundation v stredu 9. decembra na konferencii Open Source Summit Japan v Tokiu oznámila vznik Space Grade Linux Foundation. Nová organizácia bude riadiť a udržiavať Space Grade Linux, open source referenčnú distribúciu Linuxu pre vesmírne systémy postavenú na projekte Yocto. Medzi zakladajúcimi členmi sú Európska vesmírna agentúra, NEC, SES a Wind River.

Cieľom je, aby programy satelitov a kozmických lodí nemuseli pri každej misii znova budovať základný softvér. Podľa Linux Foundation dnes neexistuje udržiavaný Linux pripravený na let do vesmíru. Programy si základnú platformu operačného systému stavajú misiu po misii, čo znamená zdvojenú prácu a nekoordinované testovanie aj bezpečnostné aktualizácie.

„Space Grade Linux gives every operator the same open and tested foundation,“ uviedol Ramón Roche, výkonný riaditeľ nadácie. Podľa neho tak každý prevádzkovateľ dostane rovnaký otvorený a otestovaný základ.

## Od workshopu v NASA k nadácii

Space Grade Linux nezačína od nuly. Myšlienka vznikla na workshope v Goddardovom centre vesmírnych letov NASA v Greenbelte v štáte Maryland a v roku 2024 sa z nej stala záujmová skupina v rámci projektu ELISA. ELISA (Enabling Linux In Safety Applications) je projekt Linux Foundation, ktorý sa venuje využitiu Linuxu v bezpečnostne kritických systémoch.

Podľa Linux Foundation sa na projekte už podieľa viac ako 30 organizácií vrátane Boeingu, Microchipu, Sony a Wind River. Nová nadácia k tejto komunite pridáva formálne riadenie a členstvo. Predsedom technického riadiaceho výboru bude Michael Monaghan z NASA Goddard. Zdrojový kód a technická mapa vývoja sú na GitHube a projekt má vlastnú stránku spacelinux.org.

Zakladajúci členovia:

- Barcelona Supercomputing Center
- EnduroSat
- Európska vesmírna agentúra (ESA)
- NEC Corporation
- Open Robotics
- SES
- Space Cubics
- Voyager
- WindRiverX, americká dcérska spoločnosť v úplnom vlastníctve Wind River

## Čo od nej členovia čakajú

Vyhlásenia členov ukazujú, čo chcú zdieľať. Podľa technologického riaditeľa EnduroSatu Victora Dancheva je cieľom jeden otvorený a otestovaný základ, na ktorom môže stavať každá misia a ktorý sa dá udržať bezpečný aj na obežnej dráhe.

Dietmar Pilz, riaditeľ ESA pre technológie, inžinierstvo a kvalitu a šéf centra ESTEC, poukázal na náročnosť: „Qualifying Linux for use in space is an enormous challenge“, teda kvalifikovať Linux na použitie vo vesmíre je obrovská výzva. Podľa spoluzakladateľa a CEO firmy Space Cubics Yasushiho Shojiho neutrálne riadenie pomáha budovať spoločné nástroje, napríklad na vkladanie chýb. Takéto nástroje simulujú chyby, ktoré môže v elektronike na obežnej dráhe spôsobiť žiarenie.

Pre Barcelona Supercomputing Center ide čiastočne o podporu hardvéru. Dr. Leonidas Kosmidis, vedúci skupiny HADES, upozornil, že výrobcovia poskytujú ovládače GPGPU iba pre Linux, a preto je príspevok do Space Grade Linuxu pre ich výskumný plán strategický. Podľa technologického riaditeľa firmy Voyager Paula Tilghmana je cieľom jeden otvorený, neutrálny základ, ktorý urýchli a zmodernizuje výpočtovú techniku vo vesmíre.

## Čo to znamená

Podľa Linux Foundation si doteraz každý vesmírny program musel kvalifikovať a udržiavať vlastnú platformu. Spoločný základ na báze Yocto s dlhodobou údržbou nadväzuje na model, ktorý Linux Foundation použila aj v iných odvetviach, napríklad v automobilovom priemysle s Automotive Grade Linux, kde konkurenti spolupracujú na častiach, ktorými sa navzájom neodlišujú.

Pre vesmírny sektor bude praktickou skúškou, či nadácia dokáže vydať verziu, ktorej agentúry a prevádzkovatelia budú dôverovať natoľko, aby s ňou leteli, a či ju bude opravovať aj počas misií trvajúcich mnoho rokov. Tlačová správa zatiaľ obsahuje málo technických detailov okrem plánu jedného otestovaného základu, podpory ovládačov a spoločných nástrojov na vkladanie chýb. Tieto podrobnosti sa pravdepodobne objavia najskôr v mape vývoja na GitHube.

Pre open source vývojárov je projekt ďalším signálom, že vstavaný Linux zostavený pomocou Yocto sa stáva spoločným základom v regulovaných a bezpečnostne kritických oblastiach.

Zdroj: [The Linux Foundation](https://www.linuxfoundation.org/press/linux-foundation-launches-space-grade-linux-foundation-to-advance-open-source-software-for-space-systems), [The Linux Foundation na X](https://x.com/linuxfoundation/status/2130452641058537779)
