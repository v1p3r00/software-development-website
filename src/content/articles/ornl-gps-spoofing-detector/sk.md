---
title: "ORNL postavil prenosný detektor podvrhnutého GPS"
description: "Odhalí falošné signály v reálnom čase aj v idúcom vozidle."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Sieťové káble zapojené do prepínača"
coverCredit: "Foto: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-správy, bezpečnosť, veda, siete]
date: 2026-04-30 12:45
---

V Oak Ridge National Laboratory (ORNL) vznikol prenosný detektor, ktorý v reálnom čase rozpozná podvrhnutie signálu GPS, a to aj počas jazdy vozidla. Je určený najmä pre nákladnú dopravu a sledovanie zásielok, kde falošné satelitné signály môžu zakryť krádež alebo odklonenie nákladu. ORNL zariadenie oznámilo 29. apríla 2026 a Help Net Security o ňom informoval 30. apríla 2026.

## Problém

Pri podvrhnutí GPS sa vysielajú falošné satelitné signály, aby prijímač vypočítal nesprávnu polohu alebo čas. Na rozdiel od rušenia, ktoré signál jednoducho prehluší a dá sa ľahko odhaliť, podvrhnutie môže zostať nepovšimnuté. Podľa vedenia tímu (Austin Albright) je podvrhnutie desivejšie, pretože všetko sa naďalej zdá, akoby sa pohybovalo podľa očakávania. V nákladnej doprave by to zločincom umožnilo ukradnúť alebo odkloniť náklad vrátane citlivého tovaru, ako sú lieky, rádioaktívne materiály či zbrane, kým sledovací systém ukazuje kamión na plánovanej trase.

Podľa tlačovej správy ORNL je GPS v jadre systémom založeným na dôvere.

## Ako detektor funguje

Detektor funguje samostatne, bez prijímača GPS a bez toho, aby vopred vedel, ktoré satelitné signály by mali byť prítomné. Používa softvérovo definované rádio a novú metódu, ktorá uplatňuje matematiku priamo na prijímané rádiové frekvencie, pričom výpočty v reálnom čase robí zabudovaný grafický procesor.

Podľa ORNL rozpozná podvrhnutie polohy, času aj dát, či už útočník falšuje všetky satelitné signály, alebo len niektoré, a či sa vozidlo pohybuje, alebo nie. Dokáže rozlíšiť falošné a skutočné signály aj vtedy, keď sú rovnako silné, čo podľa ORNL nedokáže žiadny iný známy systém. Podľa tímu potrebuje nákladná doprava riešenie, ktoré funguje bez špeciálnych podmienok a bez závislosti od dôveryhodného referenčného zdroja.

## Testované proti priemyselným systémom

Podľa ORNL detektor prekonal systémy vyvinuté priemyslom na nedávnom testovacom podujatí amerického ministerstva vnútornej bezpečnosti. Tím ho označil za najlepší na svete. Prácu financoval Úrad pre rádiologickú bezpečnosť agentúry National Nuclear Security Administration v rámci programu ORNL pre bezpečnosť vnútroštátnej dopravy.

Na vývoji sa podieľali aj Sarah Powers (spoluvývoj technológie), Jason Bonior (pôvodná myšlienka, predtým v ORNL), Nick Burchfield a Hollis Neel.

## Čo bude ďalej

Tím upravuje návrh, aby bol cenovo dostupnejší. Spolupracuje s organizáciami pre bezpečnosť dopravy a pomáha IEEE pri tvorbe medzinárodného štandardu na certifikáciu zariadení pre GPS, navigáciu a časovanie. ORNL plánuje aj výskum, ktorý zmeria, aká veľká je hrozba podvrhnutia pre nákladnú dopravu, keďže odvetvie dnes nemá na to žiadne ukazovatele v reálnom čase.

Písali o tom aj: [ORNL](https://www.ornl.gov/news/ornls-breakthrough-detector-protects-trucking-shipments-gps-deception), [The Register](https://www.theregister.com/2026/04/29/boffins_new_gps_interference_alarm/)

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/04/30/ornl-transportation-gps-spoofing-detector/), 30. apríla 2026
