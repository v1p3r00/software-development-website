---
title: "C-Portify: otvorená súprava vymení starý hranatý port USB-B za USB-C"
description: "Malá doska od autora menom Pasi Lassila zapadne na miesto konektora USB-B. Podklady sú voľne dostupné, na výmenu však treba spájkovačku a trpezlivosť."
cover: "/images/library/lib-maker-arduino/cover.webp"
coverAlt: "Rozširujúce dosky naskladané na doske Arduino"
coverCredit: "Foto: Kushagra Keshari / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Multiple_shields_stacked_on_an_Arduino_board.jpg"
tags: [it-správy, maker, usb-c, open-hardware]
date: 2026-12-27 07:06
image: /articles/c-portify-usb-b-to-usb-c/share-sk.jpg
---

Veľa starších zariadení má stále USB-B, takmer štvorcový port známy z tlačiarní, zvukových kariet a vývojových dosiek. Otvorený projekt C-Portify ho nahrádza portom USB-C. Stojí za ním Pasi Lassila z Fínska. Podklady sú na GitHube, kde má projekt približne 400 hviezdičiek, a na komunitnom webe PCBWay je doska zverejnená od januára 2026.

Súprava je určená pre konektory USB-B, ktorých vývody prechádzajú cez dosku. Montuje sa na miesto pôvodného dielu, takže nič netrčí von ako pri redukcii.

## Čo súprava obsahuje

Návrh tvoria dve malé dosky. Hlavná má rozmery 15,3 x 16,3 mm a bežnú hrúbku 1,6 mm. Predný kryt s hrúbkou 1,2 mm zakrýva medzeru, ktorá by zostala po väčšom otvore pre USB-B. Kryt nie je povinný.

Na hlavnú dosku sa spájkujú iba tri súčiastky:

- jeden konektor USB-C
- dva rezistory s hodnotou 5,1 kiloohmu

Rezistory majú jasnú úlohu. Pri USB-C oznamujú nabíjačke alebo počítaču na druhej strane, že je pripojené zariadenie a žiada napájanie. Lacné výrobky, v ktorých chýbajú, často nefungujú s káblom, ktorý má USB-C na oboch koncoch.

## Ako prebieha výmena

Najprv zložíte samotnú súpravu. Začína sa konektorom a rezistormi, potom príde na rad predný kryt a spoje, ktoré držia obe dosky pokope.

Potom treba odspájkovať starý konektor USB-B a vyčistiť otvory od cínu. Návod odporúča prispájkovať novú dosku najprv len v jednom bočnom otvore. Polohu tak môžete skontrolovať a upraviť, kým dokončíte ostatné spoje. Doska má po stranách dva oblúky, ktoré môžete nechať alebo pri nedostatku miesta odrezať.

Pri takýchto opravách býva najťažšie vybrať starý konektor, pretože jeho kovové nožičky odvádzajú veľa tepla. Pri použití sily sa môže z dosky odtrhnúť medená vrstva.

## Kde ju získate

Dosky si môžete objednať v PCBWay alebo poslať výrobné súbory inému výrobcovi. V ponuke sú aj súpravy na zloženie a hotové kusy, ale iba v rámci EÚ a po dohode e-mailom. Cenu stránka na GitHube neuvádza.

Projekt má licenciu Creative Commons, na GitHube je uvedená CC BY-SA 4.0. Môžete ho upravovať a vlastnú verziu aj predávať, ak uvediete autorstvo a zachováte rovnaké podmienky.

## Čo to znamená pre vás

Nový port zariadenie nezrýchli, rýchlosť USB zostane rovnaká. Zmysel výmeny je v tom, že vám na všetko stačí jeden typ kábla.

V dokumentácii chýbajú elektrické limity aj zoznam vyskúšaných zariadení. Začnite preto s niečím lacným, pred zapojením skontrolujte skraty multimetrom a rátajte s tým, že otvorením môžete prísť o záruku. Ak nespájkujete, rovnaký problém bez rozoberania vyrieši kábel s koncovkami USB-B a USB-C.

Zdroje: [GitHub](https://github.com/1c3d1v3r/C-Portify), [PCBWay](https://www.pcbway.com/project/shareproject/C_Portify_USB_B_to_USB_C_conversion_kit_7428d869.html)
