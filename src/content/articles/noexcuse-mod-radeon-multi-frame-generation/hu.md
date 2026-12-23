---
title: "Ingyenes mod hoz akár hatszoros képkocka-generálást a Radeon RX 6000, 7000 és 9000 kártyákra"
description: "A NoExcuse nevű mod régebbi Radeonokra is elviszi az AMD gépi tanulásos képkocka-generálását. A közölt eredmények a fejlesztő saját mérései."
cover: "/images/library/lib-hw-gpu-card-2/cover.webp"
coverAlt: "Passzív hűtésű videokártya HDMI kimenettel"
coverCredit: "Fotó: Joydeep / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:ASUS_NVIDIA_GeForce_210_silent_graphics_card_with_HDMI.JPG"
tags: [it-hírek, hardware, gpu, modding]
date: 2026-12-23 07:21
image: /articles/noexcuse-mod-radeon-multi-frame-generation/share-hu.jpg
---

A NoExcuse-FG nevű ingyenes mod többszörös képkocka-generálást ad az AMD Radeon RX 6000, RX 7000 és RX 9000 videokártyákhoz. Egy umutcancill néven publikáló, még tanuló fejlesztő mutatta be a Redditen, a Wccftech december 21-én számolt be róla. Az AMD maga még nem adott ki ilyen funkciót a kártyáihoz.

## Mit tud a mod

A képkocka-generálás számított képeket illeszt a játék által ténylegesen kirajzolt képkockák közé, így simábbnak látszik a mozgás. Az AMD a gépi tanulásra épülő változatot hivatalosan csak az RX 9000 sorozathoz kínálja. A régebbi kártyáknak az FSR 3 marad, amely neurális háló nélkül működik.

A NoExcuse-FG az AMD FSR Frame Generation 4.0.2-es változatát viszi el három kártyagenerációra. Kompatibilis DirectX 12-es játékokban használható, és nem kell hozzá az OptiScaler, amelyre sok hasonló mod épül. Kétféle beállítás van:

- rögzített 2, 3, 4, 5 vagy 6-szoros szorzó
- automatikus mód, amely a monitor képfrissítéséhez igazítja a szorzót

A mod támogatja a HDR-t, a változó képfrissítést és az AMD Anti-Lag 2-t.

## A fejlesztő mérései

A teszt a Crimson Desert című játékban készült, 1440p felbontásban, Radeon RX 7800 XT kártyával, Quality módú FSR 4 felskálázással:

- 2x: 133,2 képkocka másodpercenként
- 4x: 223,5 képkocka másodpercenként
- 5x: 281,5 képkocka másodpercenként
- 6x: 287,4 képkocka másodpercenként

Ezeket az eredményeket független tesztelő még nem ellenőrizte. A számokból az is látszik, mennyibe kerül a magas szorzó. Számításunk szerint a játék 2x mellett másodpercenként körülbelül 67, 6x mellett viszont már csak 48 valódi képkockát rajzol ki. A generált képek simábbá teszik a látványt, de a játék nem reagál gyorsabban az egérre vagy a kontrollerre. Az 5x és a 6x között mindössze hat képkocka a különbség.

## Egy másik mod a felskálázáshoz

Ugyanez a fejlesztő kínálja a NoExcuse-SR-t is, amely az FSR 4.1.2 felskálázást viszi el az RX 6000 és az RX 7000 sorozatra. Az egyik mód a jobb képminőségre, a másik a nagyobb sebességre törekszik. A fejlesztő szerint a gyorsabb mód RX 7800 XT-n 1440p-ben 38,3, 4K-ban 40,9 százalékkal csökkenti a felskálázás idejét.

A Wccftech hangsúlyozza, hogy ez csak magára a felskálázóra vonatkozik, a játékok nem lesznek ennyivel gyorsabbak. A felskálázó modot valódi RX 6000-es kártyán még nem próbálták ki.

## Mire készül az AMD

Vannak jelei annak, hogy az AMD saját megoldáson dolgozik. A PC Guide júliusban a kínai Chiphell fórum egyik képernyőképéről írt, amelyen nyolcszoros beállítás szerepelt az AMD illesztőprogramjával összefüggésben. Az értesülést senki sem erősítette meg, és RX 6000-es vagy RX 7000-es támogatásra semmi sem utalt benne. A PC Guide szerint a hivatalos FSR 4.1 felskálázás 2027 elején érkezik az RX 6000 sorozatra. Az NVIDIA a DLSS 4.5-tel már most legfeljebb hatszoros szorzót kínál.

## Mit jelent ez neked

Ha régebbi Radeonod van, és kísérleteznél, kezdd 2x beállítással egy egyjátékos játékban. Magasabb szorzót csak akkor válassz, ha a játék enélkül is folyamatosan fut. Alacsony alap képkockaszám mellett lassú lesz az irányítás, és látható képhibák jelennek meg.

Csalásvédelmet használó többjátékos játékba ne telepítsd a modokat. A Wccftech is óva int ettől, a módosított játékfájlok miatt pedig kitilthatják a fiókodat. A NoExcuse Launchert csak a fejlesztő GitHub-oldaláról töltsd le. Ezzel később el is távolíthatod a modokat.

Források: [Wccftech](https://wccftech.com/amd-fsr-4-mod-brings-up-to-6x-multi-frame-generation-to-radeon-rx-6000-rx-7000-rx-9000-gpus-no-optiscaler-required/), [PC Guide](https://www.pcguide.com/news/amd-looks-ready-to-upgrade-fsr-with-8x-multi-frame-generation-and-more-to-take-on-nvidias-dlss-4-5/)
