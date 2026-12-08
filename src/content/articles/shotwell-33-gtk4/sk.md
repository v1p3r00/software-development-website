---
title: "Shotwell 33 je prvé stabilné vydanie správcu fotiek na GTK4"
description: "Prechod prišiel 14 rokov po tom, čo verzia 0.12.0 prešla na GTK3."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Obrazovka notebooku s terminálom, v ktorom beží aktualizácia Linuxu"
coverCredit: "Foto: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-správy, linux, open source, aplikácie]
date: 2026-09-13 23:45
---

Vyšiel Shotwell 33, prvá stabilná verzia správcu fotografií pre GNOME postavená na GTK4. Vďaka portu sa Shotwell dostal na aktuálnu verziu knižnice GNOME, hoci aplikácia vyzerá takmer rovnako ako predtým. Server OMG! Ubuntu o vydaní informoval 13. septembra 2026.

## Dlho očakávaný prechod

Práce na porte do GTK4 sa začali v roku 2025. Ide o prvý veľký prechod Shotwellu na novú knižnicu od roku 2012, keď verzia 0.12.0 prešla na GTK3. GTK3 stále funguje, ale nové funkcie GNOME a mnohé súčasné knižnice cielia na GTK4, takže zaostávanie časom sťažuje údržbu.

Vzhľadom je Shotwell 33 v podstate rovnaký ako verzia 32. Je to opak programu gThumb, ďalšej linuxovej aplikácie na fotografie, ktorej tohtoročný port do GTK4 a libadwaita vyzeral ako úplne nový program. Pri Shotwelli je prechod na GTK4 základom a podľa OMG! Ubuntu môže v neskoršom vydaní prísť aj rozsiahlejší redizajn v štýle libadwaita.

## Ďalšie zmeny

Okrem portu verzia 33 zlepšuje tlač, opravuje úniky pamäte a odstraňuje starý kód. Opravených je aj niekoľko chýb vrátane zvláštností panela nástrojov, problémov s rozostupmi v dialógoch a chýb rozpoznávania tvárí. Úplný zoznam je na [stránke vydania na GNOME GitLabe](https://gitlab.gnome.org/GNOME/shotwell/-/releases/33.0).

## Predvolená aplikácia na fotky v Ubuntu

Shotwell je od verzie 10.10 predvoleným správcom a editorom fotografií v Ubuntu pri štandardnej a rozšírenej inštalácii, nie však pri minimálnej. Keďže vydanie prišlo neskoro vo vývojovom cykle Ubuntu 26.10, zatiaľ nie je jasné, či sa verzia 33 dostane do 26.10 do jeho októbrového vydania.

## Ako ho získať

Kto chce novú verziu hneď, môže sledovať stránky na [Flathube](https://flathub.org/en-GB/apps/org.gnome.Shotwell) a v Snap Store, kde by sa aktualizácia mala čoskoro objaviť. Distribúcie ju pridajú cez svoje bežné repozitáre.

## Prečo je to dôležité

Mnohé základné linuxové aplikácie sú stále uprostred prechodu z GTK3 na GTK4. Každý port znižuje počet starých verzií knižnice, ktoré musia distribúcie udržiavať, a umožňuje aplikáciám využívať novšie funkcie, napríklad lepšie škálovanie a vykresľovanie. Pre používateľov Shotwellu je výsledok zatiaľ takmer neviditeľný, čo naznačuje, že prechod prebehol hladko.

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/09/shotwell-gtk4-port-released), 13. septembra 2026
