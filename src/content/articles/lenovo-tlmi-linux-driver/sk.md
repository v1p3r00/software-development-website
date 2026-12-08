---
title: "Lenovo pripravuje linuxový ovládač pre ThinkPady na rok 2027"
description: "Open-source ovládač TLMI má ísť do hlavného jadra a pokrýva ThinkPad, ThinkStation aj ThinkCentre."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Tenký notebook s pracovnou plochou Linux Mint"
coverCredit: "Foto: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-správy, linux, jadro, hardvér]
date: 2026-12-05 05:45
---

Lenovo pripravuje nový ovládač jadra Linuxu s názvom TLMI, ktorý umožní čítať a meniť nastavenia BIOS na jeho firemných počítačoch od roku 2027. Záplaty do mailing listu jadra Linuxu prišli od Marka Pearsona (Lenovo) a Phoronix o nich informoval 4. decembra 2026 v článku s podpisom Michael Larabel.

## Nové spoločné rozhranie

Súčasným ovládačom Lenova na tento účel je think-lmi. Používateľom Linuxu umožňuje na vybraných ThinkPadoch nastavovať firmvér cez sysfs, virtuálny súborový systém, cez ktorý jadro sprístupňuje informácie o hardvéri a jeho ovládanie. Nefunguje však vo všetkých produktových radoch Lenova, pretože firmvér a rozhrania WMI za ním sa medzi modelmi líšia. WMI, teda Windows Management Instrumentation, je rozhranie, cez ktoré výrobcovia PC sprístupňujú funkcie firmvéru operačnému systému.

Nový ovládač cieli na spoločnú implementáciu naprieč produktovými radmi. Podľa Pearsona séria prináša podporu novej spoločnej implementácie WMI od Lenova. Bude pokrývať systémy ThinkPad, ThinkStation a ThinkCentre od roku 2027. Konkrétne modely neboli uvedené.

## Zatiaľ rovnaké funkcie

TLMI zatiaľ ponúka to isté ako think-lmi: čítanie a zmenu nastavení BIOS a správu možností overenia, ktoré ich chránia, napríklad hesiel BIOS. Oba ovládače môžu bežať vedľa seba a podľa Lenova bude firmvér nových počítačov spočiatku podporovať obe rozhrania. Používatelia a distribúcie tak majú čas prejsť bez straty funkcií.

Pre správcov je takýto ovládač dôležitý, pretože umožňuje skriptovať a spravovať nastavenia firmvéru z Linuxu bez reštartu do menu BIOS či nástrojov pre Windows. Hodí sa pre flotily firemných notebookov aj pre pracovné stanice v dátovej vede a inžinierstve, kde je Linux bežný.

## Kontrola a načasovanie

Záplaty sú v procese kontroly v mailing liste ovládačov platformy x86. Phoronix neuviedol cieľovú verziu jadra, no ovládač poslaný takto skoro má dosť času dostať sa do jadra pred uvedením hardvéru v roku 2027.

Ak sa ovládač dostane do jadra skôr, než sa hardvér dostane k zákazníkom, distribúcie s novým jadrom budú nové rozhranie BIOS podporovať od prvého dňa.

Zdroj: [Phoronix](https://www.phoronix.com/news/Lenovo-TLMI-Linux-Driver), 4. decembra 2026
