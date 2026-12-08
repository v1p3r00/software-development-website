---
title: "Waydroid sa od Ubuntu 26.10 inštaluje cez apt"
description: "Na spúšťanie Android aplikácií v Ubuntu stačí jeden balík. Waydroid vie bežať aj v okne."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Stolný počítač so systémom Ubuntu Linux"
coverCredit: "Foto: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-správy, linux, aplikácie]
date: 2026-11-13 00:45
---

Spúšťať aplikácie pre Android na Ubuntu je teraz oveľa jednoduchšie: Waydroid, ktorý spúšťa celý systém Android v kontajneri, je v oficiálnom archíve Ubuntu a nainštaluje sa jedným príkazom. Vyskúšal ho web OMG! Ubuntu 12. novembra 2026 v článku s podpisom Joey Sneddon.

## Čo je Waydroid

Waydroid je open-source projekt, ktorý spúšťa Android založený na LineageOS v kontajneri, nie v plnom virtuálnom stroji. Aplikácie pre Android bežia vedľa bežných linuxových programov a môžu priamo využívať hardvér počítača, takže sú rýchlejšie ako v emulátore. Doteraz bolo na Ubuntu treba pridať repozitár tretej strany. Waydroid sa skôr v roku 2026 dostal do Debianu a odtiaľ do Ubuntu.

## Ako ho nainštalovať

Na Ubuntu 26.10 a novších vrátane vývojovej verzie 27.04 príkaz `sudo apt install waydroid` nainštaluje verziu 1.63. Po spustení z mriežky aplikácií sa sprievodca prvým spustením opýta, ktorý obraz Androidu použiť. Pre Google Play treba vybrať obraz s aplikáciami Google a prihlásiť sa účtom Google. Dokumentácia Waydroidu vysvetľuje dodatočný krok registrácie pre Play Protect. Aplikácie sa dajú inštalovať aj ako súbory APK cez ADB alebo z alternatívneho obchodu, napríklad F-Droid. Obraz zaberie asi 1,1 GB, spolu s niekoľkými hrami okolo 4 GB.

Mierku zobrazenia a režim viacerých okien možno zmeniť z príkazového riadka príkazom `waydroid prop set`, zmena sa prejaví po reštarte relácie Waydroidu.

## Čo funguje a čo nie

Waydroid funguje len v relácii Wayland. Grafická akcelerácia funguje hneď na grafikách Intel a AMD, používatelia NVIDIA musia prejsť na softvérové vykresľovanie. V teste na notebooku s Ryzen 5 2500U bežali hry dobre aj so zvukom, hoci v pretekárskej hre sa občas objavilo trhanie obrazu a vypadnuté snímky. Schránka funguje oboma smermi a upozornenia z Androidu sa zobrazujú v GNOME.

Nedostatky existujú. Bluetooth gamepad sa v teste do Androidu nedostal a aplikácie stavané na dotyk sú s myšou ťažkopádne. Zatvorenie aplikácie Waydroid nezastaví, takže na uvoľnenie pamäte ho treba zastaviť ručne cez jeho ikonu.

## Prečo na tom záleží

Niektoré služby existujú len ako mobilné aplikácie. Keď sú aplikácie pre Android vzdialené len jednu jednoduchú inštaláciu, majú používatelia linuxového desktopu o jeden dôvod menej siahnuť po telefóne alebo inom systéme.

Písali o tom aj [Waydroid](https://waydro.id/).

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/11/android-apps-on-ubuntu-waydroid), 12. novembra 2026
