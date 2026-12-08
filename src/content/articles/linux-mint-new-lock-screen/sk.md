---
title: "Linux Mint ukázal novú uzamknutú obrazovku Cinnamon"
description: "Zobrazí batériu, ovládanie médií aj upozornenia."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Obrazovka notebooku s terminálom, v ktorom beží aktualizácia Linuxu"
coverCredit: "Foto: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-správy, linux, distribúcie]
date: 2026-03-04 19:15
---

Linux Mint ukázal prepracovanú uzamknutú obrazovku a šetrič obrazovky pre prostredie Cinnamon, ktoré sú zabudované priamo do Cinnamonu a fungujú aj na Waylande. Vedenie projektu (Clement Lefebvre) o práci informovalo vo februárových mesačných novinkách zverejnených 4. marca 2026 a OMG! Ubuntu návrhy predstavil v ten istý deň.

## Čo nová uzamknutá obrazovka ukazuje

Podľa návrhov nová uzamknutá obrazovka zobrazuje stav batérie, čas a dátum, ovládanie prehrávača médií a počet neprečítaných upozornení. Z uzamknutej obrazovky sa dá zapnúť klávesnica na obrazovke, odomknúť odtlačkom prsta a otvoriť prepínanie používateľov.

## Prečo ju prerobili

Doteraz zamykanie v Cinnamone zabezpečoval samostatný balík cinnamon-screensaver, ktorý bežal ako vlastný proces. Bol napísaný v Pythone a C, používal GTK a bol navrhnutý pre Xorg. Podľa blogu Mintu nový šetrič už nie je samostatný proces, ale všetko rieši priamo samotný Cinnamon. Používa teda rovnakú sadu nástrojov a prvkov rozhrania ako zvyšok prostredia, s natívnym vzhľadom a plynulejším prechodom medzi plochou a uzamknutou obrazovkou. Tím sa tým zbaví aj kódu zdedeného z čias GNOME 2.

Starý šetrič na Waylande nefungoval. Podľa príspevku bude vďaka novému šetriču ďalšie vydanie Cinnamonu kompatibilné s Waylandom. Linux Mint sa naďalej predvolene spúšťa v relácii Xorg a blog zdôraznil, že prechod predvoleného nastavenia na Wayland je samostatná otázka. Podľa OMG! Ubuntu chce vedenie projektu túto možnosť nechať otvorenú, no bez zhonu.

## Bezpečnosť na prvom mieste

Tím opravil dlhodobú chybu, pri ktorej sa po prebudení alebo otvorení veka notebooku mohla na okamih ukázať relácia ešte pred uzamknutou obrazovkou. Príčinou bol problém s vykresľovaním, keď úspora energie vypne obrazovku a Xorg nevykreslí snímky. Oprava sa týka nového šetriča a bola spätne prenesená aj do starého. Samostatný proces naďalej skryje obrazovku, ak šetrič spadne, takže relácia zostane uzamknutá. Novú uzamknutú obrazovku otestujú v reláciách Xorg aj Wayland, aby odhalili okrajové prípady, ktoré by mohli odkryť obsah obrazovky.

Blog o šetričoch obrazovky uvádza, že musia dobre vyzerať, dobre fungovať a za žiadnych okolností nesmú zlyhať pri ochrane súkromia používateľa.

## Kedy príde

Ďalšie vydanie Cinnamonu prinesie nový šetrič s rovnakými nastaveniami a starý ponechá ako záložný. Vydanie po ňom starý šetrič vypustí a zjednoduší, kedy a ako sa obrazovka zamyká. K používateľom sa nová uzamknutá obrazovka dostane v Linux Mint 23, ktorý má vyjsť neskôr v roku 2026 na základe Ubuntu 26.04 LTS, a v ďalších distribúciách, ktoré nový Cinnamon zabalia.
Písali o tom aj: [The Linux Mint Blog](https://blog.linuxmint.com/?p=5010)

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/03/linux-mint-cinnamon-lock-screen-screensaver), 4. marca 2026
