---
title: "Mission Center 1.2 pridáva údaje o batérii a oddieloch"
description: "Monitor systému vie zobraziť aj graf teploty, príkonu alebo frekvencie CPU."
cover: "/images/library/lib-open-source-hackathon/cover.webp"
coverAlt: "Vývojári pracujú na notebookoch na hackathone"
coverCredit: "Foto: Vmuru / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Junction_2015.jpg"
tags: [it-správy, linux, open source, aplikácie]
date: 2026-07-28 01:15
---

Mission Center, systémový monitor pre Linux, dosiahol verziu 1.2.0 s novou stránkou batérie, využitím disku podľa oddielov a údajmi o spotrebe procesora a grafickej karty. OMG! Ubuntu o vydaní písal 27. júla 2026. Aplikácia je bezplatná a otvorená, napísaná v jazyku Rust s GTK4 a libadwaita a jej rozloženie inšpiroval Správca úloh vo Windowse.

## Nové informácie

- Batéria: Nová stránka Batéria na karte Výkon ukazuje stav batérie notebooku. Dokáže hlásiť aj stav periférií, napríklad bezdrôtových myší či slúchadiel, ak systém dokáže čítať ich údaje o napájaní.
- Disky: Stránka Disk teraz ukazuje obsadenie každého oddielu s voľným a použitým miestom.
- Procesor: Spodný graf môže zobrazovať teplotu, spotrebu alebo frekvenciu.
- Pamäť: Aplikácia zobrazuje štatistiky kompresie zRAM a zswap, dvoch spôsobov, ako Linux komprimuje pamäť.
- Grafická karta: Stredný graf sa dá prepínať medzi záťažou kódovania a dekódovania videa, spotrebou, taktmi alebo teplotou, podľa karty a ovládača.

## Pod kapotou

Vykresľovanie grafov bolo prepracované, aby bolo plynulejšie. Na pomalších počítačoch sa pri štarte na chvíľu objaví sivý zástupný „trblietavý“ efekt, kým sa grafy načítajú.

Niektoré funkcie, ako spotreba procesora, využitie siete jednotlivými procesmi a otáčky ventilátorov, potrebujú ďalšie systémové oprávnenia. Mission Center na to ponúka inštalačný skript, ktorý si používateľ môže pred spustením prečítať. Ak ho odmietne, tieto údaje jednoducho zostanú prázdne.

Ďalšie zmeny zahŕňajú využitie swapu jednotlivými procesmi v zobrazení Aplikácie, presnejší odhad pamäte používanej procesmi, posielanie signálov procesom so zvýšenými oprávneniami cez pkexec, možnosť skryť kategórie zariadení a typy sietí, stav pripojenia v bočnom paneli Sieť a podrobnejšie okno O systéme, ktorého obsah sa dá kopírovať.

## Opravy a skratky

Vydanie opravuje čítanie teploty procesora na Steam Decku, rozmazané ikony na displejoch HiDPI, príliš široké okno so stavom disku SMART a falošné špičky záťaže procesora. Nové klávesové skratky: podržanie Ctrl pozastaví aktualizácie, šípky doľava a doprava zbalia alebo rozbalia riadky v Aplikáciách, Alt+1, 2 a 3 prepínajú stránky a F9 zapína a vypína bočný panel.

## Balíky a inštalácia

Mission Center je dostupný na Flathube, v Snap Store a ako AppImage z GitLabu. Snap teraz používa runtime core24. AppImage je oveľa menší, zostavuje sa pomocou quick-sharun a už nepotrebuje FUSE. Na Ubuntu sa dá nainštalovať príkazom `sudo snap install mission-center`.

## Súvislosti

OMG! Ubuntu označuje Mission Center za jeden z najprehľadnejších a najelegantnejších systémových monitorov pre Linux. Samotné Ubuntu používa ako predvolený monitor aplikáciu Resources, čo môže používateľov menej motivovať hľadať alternatívu. Pre tých, čo chcú v jednom okne podrobné údaje o spotrebe, teplotách a obsadení oddielov, je verzia 1.2 výraznou aktualizáciou.

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/07/mission-center-battery-power-draw-reporting), 27. júla 2026
