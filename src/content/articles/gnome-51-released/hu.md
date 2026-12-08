---
title: "Passkey-bejelentkezést és csökkentett mozgás opciót hoz a GNOME 51"
description: "A Térképek offline használatra is letölthet területeket, a Papers pedig vizuális aláírást kapott."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop képernyője, terminálablakban Linux rendszerfrissítés fut"
coverCredit: "Fotó: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-hírek, linux, asztali környezet, nyílt forráskód]
date: 2026-09-16 18:45
---

2026. szeptember 16-án megjelent a GNOME 51. A linuxos asztali környezet új verziója jelszó nélküli (passkey) és webes bejelentkezést hoz a belépőképernyőre, csökkentett mozgás beállítást, monitoronként megjegyzett fényerőt, offline térképeket és sok kisebb fejlesztést az alapalkalmazásokban. Az OMG! Ubuntu még aznap beszámolt a kiadásról.

## Shell és bejelentkezés

A GNOME Shell és az ablakkezelője, a Mutter másképp becsüli a képkockák renderelési idejét, ami kevesebb kiesett képkockát eredményezhet. A képernyőfelvétel és a távoli asztal kevesebb háttérmunkával jár. A Wayland háttérelmosás már támogatott, bár egyelőre egyetlen alkalmazás sem használja alapból.

A GDM belépőképernyő webes bejelentkezést kap QR-kódokkal és URL-ekkel, valamint FIDO2 biztonsági kulcsok és passkey-k támogatását. Ezek főleg céges és távoli környezeteknek szólnak. A GNOME Shell mostantól monitoronként megjegyzi a fényerőt és a színmódot, és újraindítás után visszaállítja őket.

## Beállítások

A Beállítások alkalmazás Akadálymentesítés részében új kapcsoló kapcsolja be a csökkentett mozgást azoknak, akiket zavarnak az animációk. Az érintőpad mostantól automatikusan kikapcsolható, ha egér van csatlakoztatva. Új az automatikus forgatás kapcsolója, a középre igazítás a kijelzők elrendezésekor, a DNS-keresési beállítások és az SSH socket támogatása a távoli bejelentkezéshez. A régi és nem biztonságos WEP Wi-Fi titkosítás támogatása megszűnt.

## Alkalmazások

A Fájlok (Nautilus) mutatja a húzott elemek számát, másolás után kijelöli a másolt fájlokat, keskeny ablakban lapáttekintést ad, és gyorsabban tölti be a nagy mappákat. A Térképek offline használatra le tudja tölteni a területeket, és ahol elérhető, élő indulási időket és késéseket mutat. A GNOME szerint az offline térkép nagy előrelépés a külföldi utazásokhoz.

A Papers dokumentummegjelenítő vizuális aláírást tud hozzáadni, kézzel rajzolva vagy fényképből importálva, a háttér eltávolításával. A Képmegjelenítő a fényképezőgép és a színek adatait is mutatja. A Web böngésző jelszót tud generálni. A Szoftverek figyelmeztet, ha egy Flatpak alkalmazás támogatása megszűnt. A Bővítmények önálló alkalmazás lett, a Sushi fájlelőnézet pedig GTK4-re váltott.

A Lemezek alkalmazás GTK4-es változata és az érintőpad görgetési sebességének csúszkája nem került be ebbe a kiadásba.

## Mikor érhető el

A 2026. október 15-re várt Ubuntu 26.10 a GNOME 51-et hozza. Az Ubuntu 26.04 LTS a GNOME 50-en marad. A folyamatos kiadású disztribúciók hamarabb megkapják az új verziót. A részletek a [kiadási jegyzékben](https://release.gnome.org/51/) olvashatók.

## Mit jelent

A GNOME 51 fokozatos fejlesztést hozó kiadás, de több változás a mindennapi használatban is érezhető: kevesebb kiesett képkocka, akadálymentesítési lehetőségek és passkey a bejelentkezésnél. A passkey és a webes bejelentkezés abban is segít, hogy a GNOME könnyebben beilleszthető legyen a központilag kezelt céges környezetekbe, ahol a Windows és a macOS már évek óta kínál ilyet.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/09/gnome-51-released), 2026. szeptember 16.
