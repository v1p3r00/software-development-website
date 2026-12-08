---
title: "Prehrávač Showtime má nahradiť Totem v Ubuntu 26.04"
description: "Oprava balíka uvoľnila cestu prehrávaču z GNOME."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Stolný počítač so systémom Ubuntu Linux"
coverCredit: "Foto: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-správy, linux, distribúcie, GNOME]
date: 2026-02-26 01:45
---

Nový videoprehrávač GNOME s názvom Showtime je na dobrej ceste nahradiť dlhoročný Totem ako predvolenú video aplikáciu v Ubuntu 26.04 LTS. OMG! Ubuntu 25. februára 2026 informoval, že zmena balíka odstránila hlavnú prekážku, pre ktorú Showtime chýbal v denných zostavách vydania. Ubuntu 26.04 má vyjsť 23. apríla 2026.

## Prečo chýbal

Desktopový tím Ubuntu v novembri 2025 oznámil, že Showtime nahradí Totem a Resources nahradí Monitor systému GNOME. Resources je na inštalačnom obraze už nejaký čas, no Showtime v rozšírenom výbere aplikácií v denných zostavách a snímkach stále chýbal.

Príčinou bola závislosť. Showtime závisel od balíka gstreamer1.0-plugins-bad, súboru multimediálnych zásuvných modulov, ktorý obsahuje aj kód s možnými patentovými problémami. Nové nahratie balíka do archívu resolute zmenilo závislosť na gstreamer1.0-plugins-extra. Podľa záznamu zmien balík teraz závisí od gstreamer1.0-plugins-extra namiesto gstreamer1.0-plugins-bad. Podľa OMG! Ubuntu sa tak balíky s možnými problémami nedostanú medzi povinné závislosti, ktoré by inak Showtime zablokovali na ISO.

## Zostávajúce kroky

Zostávajú ešte dva kroky. Žiadosť o zaradenie do main (MIR) má presunúť Showtime do oficiálne podporovaného repozitára main a treba aktualizovať seed, teda zoznam balíkov na ISO, aby z neho vypadol Totem a pribudol Showtime.

## Čo Showtime ponúka

Podľa UbuntuHandbook je Showtime od GNOME 49 hlavným videoprehrávačom GNOME a už je predvolený vo Fedore 43, Debiane Forky a v Arch Linuxe s neupraveným GNOME. Ovládacie prvky počas prehrávania zmiznú, aby nerušili sledovanie. Podporuje ovládanie hlasitosti a rýchlosti prehrávania, otáčanie videa, snímky obrazovky a viac zvukových stôp a titulkov. OMG! Ubuntu ho označil za solídnu náhradu zastaraného Totemu.

## Čo to znamená pre používateľov

Používatelia Ubuntu 25.10 alebo vývojovej verzie 26.04 si Showtime môžu nainštalovať už teraz príkazom sudo apt install showtime. Staršie vydania ho môžu získať z Flathubu. Totem zostane dostupný v repozitároch resolute a z Ubuntu 24.04 aktualizovaného na 26.04 sa neodstráni, takže kto ho uprednostňuje, môže ho používať ďalej.

Zmena pokračuje v sérii nových predvolených aplikácií v Ubuntu po termináli Ptyxis, prehliadači dokumentov Papers a prehliadači obrázkov Loupe.
Písali o tom aj: [UbuntuHandbook](https://ubuntuhandbook.org/index.php/2025/11/ubuntu-26-04-showtime-resources/)

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/02/showtime-video-player-ubuntu-2604-coming-soon), 26. februára 2026
