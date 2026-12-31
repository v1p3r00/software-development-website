---
title: "Prehliadač Ladybird s vlastným jadrom má alfa verziu pre Windows"
description: "Od verzie 2026.53.0 existuje natívne vydanie pre počítače x64. Tím upozorňuje na chyby a v otázke bezpečnosti nič nesľubuje."
cover: "/images/library/lib-keyboard-programmer/cover.webp"
coverAlt: "Klasická mechanická klávesnica IBM Model M"
coverCredit: "Foto: Wilfredo Rodríguez (Wilfredor) / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:IBM_Model_M_Spanish_layout_Keyboard.jpg"
tags: [it-správy, open-source, web]
date: 2026-12-31 07:39
image: /articles/ladybird-browser-windows/share-sk.jpg
---

Prehliadač Ladybird je dostupný aj pre Windows. Zakladateľ projektu Andreas Kling 30. decembra 2026 oznámil, že alfa verzia funguje v systéme Microsoftu od vydania 2026.53.0. Doteraz existovali testovacie verzie iba pre Linux a macOS.

Ladybird patrí k hŕstke prehliadačov, ktoré nestoja na jadre od Googlu, Applu ani Mozilly. Zobrazovanie stránok a spúšťanie skriptov zabezpečuje vlastný kód tímu. Vydanie pre Windows malo podľa Klinga prísť oveľa neskôr, no žiadalo oň toľko používateľov, že ho tím uprednostnil.

## Natívny program pre Windows

Verzia pre Windows používa rovnaké jadro ako vydania pre macOS a Linux a beží ako natívny program. Oznámenie uvádza, čo je systému prispôsobené:

- stránky sa vykresľujú cez Direct3D, grafické rozhranie Windowsu
- video dekóduje grafický čip
- webový obsah beží v sandboxe, teda oddelene od zvyšku počítača
- kontrola pravopisu a ovládanie médií využívajú služby zabudované vo Windowse
- prehliadač vie sám sťahovať a inštalovať nové verzie

Na stiahnutie je iba vydanie pre počítače x64, teda so 64-bitovými procesormi Intel alebo AMD. O verzii pre notebooky s Windowsom a čipmi Arm sa oznámenie nezmieňuje. Neuvádza ani najstaršiu podporovanú verziu Windowsu.

## Najmladšia z troch verzií

Podľa Klinga treba „počítať s nejakými chybami“. Verzia pre Windows je z trojice najmladšia, takže môže mať aj chyby, ktoré sa na macOS a Linuxe neobjavujú.

Rovnako otvorené je upozornenie k bezpečnosti: „v alfa verzii nedávame žiadne sľuby o bezpečnosti“. Sandbox znižuje riziko zo škodlivých stránok, tím však netvrdí, že je prehliadač bezpečný na každodenné používanie.

Nefunkčné stránky sa dajú nahlásiť priamo z prehliadača. Po páde si používateľ môže hlásenie najprv prečítať a až potom sa rozhodnúť, či ho odošle. Hlásenia z prvého mesiaca alfa verzie podľa tímu pomohli opraviť veľa problémov.

## Mesiac po prvej alfa verzii

Ladybird sa po štyroch rokoch vývoja [dostal do fázy alfa v novembri 2026](/sk/articles/ladybird-browser-alpha/). Vtedajšie vydanie malo karty, záložky, históriu a zabudované blokovanie obsahu, chýbali mu však rozšírenia aj import z iných prehliadačov. Niektoré stránky nefungovali.

Projekt financujú sponzori a darcovia, vďaka čomu sa mu tím môže venovať na plný úväzok. Takmer všetky ostatné prehliadače používajú jedno z troch jadier: Blink od Googlu, WebKit od Applu alebo Gecko od Mozilly. Weby sa zvyčajne testujú práve v nich, a tak si nové jadro musí poradiť aj so stránkami, ktoré v ňom ešte nikto neskúšal.

## Čo to znamená pre vašu firmu

Ladybird zatiaľ nie je prehliadač na prácu. Ak však máte firemný web, oplatí sa o ňom vedieť a vo Windowse sa teraz skúša oveľa ľahšie.

- **Neprihlasujte sa v ňom do dôležitých účtov.** Bankovníctvo, e-mail a firemné systémy nechajte v prehliadači s plnou bezpečnostnou podporou.
- **Pozrite si v ňom svoj web.** Ak sa stránka rozpadne, najprv overte, či váš kód nezávisí od správania, ktoré má iba Chrome. Oprava môže pomôcť aj návštevníkom s Firefoxom a Safari.
- **Nahláste, čo nefunguje.** Zrozumiteľné hlásenie vývojárom veľmi pomôže.
- **Použite náhradný alebo virtuálny počítač.** Alfa program tak zostane mimo vašich pracovných súborov.

Zdroj: [Ladybird](https://ladybird.org/posts/windows-alpha/), [gHacks](https://www.ghacks.net/2026/11/27/ladybird-browser-enters-alpha-bringing-a-fourth-independent-engine-to-the-web/)
