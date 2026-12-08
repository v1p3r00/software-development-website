---
title: "Linux 7.5 predvolene zapne grafiku Intel Nova Lake P"
description: "Grafika Xe3P už nebude potrebovať voľbu force_probe, podobne ako Nova Lake S od Linuxu 7.3."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Obrazovka notebooku s terminálom, v ktorom beží aktualizácia Linuxu"
coverCredit: "Foto: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-správy, linux, jadro, hardvér]
date: 2026-12-04 20:45
---

Linux 7.5 predvolene zapne integrovanú grafiku procesorov Intel Nova Lake P bez ďalšej voľby jadra, ktorú experimentálny hardvér zvyčajne potrebuje. Záplata v tohtocyklovej žiadosti drm-xe-next odstraňuje pre tieto čipy požiadavku force_probe. Phoronix o tom informoval 4. decembra 2026 v článku s podpisom Michael Larabel.

## Čo znamená force_probe

Keď Intel pridáva podporu nového GPU do svojich linuxových ovládačov, kód zvyčajne prichádza mesiace pred uvedením hardvéru. Aby nevznikali problémy na systémoch, kde je podpora ešte neúplná, ovládač sa k novému GPU nepripojí, pokiaľ používateľ pri štarte nezadá voľbu force_probe. Odstránenie tejto požiadavky signalizuje, že vývojári Intelu považujú podporu za pripravenú pre bežných používateľov.

Správa záplaty pre Nova Lake P uvádza, že grafika je dosť stabilná na to, aby sa požiadavka force_probe mohla zrušiť.

## Nova Lake P a Xe3P

Nova Lake P je mobilná verzia procesorov Intel Core Ultra Series 4. Jej integrovaná grafika používa architektúru Xe3P a ovláda ju novší ovládač jadra Xe, nie starší i915. Linux 7.3 urobil rovnakú zmenu pre desktopové čipy Nova Lake S a varianty U, H a HX, takže 7.5 dokončí predvolenú podporu hlavných členov rodiny.

Intel už Core Ultra Series 4 avizuje ako produkty, ktoré prídu čoskoro, a čipy by mali debutovať v januári na CES. Ak Linux 7.5 vyjde podľa bežného harmonogramu, notebooky s Nova Lake P budú mať funkčnú grafiku v distribúciách s týmto alebo novším jadrom.

## Ďalšie zmeny v žiadosti

Žiadosť drm-xe-next prináša aj ďalšie obchádzky a opravy pre grafiku Intel. Samostatná žiadosť drm-intel-gt-next pridáva opravy a vylepšenia najmä pri alokácii veľkých objektov a správe foliov, teda jednotiek pamäťových stránok v jadre.

## Prečo na tom záleží

Pre používateľov Linuxu je skorá a predvolene zapnutá podpora tým, čo robí nový notebook použiteľným hneď po vybalení. V minulosti museli majitelia nových počítačov s Intelom niekedy čakať na aktualizácie jadra alebo pridávať voľby pri štarte, aby grafika fungovala. Keďže Nova Lake P bude v 7.5 povolená predvolene, distribúcie, ktoré pravidelne aktualizujú jadro, napríklad Fedora a Arch Linux, by mali čipy podporovať okolo ich uvedenia, a dlhodobé vydania sa pridajú, keď prevezmú novšie jadrá.

Zdroj: [Phoronix](https://www.phoronix.com/news/Nova-Lake-P-Xe3P-Stable-7.5), 4. decembra 2026
