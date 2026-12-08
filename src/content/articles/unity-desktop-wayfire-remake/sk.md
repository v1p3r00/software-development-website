---
title: "Starú plochu Unity z Ubuntu prerobili na Wayfire a libadwaita"
description: "Člen komunity Muqtxdir ukázal experiment vo videu."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Obrazovka notebooku s terminálom, v ktorom beží aktualizácia Linuxu"
coverCredit: "Foto: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-správy, linux, desktop, open source]
date: 2026-05-07 01:45
---

V komunite Ubuntu vzniká prestavba vzhľadu Unity, bývalého desktopového prostredia Ubuntu, na kompozitore Wayfire pre Wayland. OMG! Ubuntu o projekte informoval 6. mája 2026. Ukážkové video zobrazuje funkčný spúšťač, dok a horný panel, ktoré jednoznačne pripomínajú Unity a sú postavené na moderných nástrojoch GTK4.

## Kto za tým stojí

Za prácou stojí prezývka Muqtxdir, spojená s údržbou témy Yaru v Ubuntu a s príspevkami do Vanilla OS. Projekt je opísaný ako prestavba rozhrania Unity z Ubuntu v relácii Wayfire pomocou gtk4-layer-shell a prvkov libadwaita. V praxi to znamená, že panely a spúšťač sú samostatné programy v GTK4, ktoré sa cez gtk4-layer-shell umiestňujú na obrazovku v relácii Wayland a na ovládacie prvky používajú libadwaita.

## Ako to vyzerá

V ukážke spúšťač, dok aj panel zjavne vychádzajú z Unity. Podľa OMG! Ubuntu je výsledok Unity v duchu, aj keď nie v každom detaile, s plochejším vzhľadom a výrazným rozmazaním pozadia. Niektoré zaseknutia vo videu sú podľa správy spôsobené spracovaním záznamu.

## Nie oficiálne oživenie

OMG! Ubuntu zdôrazňuje, že nejde o formálny pokus vrátiť Unity. Neexistuje server na Discorde, verejný repozitár Git ani plán vývoja a chýba aj návod na vyskúšanie. Zatiaľ ide o ukážku toho, čo je so súčasnými nástrojmi možné.

## Súvislosti

Unity bolo predvoleným prostredím Ubuntu od roku 2011, kým Canonical v Ubuntu 17.10 neprešiel na GNOME. Bežalo na X11 a správcovi okien Compiz a na Wayland nebolo nikdy prenesené. Komunitná edícia Ubuntu Unity udržiava klasický desktop pri živote ako oficiálny variant Ubuntu.

Wayfire je kompozitor pre Wayland známy efektmi v štýle Compizu, preto je prirodzeným základom na obnovu desktopu, ktorý vyrástol na Compize. Panely postavené na layer shell sú aj základom mnohých novších desktopov pre Wayland. Ak projekt porastie, fanúšikovia Unity by mohli dostať známe rozloženie vo verzii pre Wayland, ktorý dnes väčšina veľkých distribúcií používa predvolene.

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/05/ubuntu-unity-desktop-wayfire-recreation), 7. mája 2026
