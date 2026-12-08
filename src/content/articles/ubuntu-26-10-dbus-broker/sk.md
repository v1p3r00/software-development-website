---
title: "Ubuntu 26.10 nahrádza dbus-daemon za dbus-broker"
description: "dbus-daemon bol implementáciou D-Bus v Ubuntu od roku 2004."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Stolný počítač so systémom Ubuntu Linux"
coverCredit: "Foto: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-správy, linux, distribúcie]
date: 2026-07-11 05:15
---

Ubuntu 26.10 nahradí dbus-daemon zbernicou dbus-broker ako predvolenou implementáciou D-Bus. Canonical zmenu oznámil 12. júna 2026 na fóre Ubuntu Discourse a OMG! Ubuntu o nej informoval 11. júla. Zmena sa týka systémovej zbernice aj používateľskej zbernice relácie, pri nových inštaláciách aj pri aktualizáciách.

## Na čo slúži D-Bus

D-Bus je systém správ, cez ktorý programy na linuxovom desktope komunikujú medzi sebou a so systémovými službami. Prenáša signály ako pripojenie USB disku, zmena siete či požiadavka zobraziť upozornenie. Samotnú zbernicu prevádzkuje démon. Ubuntu od svojho prvého vydania v roku 2004 používa referenčnú implementáciu dbus-daemon, takže hlavná zbernica správ sa mení prvýkrát.

## Prečo dbus-broker

Príspevok na Discourse opisuje dbus-broker ako spoľahlivejší, lepšie škálovateľný a s presnejším sledovaním zdrojov. dbus-daemon je stabilný, no navrhnutý pre skoršie obdobie. Podľa OMG! Ubuntu môže dbus-daemon pri veľkej záťaži strácať správy a adresátov hľadá jedného po druhom, kým dbus-broker má asynchrónny návrh riadený udalosťami, ktorý by mal zabrániť strate správ a udržať rýchle vyhľadávanie aj pri plnej zbernici. Ide o očakávané výhody, merania od Ubuntu neboli zverejnené.

dbus-broker vznikol ako projekt spätý s vývojármi systemd a v mnohých iných desktopových distribúciách je už predvolený.

## Prečo to trvalo tak dlho

Najprv bolo treba odstrániť dve prekážky:

- Pravidlá Ubuntu nedovoľujú v archíve main dva balíky s rovnakou úlohou. Balíky v main sa museli zbaviť závislosti od dbus-daemon. Posledným veľkým prípadom bol správca prihlásenia GDM, ktorý závislosť odstránil vo verzii 49.
- Podporu AppArmor, ktorým Ubuntu riadi, aké správy D-Bus môžu posielať snapy a niektoré balíky Debianu, bolo treba doplniť do dbus-broker. Tá len nedávno dosiahla úroveň dbus-daemon.

## Čo si používatelia všimnú

Podľa Canonicalu dbus-broker používa rovnaký protokol, rovnaké konfiguračné súbory a rovnaké pravidlá zbernice, takže všetko by malo fungovať ako doteraz. Staré balíky dbus a dbus-daemon sa presúvajú do archívu universe a predvolene sa už neinštalujú, ako závislosti sa však stále môžu nainštalovať.

Zmenu je možné vyskúšať už teraz v Ubuntu 26.04 LTS inštaláciou balíka dbus-broker a reštartom. Problémy treba hlásiť na Launchpade. Príspevok na Discourse uvádza aj príkazy na návrat k pôvodnému stavu. Jeden z prvých testov odhalil chýbajúcu ikonu snapu OBS Studio v systémovej lište, ktorá sa po vypnutí dbus-broker vrátila. To ukazuje, aké okrajové prípady má testovanie zachytiť.

Ubuntu 26.10 vyjde v októbri 2026.

Písali o tom aj [Ubuntu Discourse](https://discourse.ubuntu.com/t/ubuntu-26-10-is-switching-to-dbus-broker/84060).

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/07/ubuntu-26-10-dbus-broker), 11. júla 2026
