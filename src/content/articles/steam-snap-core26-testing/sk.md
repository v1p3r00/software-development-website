---
title: "Steam Snap v testovaní prechádza na základ core26"
description: "Nový kanál stavia na Ubuntu 26.04 LTS a novšie ovládače GPU dodáva samostatný snap."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Nálepky a odznaky o Linuxe a slobodnom softvéri na stole"
coverCredit: "Foto: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-správy, linux, hry, distribúcie]
date: 2026-09-20 23:15
---

Canonical otvoril testovací kanál pre svoj Steam snap, ktorý presúva balík na novú základňu core26 postavenú na Ubuntu 26.04 LTS. Testovacia verzia prichádza so samostatným obsahovým snapom gaming-graphics-core26, ktorý dodáva novšie ovládače GPU vrátane aktualizovanej Mesy. Server OMG! Ubuntu o zmene informoval 20. septembra 2026.

## Čo sa mení

Steam snap nepoužíva grafické ovládače a systémové knižnice hostiteľského systému. Prináša vlastné prostredie a ovládače dostáva zo samostatného obsahového snapu. Doteraz to bolo prostredie core24 založené na Ubuntu 24.04 LTS. Nový kanál prechádza na core26 a spája ho so snapom gaming-graphics-core26.

Najviac to pomôže ľuďom, ktorí zostávajú na LTS vydaní. Môžu spúšťať Steam na novších komponentoch vrátane novšej Mesy bez aktualizácie celého systému. OMG! Ubuntu spomína aj možný vyšší výkon, no uvádza, že ho nemeral.

## Ako testovať

Kto to chce vyskúšať, prepne sa jedným príkazom:

`snap refresh steam --channel stable/core26`

Späť na bežnú verziu core24 vedie príkaz `snap refresh steam --stable`. Testeri majú používať Steam ako zvyčajne: inštalovať a hrať hry, meniť nastavenia a hlásiť všetko, čo nefunguje.

## Treba počítať s chybami

Podľa Canonicalu treba balíky brať ako betaverziu a počítať so zvláštnym správaním a chybami. Problémy patria do sledovača chýb projektu steam-snap od Canonicalu na GitHube, nie Valve. Valve snap nepodporuje v žiadnej podobe a jeho oficiálny balík pre Ubuntu je súbor .deb.

Oznámenie a diskusia sú na [GitHube](https://github.com/canonical/steam-snap/discussions/538) a testovací kód je vo vetve core26 toho istého repozitára.

## Čo to znamená

Podľa zhrnutia OMG! Ubuntu je všeobecný názor používateľov taký, že snap beží rovnako dobre ako balík .deb od Valve a niekedy aj lepšie. Prechod na core26 drží snap v kroku s najnovšou LTS základňou. Ak testovanie dopadne dobre, core26 sa pravdepodobne stane predvolenou verziou pre všetkých, ktorí inštalujú Steam zo Snap Store.

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/09/steam-snap-core26-testing), 20. septembra 2026
