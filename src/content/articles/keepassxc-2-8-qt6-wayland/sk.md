---
title: "KeePassXC 2.8 prechádza na Qt6 a automaticky píše aj na Waylande"
description: "Správca hesiel pridáva aj odomknutie odtlačkom prsta."
cover: "/images/library/lib-open-source-hackathon/cover.webp"
coverAlt: "Vývojári pracujú na notebookoch na hackathone"
coverCredit: "Foto: Vmuru / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Junction_2015.jpg"
tags: [it-správy, linux, bezpečnosť, open source]
date: 2026-10-22 20:45
---

Dňa 21. októbra 2026 vyšiel KeePassXC 2.8.0, veľká aktualizácia správcu hesiel s otvoreným zdrojovým kódom. Rozhranie teraz používa Qt6, automatické vypĺňanie konečne funguje na Waylande a nová funkcia Quick Unlock umožňuje na Linuxe prihlásenie odtlačkom prsta. OMG! Ubuntu o vydaní písal o deň neskôr a označil novinky za dlho očakávané.

## Automatické vypĺňanie na Waylande

Automatické vypĺňanie (auto-type) zadáva používateľské meno a heslo do inej aplikácie simulovaním stlačení kláves. Patrí medzi najpoužívanejšie funkcie KeePassXC, no na Linuxe doteraz fungovalo len pod X11. Wayland, ktorý je dnes predvoleným zobrazovacím systémom väčšiny distribúcií, z bezpečnostných dôvodov oddeľuje aplikácie od seba, takže jedna nemôže jednoducho posielať stlačenia kláves druhej. Podľa OMG! Ubuntu preto nešlo o jednoduché doplnenie.

KeePassXC 2.8 to rieši cez XDG Desktop Portals, štandardný spôsob, akým aplikácie na Waylande žiadajú systém o ďalšie oprávnenia. Verzia AppImage tam, kde je to možné, používa `systemd-run`, aby automatické vypĺňanie fungovalo v GNOME aj KDE.

## Qt6 a odomknutie odtlačkom

Hlavné rozhranie bolo prenesené z Qt5 na Qt6. Podľa OMG! Ubuntu sa vzhľad a správanie KeePassXC dramaticky nemení, hoci na obrazovkách s vysokým rozlíšením môže byť text ostrejší.

Quick Unlock umožňuje odomknúť databázu odtlačkom prsta cez PolKit, takže hlavné heslo netreba zadávať v každej relácii.

## Ďalšie zmeny

- otváranie databáz zo vzdialených umiestnení, napríklad WebDAV
- experimentálny AppImage pre systémy Arm64 (Aarch64)
- nastaviteľné klávesové skratky
- generovanie kľúčov SSH typu RSA, ECDSA a Ed25519
- import z Proton Pass teraz zvláda aj záznamy Wi-Fi a kľúče SSH
- oprava zamŕzania na systémoch s menej ako dvoma jadrami procesora

Vydanie obsahuje aj ďalšie opravy chýb a bezpečnostné záplaty, ktoré uvádza [oznámenie o vydaní](https://keepassxc.org/blog/2026-10-21-2.8.0-released/).

## Inštalácia

KeePassXC je dostupný z oficiálnej stránky na stiahnutie, z PPA projektu pre Ubuntu a z Flathubu, pričom tím podľa vlastných slov plne podporuje zostavy z PPA a Flathubu. Tím udržiava aj balík Snap, no plne ho nepodporuje a kvôli izolácii odporúča Flatpak.

Pre používateľov Linuxu, ktorí prešli na Wayland, bolo automatické vypĺňanie často hlavným dôvodom ponechať si reláciu X11. S verziou 2.8 tento dôvod zmizol.

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/10/keepassxc-2-8-auto-type-wayland), 22. októbra 2026
