---
title: "Ubuntu chce ako predvolenú synchronizáciu času ntpd-rs v Ruste"
description: "Canonical dáva nadácii Trifecta Tech Foundation 40 000 eur ročne a cieľom je Ubuntu 27.04."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Tenký notebook s pracovnou plochou Linux Mint"
coverCredit: "Foto: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-správy, linux, distribúcie, open source]
date: 2026-07-04 07:15
---

Canonical chce, aby Ubuntu udržiavalo presný čas pomocou softvéru napísaného v Ruste. Podľa OMG! Ubuntu, ktorý plán opísal 4. júla 2026, sa ntpd-rs má stať predvoleným klientom a serverom na synchronizáciu času v Ubuntu 27.04. Na testovanie bude dostupný už v Ubuntu 26.10, ktoré vyjde v októbri.

## Na čo slúži synchronizácia času

Každý počítač potrebuje presné hodiny. Závisia od nich logy, bezpečnostné certifikáty, plánované úlohy, súborové systémy aj sieťové protokoly. Linuxové systémy udržiavajú presný čas pomocou protokolu Network Time Protocol (NTP), ktorý sa pravidelne pýta časových serverov na internete na aktuálny čas a podľa neho upravuje lokálne hodiny.

Ubuntu už v tomto cykle raz nástroj na synchronizáciu času vymenilo. Ubuntu 25.10 nahradilo systemd-timesyncd nástrojom chrony, rozšírenou implementáciou NTP napísanou v jazyku C.

## Čo sa mení

Plánom je nahradiť chrony nástrojom ntpd-rs. Podľa Jona Seagera z Canonicalu ntpd-rs časom nahradí aj linuxptp a gpsd pri synchronizácii času. Tieto nástroje obsluhujú protokol Precision Time Protocol používaný v dátových centrách a telekomunikačných sieťach a čas z prijímačov GPS. Zmena nahrádza samotného časového démona namiesto pridávania vrstiev nad existujúce komponenty.

## Prečo Rust

Hlavným argumentom je bezpečnosť pamäte. Mnohé bezpečnostné chyby systémového softvéru vznikajú z chýb pri práci s pamäťou, napríklad z pretečenia vyrovnávacej pamäte, ktoré sú v kóde v jazyku C bežné. Rust väčšine z nich zabráni už pri kompilácii. Časový démon beží s vysokými oprávneniami a komunikuje so sieťou, preto je citlivou súčasťou systému.

ntpd-rs vyvíja Trifecta Tech Foundation, holandská nezisková organizácia, ktorá v Ruste tvorí infraštruktúrny softvér s otvoreným kódom. Na podporu tejto práce sa Canonical stal zlatým sponzorom nadácie s príspevkom 40 000 eur ročne. Podľa Canonicalu (Jon Seager) firma víta prehĺbenie už teraz produktívneho vzťahu s Trifecta Tech Foundation. Podľa vedenia nadácie (Erik Jonkers) financovanie pomôže zabezpečiť dlhodobú bezpečnosť a spoľahlivosť jej projektov vrátane ntpd-rs.

## Súčasť väčšieho plánu

Krok zapadá do širšej snahy Canonicalu nahradiť základné systémové nástroje verziami v Ruste. Canonical spolufinancoval sudo-rs, prepis príkazu sudo do Rustu, ktorý sa stal predvoleným v Ubuntu 25.10 a prešiel aj do Ubuntu 26.04 LTS. Ubuntu 25.10 tiež prešlo na základné nástroje napísané v Ruste. Nie všetci sú presvedčení. Kritici tvrdia, že prepisy prinášajú nové chyby a nedostatky v kompatibilite, a samotný OMG! Ubuntu označil Rust za jazyk známy, podľa niektorých až príliš vychvaľovaný, pre bezpečnosť pamäte.

Testovanie v Ubuntu 26.10 ukáže, či je ntpd-rs pripravený stať sa predvoleným na miliónoch desktopov a serverov.

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/07/ubuntu-ntpd-rs-rust-time-sync), 4. júla 2026
