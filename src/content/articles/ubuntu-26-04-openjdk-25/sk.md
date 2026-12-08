---
title: "Ubuntu 26.04 LTS bude mať predvolene OpenJDK 25"
description: "Nahrádza OpenJDK 21, ktorý bol predvolený od 24.04."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Tenký notebook s pracovnou plochou Linux Mint"
coverCredit: "Foto: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-správy, linux, distribúcie, Java]
date: 2026-02-23 02:15
---

Ubuntu 26.04 LTS s kódovým názvom Resolute Raccoon bude ako predvolenú verziu Javy používať OpenJDK 25. OMG! Ubuntu o zmene informoval 22. februára 2026 s odvolaním sa na Phoronix a hlásenie na Launchpade, ktoré sleduje testovanie.

## Čo sa mení

OpenJDK 25 je vydanie Javy s dlhodobou podporou. V Ubuntu nahrádza OpenJDK 21, ktoré bolo predvolené od Ubuntu 24.04 LTS až po Ubuntu 25.10. Java nie je v Ubuntu predvolene nainštalovaná. Metabalíky default-jdk a default-jre ukazujú na tú verziu OpenJDK, ktorú Canonical určí ako predvolenú, takže kto si cez ne nainštaluje Javu na 26.04, dostane verziu 25.

Podľa OMG! Ubuntu prináša OpenJDK 25 lepšie využitie pamäte, vylepšený garbage collector a profilovanie vopred (ahead-of-time), ktoré zrýchľuje štart programov. Niektoré dlho vyvíjané jazykové funkcie sa tiež dostávajú do stabilného alebo takmer stabilného stavu.

## Testovanie

Inžinieri Ubuntu testujú OpenJDK 25 s balíkmi, ktoré od Javy závisia. Niektoré z nich sa nepodarilo zostaviť a opravy sa postupne riešia. Nové balíky sa nahrávajú do repozitára proposed, kde sa aktualizácie testujú predtým, ako sa dostanú ku všetkým.

Podľa OMG! Ubuntu bude OpenJDK 25, ak všetko pôjde dobre, dostupné všetkým používateľom Ubuntu 26.04 LTS po jeho vydaní 23. apríla 2026.

## Staršie verzie zostávajú

Zmena neodstraňuje staršie vydania. OpenJDK 21 zostáva v repozitároch, takže vývojári a servery, ktoré ho potrebujú, ho môžu používať ďalej. Z archívu resolute sa dá nainštalovať aj predbežná verzia OpenJDK 27 pre tých, ktorí chcú vyskúšať ďalšiu verziu.

Pre správcov serverov je načasovanie dôležité, pretože vydania LTS majú podporu celé roky. Keď je predvolenou najnovšia Java LTS, používatelia Ubuntu 26.04 dostanú verziu Javy, ktorá sama bude počas životnosti vydania dostávať dlhodobé aktualizácie.

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/02/ubuntu-2604-openjdk-25-default), 23. februára 2026
