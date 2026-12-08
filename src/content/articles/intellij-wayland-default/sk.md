---
title: "IntelliJ 2026.1 používa predvolene natívny Wayland"
description: "JetBrains na Linuxe opúšťa v IDE XWayland."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Stolný počítač so systémom Ubuntu Linux"
coverCredit: "Foto: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-správy, linux, vývojárske nástroje, Wayland]
date: 2026-02-04 18:45
---

JetBrains bude od verzie 2026.1 predvolene spúšťať svoje vývojové prostredia založené na IntelliJ natívne na Waylande. OMG! Ubuntu o zmene informoval 4. februára 2026. Týka sa IntelliJ IDEA, PyCharm, WebStorm a ďalších IDE postavených na platforme IntelliJ, keď bežia na linuxovom desktope s Waylandom.

## Čo sa mení

Doteraz tieto IDE bežali na Waylande cez XWayland, vrstvu kompatibility pre staršie aplikácie pre X11. Od verzie 2026.1 používa JetBrains Runtime nové nastavenie „auto“ pre okenný toolkit. Podľa blogu platformy JetBrains spúšťač odovzdá parameter `-Dawt.toolkit.name=auto`, ktorý použije natívny toolkit pre Wayland, ak sa podarí pripojiť k displeju Waylandu, a inak sa vráti k toolkitu pre X11. Na desktopoch bez Waylandu sa nič nemení. Zmena prichádza najprv v zostavách programu Early Access 2026.1.

JetBrains prvýkrát ukázal natívnu podporu Waylandu ako ukážku v roku 2024. Odvtedy pracoval na stabilite, presúvaní myšou a podpore metód vstupu. Predvolené zapnutie má podnietiť viac používateľov Linuxu, aby tento režim vyskúšali a nahlásili problémy.

## Známe obmedzenia

Podľa JetBrains sa Wayland od X11 v niekoľkých technických ohľadoch zásadne líši. Pod Waylandom o umiestnení okien rozhoduje desktop, nie aplikácia. Niektoré okná a dialógy, napríklad Project Structure, preto nemusia byť vycentrované alebo sa nemusia otvoriť na predchádzajúcom mieste. Úvodná obrazovka pri štarte zmizla, lebo ju nemožno spoľahlivo vycentrovať. Niektoré vyskakovacie okná, napríklad Search Everywhere, sa nedajú presunúť mimo hlavné okno a rámy okien nemusia úplne zodpovedať téme desktopu. Režim Remote Development zatiaľ na natívny Wayland automaticky neprechádza.

## Ako sa vrátiť

Kto narazí na problémy, môže sa vrátiť k backendu pre X11. V IDE treba otvoriť Help, potom Edit Custom VM Options, pridať riadok `-Dawt.toolkit.name=XToolkit` a reštartovať program.

Písali o tom aj: [JetBrains Platform Blog](https://blog.jetbrains.com/platform/2026/02/wayland-by-default-in-2026-1-eap/)

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/02/intellij-native-wayland-support-2026-1), 4. februára 2026
