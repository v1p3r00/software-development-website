---
title: "HandsOffBench: a csúcs AI-ágensek egyetlen teljes hétköznapi projektet sem fejeztek be"
description: "Az új teszten a legjobb ágensek a részfeladatok legfeljebb 38,5 százalékát teljesítették."
cover: "/images/library/lib-code-screen/cover.webp"
coverAlt: "Programkód egy számítógép-monitoron"
coverCredit: "Fotó: Markus Spiske markusspiske / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg"
tags: [ai-hírek, fejlesztői-eszközök]
date: 2026-12-22 20:00
---

Egy új mérőteszt, a HandsOffBench azt mutatja, hogy a mai legjobb MI-ügynökök még mindig nem tudnak önállóan, elejétől a végéig befejezni hétköznapi projekteket. A „HandsOffBench: Can Agents Autonomously Complete Everyday Projects from Start to Finish?” című tanulmány 2026. december 1-jén jelent meg az arXiven. Egy 16 fős kutatócsoport írta Yuxin Chen vezetésével, az utolsó szerző Tat-Seng Chua.

A teszt 32 hétköznapi projektet tartalmaz, amelyeket különböző hátterű emberektől gyűjtöttek. Minden projektből futtatható feladat lett egy szimulált világban, amelyben 70 webalkalmazás, 194 saját állapotot tároló szolgáltatás és kódfuttató környezet van. A részfeladatok egymásra épülnek. A későbbi lépések a korábbi döntésekre, kiszámolt értékekre és a közben létrehozott fájlokra támaszkodnak, és egy projekt akár több ezer lépésből is állhat. Az eredményeket állapotellenőrzők és pontozási szempontokat követő ellenőrzők értékelik, projektenként átlagosan 195 szempont szerint.

A szerzők több család élvonalbeli modelljeit tesztelték, egyszerű beállítással és elterjedt ügynöki keretrendszerekkel is. A legjobb modell az egyszerű beállítással a részfeladatok 31,5 százalékát, keretrendszerrel 38,5 százalékát végezte el teljesen. Egyik beállítás sem fejezett be egy teljes projektet. A részfeladatokat a teljes projekten belül jóval ritkábban oldották meg, mint külön tesztelve, ami arra utal, hogy a hosszú feladatokban a hibák összeadódnak.

Forrás: [arXiv](https://arxiv.org/abs/2612.01122), 2026. december 1.
