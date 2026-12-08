---
title: "Ubuntu Core 26 zmenšuje aktualizácie na diaľku až o 90 percent"
description: "Delta snapy znižujú aktualizáciu základu zo 16 MB na 1,5 MB a na Arm64 funguje Livepatch."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Stolný počítač so systémom Ubuntu Linux"
coverCredit: "Foto: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-správy, linux, distribúcie, DevOps]
date: 2026-05-20 23:15
---

Canonical vydal Ubuntu Core 26, novú verziu s dlhodobou podporou svojho nemenného operačného systému založeného na snapoch pre vstavané zariadenia. OMG! Ubuntu o vydaní informoval 20. mája 2026. Hlavnou zmenou sú oveľa menšie bezdrôtové (OTA) aktualizácie, pri väčšine snapov až o 90 percent menšie sťahovanie.

## Čo je Ubuntu Core

Ubuntu Core je minimálna verzia Ubuntu postavená výhradne zo snapov, samostatného formátu balíkov od Canonicalu. Systém je nemenný: základné súbory sa počas bežnej prevádzky nedajú meniť a aktualizácie sa aplikujú ako celé overiteľné balíky, ktoré možno pri chybe vrátiť späť. Je určený pre zariadenia IoT, roboty, priemyselné brány a edge computing, kde stroje často bežia roky bez dozoru. Desktopová varianta sa vyvíja, ale zatiaľ nie je hotová.

## Menšie aktualizácie

Najväčšie zlepšenie prináša nový formát snap-delta. Zariadenia namiesto celého balíka sťahujú len rozdiely oproti verzii, ktorú už majú. Pri základnom snape core klesne aktualizácia zo 16 MB na 1,5 MB. Pre zariadenia na mobilnom alebo satelitnom pripojení, kde sú dáta drahé, to môže znamenať skutočný rozdiel v nákladoch aj čase aktualizácie.

Základné snapy sa teraz zostavujú novým systémom založeným na Chisel, ktorý každý súbor sleduje späť k „plátku“ balíka, z ktorého pochádza. Je tak ľahšie presne vidieť, čo obraz obsahuje, a základný obraz sa zmenší o 7 percent.

## Rýchlejšia inštalácia a živé záplaty

Inštalátor je teraz založený na initramfs a pri príprave zariadenia vynecháva zbytočné reštarty, takže zariadenia sú na výrobnej linke pripravené rýchlejšie. Livepatch, služba Canonicalu na záplatovanie jadra za behu, teraz funguje aj na zariadeniach Arm64. Kritické a vysoko závažné bezpečnostné opravy jadra nasadí bez reštartu, čo je dôležité pri zariadeniach, ktoré sa nedajú ľahko odstaviť.

## Displeje, bezpečnosť a súlad s predpismi

Ubuntu Frame, zobrazovací server pre kiosky a vstavané obrazovky, teraz dokáže zobraziť viac aplikácií na jednej obrazovke s nastaviteľným rozložením. Nové rozhranie `gpu-2604` poskytuje akceleráciu GPU.

Medzi ďalšie novinky patria komponenty Snapcraft, natívna integrácia OP-TEE, dôveryhodného prostredia na spúšťanie pre procesory Arm, a kľúče zapečatené v TPM uložené v hlavičke LUKS2 pre šifrovanie disku. Logy a metriky možno streamovať do Grafany, Loki a Promethea.

Canonical Ubuntu Core 26 ponúka aj ako pomoc pri plnení európskeho aktu o kybernetickej odolnosti (Cyber Resilience Act), ktorý bude od výrobcov pripojených produktov vyžadovať riešenie zraniteľností a poskytovanie bezpečnostných aktualizácií počas životnosti produktu. Menšie aktualizácie, živé záplaty a sledovateľné obrazy to podporujú.

Písali o tom aj: [Blog Canonicalu](https://canonical.com/blog/canonical-launches-ubuntu-core-26)

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/05/ubuntu-core-26-release), 20. mája 2026
