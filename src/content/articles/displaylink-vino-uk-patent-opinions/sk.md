---
title: "Spor o ovládač Vino: britský patentový úrad má posúdiť dva patenty DisplayLinku"
description: "Mike Lothian podáva dve žiadosti a tvrdí, že myšlienky v patentoch boli už známe. Stanovisko úradu zvyčajne príde do niekoľkých mesiacov."
cover: "/images/library/lib-hw-monitor/cover.webp"
coverAlt: "Herný monitor zobrazujúci testovací obrazec"
coverCredit: "Foto: Lucasbosch / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:EIZO_Foris_FG2421_VGA_computer_monitor_displaying_test_pattern.png"
tags: [it-správy, open-source, linux]
date: 2026-12-23 07:17
image: /articles/displaylink-vino-uk-patent-opinions/share-sk.jpg
---

Britský úrad duševného vlastníctva (IPO) dostal 21. decembra dve žiadosti o stanovisko k patentom DisplayLinku. Podáva ich Mike Lothian, vývojár otvoreného linuxového ovládača Vino pre doky DisplayLink. Podľa Phoronixu predtým uplynuli dva týždne bez odpovede od firmy Synaptics, ktorá DisplayLink vlastní, na výzvu, aby projektu nebránila.

## Ako sa spor vyvíjal

Vino sa objavil v roku 2026. Vznikol s pomocou AI a spätného inžinierstva a jeho cieľom je, aby moderný hardvér DisplayLink fungoval na Linuxe bez uzavretého softvéru. Synaptics sa ohradil s tvrdením, že ovládač porušuje jeho patenty.

Zo zverejneného kódu preto sporné časti zmizli. Lothian zároveň avizuje napadnutie patentov, ak Synaptics nepovolí úplnú verziu. O [predchádzajúcej fáze sporu](/sk/articles/vino-displaylink-driver-synaptics/) sme písali začiatkom decembra.

## O ktoré patenty ide

Oba patria spoločnosti DisplayLink (UK) Limited a ich prihlášky sú z jesene 2010.

- **GB2485613, "Display control device":** týka sa ukladania komprimovaných obrazových dát a ich dekompresie pri každom obnovení obrazovky. Podľa Lothiana to bolo už známe, aj zo starších prác samotného DisplayLinku. Úrad má posúdiť, či je patent nový a či obsahuje vynálezcovskú činnosť.
- **GB2484736, "Image generation":** týka sa posielania obrazových dlaždíc, komprimovaných jednoduchou metódou zvanou Haarova transformácia, v skupinách s určenou polohou. Lothian to považuje za zrejmú kombináciu už publikovaných vecí. Tu ide iba o otázku vynálezcovskej činnosti.

Podania sa odvolávajú na staršie patenty a odborné texty, napríklad na článok z roku 1998 o systéme vzdialenej plochy VNC a na technickú príručku k procesoru AMD Geode GX1. Pýtajú sa len na platnosť patentov. Otázka, či ich Vino porušuje, súčasťou žiadostí nie je.

## Čo môže stanovisko spôsobiť

Žiadosti sú podané bez právnika a každá stála 250 libier. Stanovisko je názor prieskumového pracovníka úradu a nie je právne záväzné, je však lacnejšie a rýchlejšie než súd. Následky mať môže. Ak z neho vyplynie, že patent nie je nový alebo je zrejmý, IPO ho môže zrušiť. Majiteľ predtým dostane možnosť odpovedať alebo patent upraviť.

## Čo bude nasledovať

IPO upovedomí DisplayLink, ktorý má na vyjadrenie zvyčajne asi štyri týždne. Druhá strana má potom na odpoveď približne dva týždne. Podľa webu projektu stanovisko spravidla príde do niekoľkých mesiacov.

Lothian zároveň prosí verejnosť o súvisiace materiály zverejnené pred októbrom 2010. Podané dokumenty sú na webe projektu dostupné bez osobných údajov.

Opis podaní pochádza od Lothiana. Ani jeden zo zdrojov neobsahuje vyjadrenie Synaptics k novým žiadostiam.

## Čo to znamená pre vás

Ak používate dok DisplayLink na Linuxe, zatiaľ sa nič nemení. Zverejnenej verzii Vina stále chýba sporný kód a podporovanou cestou zostáva oficiálny softvér DisplayLink.

Ak kupujete nový dok k počítaču s Linuxom, overte si, ako prenáša obraz. Doky, ktoré používajú USB-C DisplayPort Alt Mode alebo Thunderbolt, ovládač DisplayLink spravidla nepotrebujú. Vývojárom otvoreného softvéru prípad ukáže, koľko stojí spochybniť patent v Spojenom kráľovstve bez súdu.

Zdroje: [Phoronix](https://www.phoronix.com/news/DisplayLink-Vino-UK-IPO-Opinion), [Projekt Vino](https://vino.fireburn.co.uk/filings.html)
