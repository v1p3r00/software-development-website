---
title: "Nyílt forrásúvá tette STL-modelleken működő csípőelemző eszközét egy gyermekkórház"
description: "A Rady Children's Health november 30-án tette közzé az ACES szoftvert, hogy más kórházak és kutatók is használhassák."
cover: "/images/library/lib-3dp-farm-2/cover.webp"
coverAlt: "Egymás mellett dolgozó 3D nyomtatók"
coverCredit: "Fotó: syvwlch / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Bot_Farm!_(5820500487).jpg"
tags: [it-hírek, maker, 3D-nyomtatás, nyílt forráskód]
date: 2026-12-06 08:45
---

A San Diegó-i Rady Children's Health nyílt forráskódúvá tette ACES nevű szoftverét (Acetabular Coverage Evaluation Software). Az eszköz a betegek medencéjéről készült 3D modellekből méri a csípőízület anatómiáját. November 30-án jelentették be, írta a 3D Printing Industry december 7-én.

## Mit mér az ACES

Az ACES olyan beteg-felvételekkel dolgozik, amelyeket már 3D modellé alakítottak, konkrétan STL formátumú medencemodellekkel, amelyet a 3D nyomtatás is használ. Ezekből méri a csípőízület alakját és tájolását, a felületet és a térfogatot, valamint az acetabularis fedettséget, vagyis azt, hogy a combcsont feje mennyire ül benne a csípőízületi vápában. A gyenge fedettség a csípőízületi diszplázia jele, ez az egyik állapot, amelynek felmérésére a szoftvert tervezték.

Az eszköz összeveti a mért értékeket bevett referencia-adatkészletekkel, és vizuális jelentéseket készít arról, hol tér el a beteg anatómiája a normától. Excel-táblázatokat, képeket és STL fájlokat exportál. A Rady orvosai és kutatói a csípő alakjának elemzésére és gyermekeket érintő állapotok vizsgálatára használják. Gyermek- és felnőttbetegeknél egyaránt kutatásra és kezeléstervezésre szánják.

## Kik készítették

Az ACES-t a Rady Children's Hospital San Diego Orthopedics and Scoliosis Centere fejlesztette a Helen and Will Webster Foundation 3D Innovations Labbal közösen. A nyilvános kiadáshoz a kódot Pythonban újraírták.

Vidyadhar Upasani gyermekortopéd sebész, a kórház Orthopedics and Scoliosis Centerének vezetője szerint minden beteg anatómiája egyedi, és ezeknek a különbségeknek a megértése kulcsfontosságú a megalapozott kezelési döntésekhez. Justin Ryan, a 3D Innovations Lab igazgatója szerint az eszközök nyílt kiadása lehetőséget ad másoknak, hogy új ötletekkel és fejlesztésekkel járuljanak hozzá.

## Miért számít itt a nyílt forráskód

A kórházak egyre többször használnak 3D modelleket és 3D nyomtatást a műtétek tervezéséhez, de az ilyen modelleket elemző szoftverek gyakran drágák vagy egy gyártóhoz kötöttek. Egy nyílt eszközzel más kórházak és kutatók is ellenőrizhetik a módszert, ugyanazokat a méréseket használhatják, és összevethetik az eredményeket a tanulmányok között. A 3D Printing Industry nem közölt licencet, sem a klinikai validálás részleteit.

A kód a [GitHubon](https://github.com/rchsd/ACES/) érhető el, a laborról a [3D Innovations Lab oldalán](https://www.rchsd.org/programs-services/3d-innovations-lab/) olvasható több.

Forrás: [3D Printing Industry](https://3dprintingindustry.com/news/pediatric-hospital-open-sources-hip-analysis-tool-that-works-on-stl-models-257744/), 2026. december 7.
