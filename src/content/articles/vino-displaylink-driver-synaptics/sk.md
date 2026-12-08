---
title: "Spätne analyzovaný ovládač DisplayLink je späť napriek hrozbám Synaptics"
description: "Ovládač Vino v jazyku Rust je opäť online s časťou kódu odstránenou. Autor spochybňuje patentové nároky Synaptics."
cover: "/images/library/lib-reverse-engineering/cover.webp"
coverAlt: "Detail elektronickej dosky plošných spojov"
coverCredit: "Foto: Martin Brown / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:A2_MODULE_CIRCUIT_BOARD_-_NARA_-_17426419.jpg"
tags: [it-správy, bezpečnosť, reverzné inžinierstvo, linux]
date: 2026-12-05 23:15
---

Vino, otvorený linuxový ovládač pre USB doky DisplayLink, ktorý vývojár vytvoril spätným inžinierstvom, je opäť online, s niektorými časťami kódu odstránenými. Vývojár Mike Lothian teraz napáda patentové nároky, ktorými sa Synaptics, vlastník DisplayLinku, snažil projekt zastaviť. Phoronix o návrate písal 5. decembra 2026.

## Čo je Vino

Čipy DisplayLink sú v mnohých USB dokoch a adaptéroch. Počítač obraz skomprimuje a čip v doku ho dekóduje pre HDMI alebo DisplayPort monitor. Na Linuxe podporu DisplayLink tvorí uzavretý softvér a otvorený modul jadra EVDI. Vino, napísaný v Ruste s pomocou AI nástroja Claude Code, mal nahradiť oboje a Lothian dúfal, že sa raz dostane aj do hlavného jadra. Prvýkrát ho poslal do mailing listu jadra v júni 2026, verzia 3 prišla 26. augusta.

## Právny spor

Podľa It's FOSS zamestnanec Synaptics v júli uviedol, že prepis EVDI do Rustu problém nie je. Problémom sú protokol a kodek, na ktoré sa podľa firmy vzťahujú jej patenty. Synaptics 17. augusta poslal výzvu, aby Lothian vývoj zastavil a stiahol svoje príspevky. Príloha vymenovala viac ako 125 patentov bez určenia, ktoré sa týkajú kódu. Ďalšie listy uviedli, že firma bude žiadať 25 000 dolárov za prípravu tabuliek nárokov, so sumou rastúcou každý týždeň, a že neposkytne licenciu ani prísľub, že nebude žalovať.

Tabuľky nárokov odkazujú na dva britské patenty, GB2484736 a GB2485613. Prvý pokrýva posielanie komprimovaných obrazových dát cez všeobecné rozhrania, napríklad USB. Druhý pokrýva radič displeja, ktorý tieto dáta prijme, uloží do obrazovej pamäte a dekomprimuje.

## Lothianova odpoveď

V poslednej správe pre Synaptics, ktorú poslal aj do mailing listu, Lothian firmu požiadal, aby svoj postoj prehodnotila skôr, než patenty napadne. Žiada písomný záväzok, napríklad bezplatnú licenciu alebo záväzok nežalovať, ktorý by sa vzťahoval na Vino aj jeho používateľov. Tvrdí, že povoliť otvorený ovládač jedného nadšenca firmu stojí oveľa menej. Rastúcu platobnú požiadavku nepovažuje vo Veľkej Británii za zákonnú ani vymáhateľnú.

Ak Synaptics do piatka 18. decembra neodpovie, Lothian napadne oba patenty na britskom úrade duševného vlastníctva. Prípad ukáže, ako ďaleko môže výrobca hardvéru zájsť proti nezávislým ovládačom pre svoje čipy.

Písal o tom aj [It's FOSS](https://itsfoss.com/news/synaptics-vino-fiasco/).

Zdroj: [Phoronix](https://www.phoronix.com/news/Vino-Driver-Redacted-Back), 5. decembra 2026
