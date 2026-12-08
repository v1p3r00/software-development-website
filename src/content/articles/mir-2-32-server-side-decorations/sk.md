---
title: "Mir 2.32 umožňuje upraviť dekorácie okien na strane servera"
description: "Knižnica Canonicalu na tvorbu shellov pre Wayland vyšla vo štvrtok."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Obrazovka notebooku s terminálom, v ktorom beží aktualizácia Linuxu"
coverCredit: "Foto: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-správy, linux, desktop]
date: 2026-12-04 17:45
---

Canonical 3. decembra 2026 vydal verziu 2.32.0 knižnice Mir, na ktorej sa stavajú kompozitory pre Wayland. Hlavnou novinkou je, že shelly môžu meniť vzhľad okenných dekorácií, ktoré Mir kreslí na strane servera, bez toho, aby ich museli vytvárať nanovo. Vydanie prináša aj softvérovú cestu vykresľovania, ktorá nezávisí od OpenGL.

## Zmena dekorácií na mieste

Mir dokáže sám kresliť titulkové lišty a okraje, takže to aplikácie robiť nemusia. Doteraz si zmena ich vzhľadu vyžadovala nové vytvorenie ich plôch. Mir 2.32 pridáva volanie `Decoration::restyle()`, ktorým kompozitor zmení farby a rozloženie existujúcich dekorácií priamo. Podľa Linux Compatible tak zmizne blikanie okrajov na oknách, ktoré nie sú v popredí. Autorom zmeny je Alan Griffiths.

Tlačidlá titulkovej lišty môžu po odstránení samostatného nastavenia preberať farby z lišty. Dlhé názvy okien sa skracujú tromi bodkami v strede, takže nezasahujú pod ovládacie tlačidlá. Zaoblené rohy sú obmedzené na polovicu šírky okraja a platia už len pre okná v bežnej veľkosti.

## Vykresľovanie bez OpenGL

Druhou veľkou novinkou je poskytovateľ vykresľovania, ktorý namiesto OpenGL používa hardvérový blitting. Ak Mir blitter nevytvorí, pri štarte nezlyhá, ale prejde na bežné kompozitovanie cez GL. Linux Compatible to označuje za krok k menšej závislosti od jedného vykresľovacieho backendu.

V knižnici miroil, na ktorej iné projekty stavajú shelly, teraz `dispatch_input_event()` prenáša aj udalosti klávesnice. Nový `BasicTextInputHub` umožňuje kompozitorom priamy prístup k metódam vstupu.

## Menšie opravy

Vyskakovacie okná zostávajú v oblasti aplikácie a ukážkovým terminálom je teraz ptyxis. Vnorené relácie Waylandu opakujú prerušené systémové volania. Opravená bola aj chyba LED diód klávesnice a chyba v hlásení chýb.

Vydanie obsahuje 210 commitov od 20 prispievateľov od verzie 2.31.0 zo 4. novembra. Canonical neuvádza žiadne nekompatibilné zmeny ani zastarané funkcie. Linux Compatible upozorňuje, že tentoraz nevyšlo zhrnutie ABI, takže tvorcovia balíkov majú zmeny verzií knižníc overiť v zdrojovom kóde.

Mir beží v Ubuntu Frame a ďalších kioskových a vstavaných systémoch a stavia na ňom aj niekoľko desktopových shellov. Od Mir 2.30 zo septembra je Rust povinnou závislosťou pri zostavení.

Písali o tom aj [Linux Compatible](https://www.linuxcompatible.org/story/mir-2320-releases-software-blitter-rendering-and-customizable-window-decorations/).

Zdroj: [Phoronix](https://www.phoronix.com/news/Mir-2.32-Released), 4. decembra 2026
