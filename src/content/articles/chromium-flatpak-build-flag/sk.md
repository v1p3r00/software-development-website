---
title: "Chromium dostal prepínač na zostavenie balíkov Flatpak"
description: "Tom Anderson z Google pridal voľbu enable_flatpak, ktorá je predvolene vypnutá."
cover: "/images/library/lib-open-source-hackathon/cover.webp"
coverAlt: "Vývojári pracujú na notebookoch na hackathone"
coverCredit: "Foto: Vmuru / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Junction_2015.jpg"
tags: [it-správy, linux, open source, web]
date: 2026-08-28 02:15
---

Chromium, open-source základ prehliadača Google Chrome, získal možnosť zostavovať balíky Flatpak. Nový prepínač kompilácie enable_flatpak vytvorí namiesto obvyklých balíkov .deb alebo .rpm súbor .flatpak. Server OMG! Ubuntu o zmene informoval 28. augusta 2026 s odvolaním na Phoronix.

## Čo zmena robí

Commit od Toma Andersona z Googlu pridáva baliace skripty a prepínač enable_flatpak, ktorý je predvolene vypnutý. Keď je zapnutý, kompilácia vynechá aj súbory, ktoré Flatpak rieši sám, napríklad symbolické odkazy a súbory pracovnej plochy. Výsledné balíky dostanú ID aplikácie org.chromium.Chromium pre Chromium a com.google.Chrome pre zostavy Chrome. Zmena je v [systéme revízií kódu Chromium](https://chromium-review.googlesource.com/c/chromium/src/+/8274810).

## Nie je to sľub oficiálnych Flatpakov

Správa ku commitu jasne uvádza, že nejde o záväzok oficiálne podporovať balíky Flatpak. Uvedenými cieľmi sú uľahčiť testovanie obmedzených konfigurácií sandboxu a zlepšiť podporu portálov XDG. Aplikácie Flatpak bežia v sandboxe a cez tieto portály sa pomocou dialógov schválených používateľom dostávajú k súborom, kamere, zdieľaniu obrazovky a ďalším funkciám systému. Chrome má vlastný sandbox a tieto dva systémy spolu nie vždy dobre fungovali, takže možnosť zostaviť a testovať balíky Flatpak priamo v projekte pomôže vývojárom takéto problémy nájsť a opraviť.

## Súčasný stav

Na Flathube už existujú neoficiálne Flatpaky Chromium a Chrome. Udržiavajú ich nezávisle dobrovoľníci, ktorí ich zostavujú zo zdrojového kódu alebo prebaľujú, nie infraštruktúra Googlu. OMG! Ubuntu považuje za nepravdepodobné, že by Google sám zverejnil Chrome na Flathube, z rovnakého dôvodu, pre ktorý nie je ani v Snap Store: Google nechce, aby infraštruktúra tretej strany spomaľovala jeho aktualizácie, ktoré sú pre bezpečnosť prehliadača dôležité.

## Prečo je to dôležité

Flatpak sa stal najrozšírenejším spôsobom distribúcie desktopových aplikácií naprieč linuxovými distribúciami. Lepšia podpora portálov v Chromiu by pomohla každému prehliadaču založenému na Chromiu, ktorý sa šíri ako Flatpak, vrátane Brave, Microsoft Edge a existujúcich komunitných balíkov. Prehliadače v sandboxe by tiež lepšie fungovali s výberom súborov, zdieľaním obrazovky vo Waylande a ďalšími funkciami, ktoré dnes často robia problémy. Aj bez oficiálnych balíkov je testovanie zostáv Flatpak priamo v projekte krokom k menšiemu počtu chýb prehliadača špecifických pre Linux.

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/08/chromium-adds-flatpak-packaging-support), 28. augusta 2026
