---
title: "A brit szabadalmi hivatalhoz fordult a Vino fejlesztője két DisplayLink-szabadalom miatt"
description: "Mike Lothian december 21-én két kérelmet adott be, mert szerinte a szabadalmak ötletei már ismertek voltak. A vélemény általában néhány hónapon belül készül el."
cover: "/images/library/lib-hw-monitor/cover.webp"
coverAlt: "Gamer monitor tesztábrával"
coverCredit: "Fotó: Lucasbosch / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:EIZO_Foris_FG2421_VGA_computer_monitor_displaying_test_pattern.png"
tags: [it-hírek, open-source, linux]
date: 2026-12-23 07:17
image: /articles/displaylink-vino-uk-patent-opinions/share-hu.jpg
---

Két DisplayLink-szabadalomról kért véleményt a brit szellemi tulajdoni hivataltól (IPO) a Vino, a DisplayLink-dokkolókhoz készült nyílt forráskódú Linux-meghajtó fejlesztője. Mike Lothian december 21-én adta be a kérelmeket. A Phoronix szerint a DisplayLinket birtokló Synaptics két hétig nem válaszolt arra a korábbi felhívásra, hogy engedje folytatni a projektet.

## Hogyan jutottak idáig

A Vino 2026-ban jelent meg. AI segítségével és visszafejtéssel készült, a célja pedig az, hogy a modern DisplayLink-hardver zárt szoftver nélkül is működjön Linuxon. A Synaptics tiltakozott, és azt állította, hogy a meghajtó sérti a szabadalmait.

Lothian kivette a vitatott részeket a közzétett kódból, és jelezte, hogy megtámadja a szabadalmakat, ha a Synaptics nem engedi a teljes változatot. [A vita előző szakaszáról](/hu/articles/vino-displaylink-driver-synaptics/) december elején írtunk.

## A két szabadalom

Mindkettő a DisplayLink (UK) Limited tulajdona, és 2010 őszén jelentették be őket.

- **GB2485613, "Display control device":** a tömörített képadat tárolását és minden képfrissítéskor történő kibontását fedi le. Lothian szerint ez már ismert volt, többek között a DisplayLink saját korábbi munkáiból. Az IPO-nak arról kell véleményt mondania, hogy új-e a szabadalom, és van-e benne feltalálói tevékenység.
- **GB2484736, "Image generation":** a Haar-transzformációval, egy egyszerű módszerrel tömörített képcsempék pozícióval ellátott csoportokban való küldéséről szól. Lothian ezt már publikált dolgok kézenfekvő kombinációjának tartja. Itt csak a feltalálói tevékenység a kérdés.

A beadványok régebbi szabadalmakra és szakmai anyagokra hivatkoznak, például egy 1998-as tanulmányra a VNC távoli asztali rendszerről és az AMD Geode GX1 processzor adatkönyvére. Csak azt kérdezik, érvényesek-e a szabadalmak. Azt nem, hogy a Vino sérti-e őket.

## Mire jó egy ilyen vélemény

Lothian ügyvéd nélkül járt el, és kérelmenként 250 fontot fizetett. A vélemény egy elbíráló álláspontja, jogilag nem kötelező, viszont olcsóbb és gyorsabb a pernél. Következménye ettől még lehet. Ha az elbíráló szerint a szabadalom nem új vagy kézenfekvő, az IPO megvonhatja. Előtte a tulajdonos válaszolhat, vagy módosíthatja a szabadalmat.

## Mi következik

Az IPO értesíti a DisplayLinket, amelynek általában körülbelül négy hete van az észrevételekre. Lothian ezután nagyjából két héten belül reagálhat. A projekt weboldala szerint a vélemény jellemzően néhány hónapon belül elkészül.

Lothian a nyilvánosságtól is várja a 2010 októbere előtt megjelent, ide vágó anyagokat. A beadott iratok a személyes adatok nélkül olvashatók a projekt oldalán.

A beadványokról szóló leírás Lothian oldaláról származik. Egyik forrásban sincs nyilatkozat a Synapticstól az új kérelmekről.

## Mit jelent ez neked

Ha DisplayLink-dokkolót használsz Linuxon, egyelőre semmi sem változik. A Vino közzétett változatából továbbra is hiányzik a vitatott kód, a támogatott út a hivatalos DisplayLink-szoftver.

Ha új dokkolót veszel linuxos géphez, nézd meg, hogyan hajtja meg a kijelzőket. Azokhoz, amelyek USB-C DisplayPort Alt Mode-on vagy Thunderbolton viszik át a képet, általában nem kell DisplayLink-meghajtó. Ha nyílt forráskódú szoftvert fejlesztesz, azért érdemes követned az ügyet, mert megmutatja, mennyibe kerül per nélkül megkérdőjelezni egy szabadalmat az Egyesült Királyságban.

Források: [Phoronix](https://www.phoronix.com/news/DisplayLink-Vino-UK-IPO-Opinion), [Vino projekt](https://vino.fireburn.co.uk/filings.html)
