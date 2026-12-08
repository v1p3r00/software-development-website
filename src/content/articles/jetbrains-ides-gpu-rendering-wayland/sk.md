---
title: "IDE od JetBrains na Waylande predvolene vykresľujú cez GPU"
description: "Verzia 2026.3 zapína Vulkan pre IntelliJ IDEA, PyCharm a ďalšie IDE pri natívnom behu na Waylande."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Stolný počítač so systémom Ubuntu Linux"
coverCredit: "Foto: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-správy, linux, vývoj, desktop]
date: 2026-11-30 06:45
---

JetBrains zapol predvolene vykresľovanie s akceleráciou GPU vo svojich IDE vrátane IntelliJ IDEA a PyCharm, keď bežia natívne na Waylande. Zmena prichádza vo verzii 2026.3 a používa grafické API Vulkan. O zmene informoval 30. novembra 2026 OMG! Ubuntu v článku s podpisom Joey Sneddon.

## Čo sa mení

Od prvých natívnych náhľadových buildov pre Wayland v roku 2024 kreslili IDE od JetBrains na Waylande rozhranie procesorom. Od verzie 2026.3 používajú namiesto toho Vulkan, ak ho grafická karta a ovládače podporujú. Podľa JetBrains to má znížiť oneskorenie pri posúvaní, písaní a zmene veľkosti okien, najmä pri zlomkovom škálovaní, a môže to znížiť aj spotrebu energie.

OMG! Ubuntu neuvádza merania a poznamenáva, že prínos bude závisieť od GPU, ovládača, desktopu a záťaže. Zmena sa netýka IDE bežiacich na X11 ani cez XWayland.

## Prečo je to dôležité na Ubuntu

Ubuntu predvolene používa Wayland a od verzie 26.04 desktop GNOME reláciu X11 vôbec neobsahuje. Pre vývojárov na Ubuntu je preto dobrá natívna podpora Waylandu dôležitejšia. Kto má hardvér s podporou Vulkanu, dostane nové vykresľovanie po aktualizácii automaticky.

## Známe chyby

Natívne buildy pre Wayland majú stále problémy s farebnými emoji a s rozmazanými písmami na škálovaných displejoch a podľa JetBrains sú opravy na ceste. Niektoré systémy môžu mať vysoké zaťaženie GPU, čomu sa venuje článok podpory JetBrains. Remote Development Vulkan zatiaľ nepodporuje, JetBrains ho chce doplniť v najbližšej opravnej aktualizácii.

## Ako ho vypnúť

Kto narazí na problémy, môže Vulkan vypnúť. V IDE treba otvoriť Help, potom Edit Custom VM Options, pridať riadok `-Dsun.java2d.vulkan=false` a reštartovať. IDE bude stále bežať natívne na Waylande, ale vráti sa k softvérovému vykresľovaniu, ktoré môže priniesť späť oneskorenie, ktoré mala zmena odstrániť.

## Pozadie

IDE od JetBrains stoja na Jave a ich grafická vrstva bola na Linuxe dlho viazaná na X11. Prechod na natívny Wayland a teraz na vykresľovanie cez Vulkan je súčasťou viacročnej snahy modernizovať ich beh na linuxových desktopoch. Na Ubuntu sa dajú IDE nainštalovať zo Snap Store a verziu možno overiť v ponuke Help, potom About.

Písali o tom aj [JetBrains](https://blog.jetbrains.com/platform/2026/11/vulkan-rendering-is-now-the-default-on-linux-wayland/).

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/11/jetbrains-gpu-rendering-on-wayland), 30. novembra 2026
