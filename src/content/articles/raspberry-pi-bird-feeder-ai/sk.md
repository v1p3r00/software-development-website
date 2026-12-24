---
title: "Kŕmidlo s Raspberry Pi spoznáva vtáky, podľa zvuku ich od jari určilo 155 druhov"
description: "Kŕmidlo z 3D tlače určuje vtáky pomocou Raspberry Pi 4 a kamery. Samostatný systém na rozpoznávanie zvuku zachytil od jari už 155 druhov."
cover: "/images/library/lib-maker-raspberry/cover.webp"
coverAlt: "Jednodoskový počítač Raspberry Pi 4"
coverCredit: "Foto: Laserlicht / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Raspberry_Pi_4_Model_B_-_Side.jpg"
tags: [it-správy, maker, raspberry-pi]
date: 2026-12-24 07:01
image: /articles/raspberry-pi-bird-feeder-ai/share-sk.jpg
---

Georg má doma vyrobené kŕmidlo, ktoré spozná, aký vták sa prišiel najesť. V kryte z 3D tlače je Raspberry Pi 4 s kamerou a softvér určuje druh podľa obrazu. Druhý systém počúva vtáčie hlasy a od jari 2026 rozpoznal 155 druhov, informoval 23. decembra Hackaday.

## Z čoho sa skladá

Základom je existujúci návrh kŕmidla pre 3D tlač, v tejto verzii s pohodlnejším bidielkom pre vtáky. Kamera používa snímač IMX477 a má prepínateľný infračervený filter.

Rozpoznávanie prebieha v krokoch:

- **Frigate**, program pre bezpečnostné kamery, najprv zistí, že na obraze je vták.
- Informáciu pošle ďalej cez MQTT, jednoduchý komunikačný protokol bežný v inteligentných domácnostiach.
- **Yet Another Who's At My Feeder** potom určí druh pomocou modelu natrénovaného na dátach iNaturalist.

Zvuk sa spracúva samostatne. Zdroj zvuku je pripojený k programu BirdNET-Go, ktorý vtáky určuje podľa hlasu.

## Najťažšie je nastaviť prah

Program pri každom určení uvádza, nakoľko si je istý, a majiteľ musí rozhodnúť, aká hodnota stačí. Podľa Hackaday bolo zložité nájsť práve túto rovnováhu. Pri príliš nízkom prahu systém pomenuje nesprávny druh. Pri príliš vysokom mu uniknú vtáky, ktoré tam naozaj boli.

## Sova, o ktorej nikto nevedel

Najväčšie prekvapenie priniesol mikrofón. Systém zaznamenal asi 4 500 zavolaní sovy lesnej, o ktorej sa dovtedy nevedelo, že žije nablízku. V zázname je aj vzácny hosť, húska štíhla.

Čísla pochádzajú z automatického rozpoznávania, preto medzi 155 druhmi môžu byť aj omyly. BirdNET-Go počuje hlasy z celého okolia, takže samotné kŕmidlo mohlo navštíviť oveľa menej druhov.

## Čo sa pokazilo

Ak plánujete niečo podobné, oplatí sa vedieť o dvoch poruchách.

Kŕdeľ vrabcov zhodil celý systém. Naraz priletelo toľko vtákov, že softvér prekročil limit pamäte.

Kamera sa zas uvoľnila a vypadla zo svojho miesta. Systém má odvtedy upozornenie na čierny obraz, takže podobná porucha už nezostane bez povšimnutia.

## Čo to znamená pre vás

Nemusíte hneď stavať celý systém. Aj samotné rozpoznávanie zvuku nájde viac druhov a nepotrebuje kŕmidlo ani kameru.

Ak chcete aj obraz, myslite na tieto veci:

- Začnite so stredným prahom a týždeň či dva kontrolujte výsledky ručne, až potom ho meňte.
- Obmedzte počet naraz spracúvaných detekcií, aby kŕdeľ nevyčerpal pamäť.
- Nastavte si upozornenie na chýbajúci alebo čierny obraz.
- Kameru a mikrofón namierte na vlastnú záhradu. Mikrofón môže zachytiť aj susedov a okoloidúcich, preto neuchovávajte nahrávky, ktoré nepotrebujete.

Kŕmidlo tiež pravidelne čistite, pretože na mieste, kde žerie veľa vtákov, sa ľahko šíria choroby.

Zdroj: [Hackaday](https://hackaday.com/2026/12/23/crashing-the-bird-feeder-party/)
