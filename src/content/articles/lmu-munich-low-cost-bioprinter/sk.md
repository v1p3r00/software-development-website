---
title: "Mníchovská nemocnica prerobila stolovú 3D tlačiareň na biotlačiareň"
description: "Výskumníci z LMU postavili uzavretý hybrid, ktorý tlačí polymérové skelety a hydrogély s bunkami vo filtrovanej komore s UV-C."
cover: "/images/library/lib-3dp-bioprint/cover.webp"
coverAlt: "Laboratórium biotlače, kde tlačia modely ľudských tkanív"
coverCredit: "Foto: National Center for Advancing Translational Sciences / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:3-D_Bioprinting.jpg"
tags: [it-správy, maker, 3D tlač, medicína]
date: 2026-12-06 02:15
---

Výskumníci z Univerzitnej nemocnice LMU v Mníchove premenili stolovú 3D tlačiareň za 399 eur na uzavretý hybridný systém, ktorý dokáže tlačiť plastové nosiče aj hydrogély s bunkami pre tkanivové inžinierstvo. Diely stáli asi 2 150 eur, kým komerčné biotlačiarne stoja zhruba od 10 000 do viac ako 200 000 dolárov, napísal 3D Printing Industry 7. decembra.

## Z hobby tlačiarne čistá komora

Tím vychádzal zo Sovol SV04, stolovej tlačiarne s dvoma extrudérmi, a postavil to, čo nazýva samostatnou hybridnou platformou aditívnej výroby. Na tlač PCL, biologicky odbúrateľného plastu používaného v implantátoch, namontovali 0,2 mm trysku z nehrdzavejúcej ocele, hladkú PET podložku a nútené chladenie vzduchom a riadiacu jednotku nastavili na 160 stupňov.

Tlačiareň je v hliníkovom kryte s panelmi odolnými voči UV, akrylátovými dvierkami blokujúcimi UV, dvoma ventilátormi HEPA-14 a štyrmi UV-C lampami, ktoré svietia pred každou úlohou a po nej. Raspberry Pi 4B spúšťa upravené rozhranie OctoPrint. Vzduch vnútri zostal pod limitmi čistej triedy ISO 7. Jedna hlava tlačí PCL a druhý vozík nesie vymeniteľné plastové alebo striekačkové moduly, ktoré sa dajú vymeniť asi za 30 sekúnd. Montáž trvala asi 35 človekohodín a prevádzkové náklady bez materiálov sú asi 1,64 eura za hodinu pri biotlači a 0,33 eura pri tlači PCL.

## Ako dobre tlačí

Neupravená tlačiareň nosiče z PCL vôbec nevytlačila a v slepom hodnotení dostala nulu. Upravený systém dosiahol priemer 2,87 z 3. Jeho nosiče mali póry s veľkosťou 296 mikrometrov, blízko 300 mikrometrov pri priemyselných nosičoch od BellaSeno, hoci vlákna boli širšie. Mikro-CT ukázalo, že 96,3 až 98,6 percenta povrchových bodov bolo do 0,1 mm od návrhu.

V testoch s kmeňovými bunkami z tukového tkaniva piatich operovaných pacientov dalo médium z vlastných nosičov 98,58-percentnú životaschopnosť buniek, oproti 93,63 percenta pri priemyselných nosičoch. Bunky vytlačené v hydrogéli GelXA boli po ôsmich dňoch z 98,43 percenta životaschopné. Tlačiteľnosť hydrogélu zodpovedala komerčnej biotlačiarni CELLINK BioX.

## Zatiaľ nie pre pacientov

Autori zdôrazňujú, že systém sa riadi vybranými princípmi noriem pre zdravotnícke pomôcky, no netvrdí, že im vyhovuje. Pred klinickým použitím ešte potrebuje mapovanie dávky UV-C, mikrobiologické testy a testy endotoxínov, overenú sterilizáciu, hodnotenie obalu a biologickej bezpečnosti a dlhodobé štúdie a štúdie na zvieratách. Jeden zo spoluautorov, Paul Severin Wiggenhauser, spoluzakladal BellaSeno, no už s firmou nespolupracuje, a podľa štúdie firma neposkytla žiadnu podporu.

Štúdia "Development and validation of a self-contained hybrid additive manufacturing platform for point-of-care biofabrication" je dostupná cez [DOI 10.1016/j.rineng.2026.114332](https://doi.org/10.1016/j.rineng.2026.114332).

Zdroj: [3D Printing Industry](https://3dprintingindustry.com/news/low-cost-3d-printer-modified-for-hospital-bioprinting-and-pcl-scaffolds-by-lmu-munich-researchers-257734/), 7. decembra 2026
