---
title: "Gyors virtuális gépek az M3-as Maceken és első M5-javítások: így zárja 2026-ot az Asahi Linux"
description: "Az év végi jelentésben hardveresen gyorsított virtuális gépek, jobb tenyérfelismerés, 192 kHz-es hang és a grafikus egységet tehermentesítő driver szerepel."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Vékony laptop Linux Mint asztallal"
coverCredit: "Fotó: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-hírek, linux, apple]
date: 2026-12-28 07:31
image: /articles/asahi-linux-7-4-progress/share-hu.jpg
---

Az Apple saját processzoraira Linuxot fejlesztő Asahi Linux december 27-én tette közzé az év utolsó jelentését. A legfontosabb hír, hogy az M3-as Maceken már hardveres gyorsítással futhatnak a virtuális gépek. Az M5-höz készült első módosításokat is beküldték a Linux fő kernelébe.

A James Calligeros által írt jelentés a Linux 7.4-es kerneléhez kapcsolódik.

## Virtuális gépek az M3-on

A KVM a Linuxnak az a része, amely közel teljes sebességgel futtat virtuális gépeket. Az Apple chipjein külön törődést igényel, mert a megszakításvezérlő és a teljesítményszámlálók nem felelnek meg teljesen az Arm előírásainak. Michael Reeves kerülő megoldásokat küldött be az M3-hoz, ezek az Asahi saját kernelében már benne vannak. A Phoronix szerint az M3-család minden gépére vonatkoznak.

Fejlesztőknek ez kézzelfogható előrelépés. A konténerek, a tesztrendszerek és az androidos emulátorok sokszor virtuális gépre épülnek, és hardveres segítség nélkül túl lassúak a napi munkához.

## Az M5 még az út elején jár

Egy másik közreműködő, Yureka az M5 első hardverleírásait küldte be. Ezekkel a Linux elindul, és képet tud írni a képernyőre. A Phoronix is hozzáteszi, hogy ebből még nem lesz használható laptop vagy asztali gép. Linuxhoz tehát egyelőre ne vegyél M5-ös Macet.

A videódekóder, a hangdriver és az M3-as USB módosításairól még tart a vita a kernel levelezőlistáján.

## Hang és videó

A hangszórók már 96 kHz-ig, a fejhallgatók 192 kHz-ig tudnak lejátszani. A változás egy hibát is a felszínre hozott. Néhány M1-es gépen 96 kHz-nél összeomlott az a program, amely a hangszórókat védi a károsodástól. Az ok a TAS2770 erősítőchip driverének hibája volt. A javítás a Linux 7.4 része, az Asahi kernelében pedig a 7.3.7-es verzió óta megvan.

A videólejátszás is halad. Az Apple dekódere csak kicsomagolja a képet, az átméretezés, a forgatás és a színkonverzió egy külön egység, az MSR dolga. Ehhez egy Sofus nevű közreműködő írt drivert. Már össze is kötötték a videólejátszók által használt VA-API réteggel, így a grafikus egységre kevesebb munka jut.

## Jobb érintőpad

Yicong Hui az érintőpadon dolgozott. A driver mostantól jelzi, ha a tenyered ér a felülethez, ezért gépelés közben kevesebb véletlen mozdulatra számíthatsz. A nem szándékos kattintásokat is kiszűri. Az Apple szimulált kattintását adó rezgőmotor, a Taptic Engine szintén saját drivert kapott. A kattintás erőssége akkor lesz állítható, ha a libinput programkönyvtár is támogatja.

## Mi készült el 2026-ban

A jelentés ezeket emeli ki az évből:

- M3-támogatás és hardveres videódekódolás
- kísérleti DisplayPort és Thunderbolt
- 120 Hz a MacBook Prók kijelzőjén
- fényérzékelő, jobb hangszórók és mikrofonok, hosszabb üzemidő
- kísérletek változó képfrissítéssel és HDR-rel

A projekt tagjai a 40C3 hackerkongresszuson is ott vannak. Lukas Radermacher az Apple SPTM nevű védelmi rétegének virtualizálásáról tart előadást. A teszthardvert az OpenCollective-en és a GitHub Sponsorson érkező adományokból veszik.

December 24-én az [Aurora Siliconról](/hu/articles/aurora-silicon-linux-apple-m6/) írtunk, az egy másik projekt.

## Mit jelent ez neked

Ha már Asahit használsz M1-es vagy M2-es gépen, telepítsd a szokásos frissítéseket, és a hang- meg az érintőpad-javítások megérkeznek, amint a disztribúciód átveszi őket. Ha M3-as Maced van, a virtuális gépek miatt érdemes újra ránézned, de előbb keresd meg a pontos modelledet a projekt támogatási listáján. A külső kijelző és a Thunderbolt még kísérleti, ami számít, ha dokkolóval dolgozol.

Források: [Asahi Linux](https://asahilinux.org/2026/12/progress-report-7-4/), [Phoronix](https://www.phoronix.com/news/Asahi-Linux-EOY2026)
