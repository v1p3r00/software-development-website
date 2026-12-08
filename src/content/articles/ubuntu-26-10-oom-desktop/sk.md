---
title: "Ubuntu 26.10 chráni reláciu pracovnej plochy pri nedostatku pamäte"
description: "Karta prehliadača, ktorá sa vymkne kontrole, už menej pravdepodobne zhodí celú reláciu."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Obrazovka notebooku s terminálom, v ktorom beží aktualizácia Linuxu"
coverCredit: "Foto: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-správy, linux, distribúcie, jadro]
date: 2026-09-20 21:15
---

Ubuntu 26.10 mení správanie systému pri nedostatku pamäte, aby aplikácia, ktorá sa vymkne kontrole, s menšou pravdepodobnosťou zhodila celú reláciu pracovnej plochy. Zmeny opisuje príspevok Jeana-Baptista Lallementa z Canonicalu na fóre Ubuntu Discourse z 18. septembra 2026 a server OMG! Ubuntu o nich informoval 20. septembra.

## Problém

Keď v Linuxe dôjde pamäť, OOM killer jadra (out of memory) vyberie proces, ktorý ukončí. Rozhoduje podľa takzvaného OOM skóre. Na ploche Ubuntu mali mnohé aplikácie a základné služby plochy rovnaké skóre. V praxi to znamenalo, že jadro mohlo ukončiť GNOME Shell a s ním celú reláciu namiesto karty prehliadača, ktorá spotrebovala všetku pamäť. Problém so spoločným prioritným skóre, ktoré nastavuje dbus, sleduje chybové hlásenie na Launchpade.

## Čo sa mení

V balíku ubuntu-settings vývojovej verzie 26.10 sú dve zmeny. Prvou je, že kritické služby plochy dostávajú nižšie OOM skóre, takže ich OOM killer jadra vyberie s menšou pravdepodobnosťou. Aplikácie a služby na pozadí si ponechávajú vyššie predvolené skóre, takže prídu na rad skôr.

Druhou je, že systemd-oomd, démon sledujúci tlak na pamäť, už neukončuje celú používateľskú reláciu. Podľa príspevku na fóre je toto automatické ukončenie vypnuté.

## Prvý krok

Príspevok jasne hovorí aj o obmedzeniach. Cieľom je podľa neho jednoducho zachovať reláciu plochy, kde sa dá, a ide len o prvý krok, po ktorom Ubuntu nebude voči nedostatku pamäte imúnne. Na ďalšie vydania sa plánujú podrobnejšie pravidlá OOM pre jednotlivé služby plochy a aplikácie.

## Načasovanie

Zmeny prichádzajú včas pre betaverziu Ubuntu 26.10, ktorá má vyjsť 24. septembra 2026, a finálne vydanie 15. októbra 2026. Kto pri nedostatku pamäte zaznamená neočakávané správanie, môže ho nahlásiť vo [vlákne na Discourse](https://discourse.ubuntu.com/t/improving-ubuntu-desktop-stability-under-memory-pressure/87945).

## Prečo je to dôležité

Strata celej relácie so všetkými otvorenými oknami a neuloženými dokumentmi patrí k najhorším veciam, aké sa na ploche môžu stať. Strata jednej karty prehliadača je oveľa menší problém. To, aby systém vybral správny proces, je malá zmena nastavenia s veľkým vplyvom na každodennú spoľahlivosť, najmä na počítačoch s 8 GB pamäte alebo menej.

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/09/ubuntu-memory-oomd-changes), 20. septembra 2026
