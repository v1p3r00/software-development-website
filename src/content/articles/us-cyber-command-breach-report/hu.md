---
title: "Hírek szerint külföldi hackerek jutottak be az amerikai Kiberparancsnokság két hálózatába"
description: "Az NBC News szerint egy külföldi ellenfél két belső hálózatba jutott be az amerikai Kiberparancsnokságnál. A Pentagon nem erősítette meg, tervezett fejlesztésekről beszél."
cover: "/images/library/lib-security-hacker-conf/cover.webp"
coverAlt: "Csapatok egy capture-the-flag hackerversenyen a DEF CON-on"
coverCredit: "Fotó: Tony Webster / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:DARPA_Cyber_Grand_Challenge_CTF_(Capture_the_Flag)_at_DEF_CON_24.jpg"
tags: [it-hírek, biztonság, pentagon, us-cyber-command]
date: 2026-12-12 07:45
image: /articles/us-cyber-command-breach-report/share-hu.jpg
---

Egy külföldi ellenfél a közelmúltban két belső hálózatba tört be az amerikai Kiberparancsnokságnál (US Cyber Command), amely a Pentagon hálózatait védi és támadó kiberműveleteket is végez. Erről az NBC News számolt be december 10-én, csütörtökön, két, az ügyet ismerő forrásra hivatkozva. A jelentés nem nevezte meg a támadót, és nem közölte, mikor történt a behatolás és mit vittek el. A Kiberparancsnokság nem kívánt nyilatkozni, a Pentagon pedig nem erősítette meg a betörést.

A hír olyan időszakban érkezett, amikor sorra érik incidensek az amerikai védelmi és szövetségi rendszereket: feltörték a légierő Cloud One platformját, december 4-én pedig a védelmi minisztérium több szoftvergyárát is lekapcsolták. A hírt a BleepingComputer és a The Next Web is átvette. A The Next Web jelzi, hogy a beszámolót nem ellenőrizte függetlenül.

## Gyanúsítottak és eszközök

A The Next Web szerint a Nextgov/FCW arról írt, hogy az egyik forrás a kínai kormányhoz kötötte a gyanúsítottakat. Mindkét forrás szerint a támadók az Artex nevű MI-alapú hackereszköz egy változatát használhatták, amelyet más friss szövetségi betörésekkel is kapcsolatba hoztak. Ezek egyikét sem erősítették meg hivatalosan.

## Lekapcsolt szoftvergyárak

December 4-én, pénteken a védelmi minisztérium több szoftvergyárát lekapcsolta. Az NBC ezt egy olyan kiberkampánnyal hozta összefüggésbe, amely a minisztérium szoftverellátási láncát vette célba. Nicolas Chaillan, a légierő korábbi szoftverügyi vezetője szerint a lekapcsoltak között van a Lockheed Martin által üzemeltetett, az amerikai Stratégiai Parancsnokságot kiszolgáló Rogue Blue, valamint a Unified Platform, a Kiberparancsnokság saját kiberfegyvergyára.

Chaillan az ISMG-nek elmondta, hogy egy biztonsági vizsgálat jelszavakat és hozzáférési kulcsokat talált a szoftvergyárak kódjában, és ezt „kezdő hibának” (rookie error) nevezte. Csütörtökön egy nagy kereskedelmi szoftverbeszállító a hírek szerint arra figyelmeztetett, hogy valaki módosíthatta a forráskódját. Ez állítólag a Platform One, a Cloud One és a Big Bang platformot érintette.

Ettől függetlenül a Reuters december 10-én azt írta, hogy a légierő korlátozta a hozzáférést a Platform One-hoz, miután kínai gyártású kódot találtak a programjaiban. Az American Intelligence nevű MI-cég november 27-i blogbejegyzése szerint az Iron Bank tárház 22 konténerképe épített az Alibaba, a Tencent, a Huawei és a Baidu kódjára, és legalább egy az orosz Yandex kódját is használta. A Reuters nem tudta megerősíteni, hogy emiatt zárták le a platformot.

## A Pentagon tagad, a kritikusok vitatják

A Pentagon semmilyen behatolást nem erősített meg. Egy szóvivő több nem minősített hálózat „tervezett, gondosan összehangolt fejlesztéséről” (planned, highly coordinated upgrades) beszélt, és azt mondta, a kritikus küldetéseket ez nem érinti. Chaillan ezt elutasította, és a Reutersnek azt mondta: „Mindenki tudja, hogy nem az volt” (Everybody knows it wasn't).

A Reuters november 27-én arról számolt be, hogy hackerek feltörték a Cloud One-t, a légierő felhőjét, amely a Platform One-t is futtatja, és a Kiberparancsnokságot hívták be a kár felmérésére. Az NBC szerint a Kiberparancsnokság elleni támadás ettől különálló eset, és nem világos, hogy összefüggnek-e.

Az NBC más friss szövetségi betöréseket is felsorolt: a hírek szerint feltörték a CIA és két másik hírszerző ügynökség által használt egyik nem minősített rendszert, az FBI bűnügyi adatbázisát és toborzóportálját, valamint a mezőgazdasági minisztériumot. A külügyminisztérium egy betörés után leállította a nagykövetségi fizetési rendszerét.

## Mit jelent ez a vállalkozásodnak

Ha a beszámoló pontos, a támadók annak az egységnek a hálózataiba jutottak be, amelynek a feladata a Pentagon védelme. Több részlet a szoftverellátási láncra utal: kódban hagyott hitelesítő adatok, egy beszállító forráskódjának esetleges manipulálása és külső komponensek egy közös konténertárban. Ugyanezek a gyengeségek sok magáncégnél is megvannak. Vizsgáld át a tárolóidat bedrótozott titkos kulcsok után, tarts nyilván minden nyílt forrású és külső komponenst a konténereidben, és győződj meg róla, hogy a beszállítóid gyorsan szólnak, ha a kódjukat feltörik. Ha kormányzati ügyfeleknek szállítasz szoftvert vagy szolgáltatást, számíts szigorúbb biztonsági ellenőrzésekre az incidenssorozat után.

Forrás: [The Next Web](https://thenextweb.com/news/cyber-command-hacked-pentagon-software-factories-offline), [BleepingComputer](https://www.bleepingcomputer.com/news/security/hackers-reportedly-breach-us-cyber-command-target-pentagon/)
