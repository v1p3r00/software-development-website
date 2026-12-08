---
title: "Linux Mint 23 bude plne podporovať Wayland"
description: "Wayland už nie je experimentálny a X11 zostáva podporovaný popri ňom."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Stolný počítač so systémom Ubuntu Linux"
coverCredit: "Foto: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-správy, linux, distribúcie, desktop]
date: 2026-07-08 19:15
---

Linux Mint 23 bude plne podporovať Wayland. Vedenie projektu (Clement Lefebvre) to oznámilo 8. júla 2026 v mesačnom prehľade noviniek na blogu Linux Mint: v ďalšej verzii prostredia Cinnamon už Wayland nebude považovaný za experimentálny. OMG! Ubuntu o tom informoval v ten istý deň.

## Zostávajú oba zobrazovacie systémy

Podľa kľúčovej vety príspevku budú v ďalšej verzii Cinnamonu plne podporované X11 aj Wayland. Mint sa X11 nevzdáva, teda staršieho zobrazovacieho systému, ktorý väčšina používateľov stále používa. Wayland sa stane rovnocennou možnosťou.

O tom, ktorá relácia bude predvolená, sa zatiaľ nerozhodlo. Podľa OMG! Ubuntu chce Lefebvre, aby Wayland prichádzal do úvahy aj pre túto úlohu, termín však nestanovil. Mint 23 má vyjsť okolo Vianoc 2026.

## Čo sa opravilo

Cinnamon ponúka experimentálnu reláciu Wayland od roku 2023, no s mnohými nedostatkami. Príspevok vymenúva prácu, ktorá sa odvtedy urobila:

- Správne umiestnenie okien, vyskakovacích okien apletov a kontextových ponúk.
- Ochrana proti kradnutiu fokusu, aby nové okná nečakane nezaberali klávesnicu.
- Množstvo opráv pádov v Cinnamone, správcovi okien Muffin, cinnamon-session a Xwayland.
- Lepšia podpora viacerých monitorov a prepínačov KVM.
- Hardvérová akcelerácia a plná podpora HiDPI.
- „Window Progress“, ktorý napríklad zobrazuje priebeh kopírovania v Nemo priamo na tlačidle panela.
- Aplikácie spustené ako root cez pkexec bežia ako natívni klienti Waylandu.

Medzi ďalšie zmeny v Cinnamone patrí nový príkaz cinnamon-list-windows a podpora cieľa grafickej relácie v systemd.

## Ďalšie novinky

Ten istý príspevok informoval o vážnej bezpečnostnej chybe v správcovi aktualizácií Mintu s označením CVE-2026-59159. Opravy vyšli o tri týždne skôr pre všetky podporované aj nepodporované vydania Mintu a LMDE. Projekt zlepšil aj podporu systémovej kľúčenky SSH a prihlasovanie odtlačkom prsta na prihlasovacej obrazovke Slick Greeter, kde teraz stačí dotknúť sa čítačky.

## Prečo je to dôležité

Wayland je dnes predvolený v Ubuntu, Fedore a vo väčšine veľkých desktopových prostredí a vývoj X11 sa spomaľuje. Mint patril k posledným veľkým distribúciám, kde bolo plne podporované len X11. Keď sa Wayland stane plnohodnotnou voľbou, používatelia Mintu získajú prístup napríklad k lepšiemu škálovaniu HiDPI a plynulejšej práci s viacerými monitormi, a nikto nebude nútený prejsť skôr, než bude pripravený.

Písali o tom aj [blog Linux Mint](https://blog.linuxmint.com/?p=5046).

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/07/linux-mint-wayland-fully-supported), 8. júla 2026
