---
title: "Processzor és szoftver nélkül fut a Tetris egy FPGA-n"
description: "Dilshan Jayakody nyílt projektje közvetlenül logikai áramkörökkel állítja elő a játékot, a HDMI-képet és a zenét egy kis Sipeed fejlesztőpanelen."
cover: "/images/library/lib-reverse-engineering/cover.webp"
coverAlt: "Elektronikus áramköri lap közelről"
coverCredit: "Fotó: Martin Brown / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:A2_MODULE_CIRCUIT_BOARD_-_NARA_-_17426419.jpg"
tags: [it-hírek, maker]
date: 2027-01-01 07:07
image: /articles/fpga-tetris-without-cpu/share-hu.jpg
---

Processzor nélkül működő Tetrist készített Dilshan R Jayakody. A játék logikáját, a képet és a hangot is egy FPGA-chip digitális áramkörei állítják elő. A projektet a Hackaday 2026. december 30-án mutatta be, a teljes forrás pedig elérhető a GitHubon.

A Hackaday úgy foglalja össze, hogy nincs benne processzor, szoftver, programmemória és képkockapuffer sem.

## Mit csinál egy FPGA

Egy szokásos számítógépes játék utasítások listája, amelyeket a processzor egymás után olvas be. Az FPGA másként működik. Apró logikai blokkokkal teli chip, és a fejlesztő dönti el, hogyan kapcsolódjanak össze. Ha betöltötték a tervet, a chip úgy viselkedik, mintha egyetlen feladatra építettek volna áramkört.

Ez a terv Verilog nyelven készült, amely hardver leírására való. Minden része egyszerre dolgozik. Az egyik áramkör azt figyeli, hogy az elem nekiütközik-e valaminek, a másik a pontokat számolja, a harmadik a képet küldi a monitorra.

A Hackaday az eredeti Ponghoz hasonlítja az ötletet, amely szintén programkód nélkül, rögzített logikából állt. A különbség az, hogy az FPGA később új tervet is kaphat, a Pong áramköreit viszont beforrasztották.

## Menet közben születik a kép

A grafikus hardver általában a teljes képet a memóriában tartja, ez a képkockapuffer. 640x480-as felbontásnál ez több mint 300 ezer képpont. Itt nincs ilyen memória, ezért az áramkörnek pont akkor kell tudnia a megfelelő színt, amikor a monitornak szüksége van rá.

A projekt oldalán szereplő műszaki adatok:

- **Panel:** Sipeed Tang Primer 20K, Gowin GW2A chippel
- **Kép:** HDMI, 640x480 képpont, 60 Hz
- **Hang:** hardverben előállított zene és effektek, 3,5 mm-es kimeneten
- **Irányítás:** a panel gombjaival vagy csatlakoztatott joystickkal
- **Licenc:** MIT, tehát mások is használhatják és módosíthatják a kódot

## Teljes a szabályrendszer

A pálya 10 blokk széles és 20 magas. A szint minden tíz eltüntetett sor után emelkedik. Az elején egy elem 48 képkockánként, vagyis 0,8 másodpercenként esik egy sort. A 15. szinten ehhez már három képkocka is elég, ami egy huszad másodperc.

A pontozás ismerős lesz. Egy sor a kezdő szinten 40 pontot ér, négy sor egyszerre 1200-at. Az érték a szinttel együtt nő.

A panel apró fényei jelzik, hogy megy a játék, eltűnt egy sor, vagy vége a játéknak. A zenét és az effekteket a joystickról külön is el lehet némítani.

A leírás szerint a projekt független, és nincs kapcsolatban a játék jogait kezelő The Tetris Companyvel.

## Mit jelent ez neked

Ha az FPGA-kkal ismerkednél, egy ilyen játékból jól lehet tanulni. Elég kicsi ahhoz, hogy megértsd, és a hibák azonnal látszanak a képernyőn. Egyes részeit máshol is felhasználhatod, például a HDMI-kimenetet vagy a hanggenerátort.

Ugyanilyen panel kell hozzá, vagy türelem ahhoz, hogy egy másikhoz igazítsd a tervet. A projekt a Gowin EDA fejlesztőeszközzel készült, ebből az 1.9.12-es vagy újabb változat szükséges. Más gyártók kész blokkjait nem használja, ezért minden része elolvasható a forrásban.

Ennek a megoldásnak gyakorlati haszna is van. A processzor nélküli áramkörök kiszámítható idő alatt reagálnak, ezért használnak FPGA-kat mérőműszerekben, videós eszközökben és ipari vezérlésben.

Forrás: [Hackaday](https://hackaday.com/2026/12/30/fpga-tetris-does-it-all-without-a-cpu/), [fpga-tetris a GitHubon](https://github.com/dilshan/fpga-tetris)
