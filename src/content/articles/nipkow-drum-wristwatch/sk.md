---
title: "Domáci konštruktér postavil náramkové hodinky, ktoré ukazujú čas rotujúcimi Nipkowovými bubnami a štyrmi LED"
description: "Sebastian Kraus zmenšil princíp snímania z čias prvej televízie na veľkosť zápästia. Atompunkové hodinky poháňa ESP32 a drobný motor z dronu."
cover: "/images/library/lib-maker-solder-2/cover.webp"
coverAlt: "Domáci elektronický pracovný stôl s nástrojmi a súčiastkami"
coverCredit: "Foto: James Bastow / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Electronics_workbench.jpg"
tags: [it-správy, maker, nositeľná-elektronika, diy]
date: 2026-12-08 07:00
---

Sebastian Kraus postavil náramkové hodinky, ktoré zobrazujú čas pomocou rotujúcich Nipkowových bubnov, teda mechanickej techniky snímania, ktorá siaha k najstarším pokusom s televíziou. Projekt zdokumentovaný na Hackaday.io predstavil 7. decembra web Hackaday. Hodinky vykreslia všetky štyri číslice času len pomocou štyroch LED.

Kraus nazval projekt Atompunk Nipkow-Display Wristwatch. Pripúšťa, že pohyblivé súčiastky v digitálnych hodinkách nikto nepotrebuje, podľa neho však bežným smart hodinkám s OLED displejom chýba duša.

## Od roku 1884 po zápästie

Nipkowov kotúč pochádza z roku 1884. Ide o rotujúci disk so špirálou otvorov, ktorý sníma obraz riadok po riadku a bol základom ranej mechanickej televízie. Krausa zaujímalo, či sa dá tento princíp zmenšiť na veľkosť zápästia, a podľa stránky projektu je odpoveď jednoznačne áno.

Namiesto plochého kotúča používajú hodinky bubny. Hackaday ich opísal ako Nipkowov kotúč, len zahnutý o 90 stupňov. Podľa stránky projektu sú bubny dva, jeden pre hodiny a druhý pre minúty, každý sa otáča v priehľadnej sklenenej trubici a oddeľuje ich leštený mostík z nehrdzavejúcej ocele.

## Ako displej funguje

Vo vnútri bubnov vysiela pre každú číslicu jedna LED záblesky načasované na mikrosekundy cez pohybujúce sa otvory v stene bubna. Každá číslica má päť otvorov usporiadaných do špirály, ktoré stĺpec po stĺpci prechádzajú maticou 5x7 pixelov. Vďaka zotrvačnosti oka sa zdá, že číslice sa vznášajú na povrchu valcov. Na jednu číslicu pripadá približne 72 stupňov obvodu bubna, mínus niekoľko stupňov na potlačenie duchov.

Hackaday osobitne ocenil, že celé zobrazenie zvládnu štyri LED.

Prvá verzia Mark-I beží na lacnej doske ESP32-S3, ktorá zvláda aj nabíjanie batérie a LED dokáže budiť priamo cez rezistory. Bubny roztáča 10-milimetrový motor z dronu, ktorý ovláda lacný regulátor otáčok pre mikrodrony, a ako remene slúžia drobné O-krúžky s hrúbkou 0,5 milimetra. Hodinky sa prebudia dvojitým ťuknutím na bok puzdra a dotykové tlačidlo tvorí kúsok medenej pásky pripojený na kapacitný vstup ESP32.

## Meranie času bez kryštálu

Doska ESP32 nemá externý hodinový kryštál 32,768 kHz a interný oscilátor sa v režime spánku rozchádzal o minúty za hodinu. Kraus to vyriešil softvérom: čip sa každé štyri sekundy prebudí, porovná interný oscilátor s hlavným kryštálom a odchýlku vyrovná. Chyba je podľa neho niekoľko sekúnd za deň.

## Spotreba a ďalšia verzia

Rotujúce bubny sú energeticky náročné. V pohotovostnom režime vydržia hodinky niekoľko dní, so zapnutým displejom však prototyp Mark-I podľa Krausa vydrží necelú hodinu. Hackaday vo svojom článku uviedol niekoľko hodín aktívneho času.

Kraus už pracuje na verzii Mark-II. Motor z dronu a gumené remene v nej nahradí vlastný 12-milimetrový motor s axiálnym tokom zabudovaný priamo do plošného spoja, ktorý bude bubny poháňať priamo. Nová verzia dostane aj vlastnú úspornú základnú dosku, teplotne kompenzované hodiny a nylonové puzdro vyrobené priemyselnou technológiou Multi Jet Fusion. Cieľom sú hodinky menšie asi o 20 percent s výdržou displeja približne pol dňa.

Vzhľad kombinuje klinovité „šoférske hodinky" zo 70. rokov s dizajnom atómového veku z 50. rokov a sklenené valce pripomínajú elektrónky. Pri motore pre Mark-II sa Kraus inšpiroval prácou Carla Bugeju na motoroch z plošných spojov.

Zdroj: [Hackaday](https://hackaday.com/2026/12/07/our-favorite-atompunk-nipkow-drum-wristwatch/), [Hackaday.io stránka projektu](https://hackaday.io/project/207451-atompunk-nipkow-display-wristwatch)
