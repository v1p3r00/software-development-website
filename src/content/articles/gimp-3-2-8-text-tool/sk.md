---
title: "GIMP 3.2.8 zlepšuje text písaný sprava doľava"
description: "Je to štvrtá údržbová verzia série 3.2."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Stolný počítač so systémom Ubuntu Linux"
coverCredit: "Foto: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-správy, linux, kreatívne nástroje, open source]
date: 2026-11-04 00:15
---

Tím GIMP vydal GIMP 3.2.8, údržbovú aktualizáciu, ktorá zlepšuje textový nástroj pre jazyky písané sprava doľava a opravuje dlhý zoznam menších problémov. Vydanie bolo ohlásené 2. novembra 2026 a nasledujúci deň o ňom informoval web OMG! Ubuntu v článku s podpisom Joey Sneddon. Podľa zhrnutia v článku nové lesklé funkcie neprichádzajú, hlavný dôraz je na opravách a dolaďovaní.

## Lepší text sprava doľava

Najväčšia zmena pre používateľov je v textovom nástroji. Zlepšila sa podpora jazykov písaných sprava doľava, napríklad arabčiny a hebrejčiny. Šípky sa teraz v texte pohybujú očakávaným smerom a textový editor na plátne zobrazuje ikony smeru písma.

Ak smer nie je nastavený, GIMP ho vyberie pomocou obojsmerného algoritmu Unicode podľa prvého napísaného znaku. Kto začne písať po hebrejsky, dostane text sprava doľava bez zmeny nastavení.

## Menšie opravy

Zvyšok vydania tvoria menšie vylepšenia:

- dialógové okná sa otvárajú na lepších miestach
- okno Predvoľby sa načítava rýchlejšie
- filter Add Border vie vytvoriť farebné polopriehľadné okraje
- pri pridávaní prepojeného súboru vrstvy sa už nedá kliknúť na OK, kým sa súbor nenačíta, tlačidlo Zrušiť zostáva dostupné
- veľké prechody s rozmerom okolo 6000 pixelov sa ukladajú do vyrovnávacej pamäte a animácia výberu typu pochodujúce mravce je úspornejšia
- načítanie HEIF bolo upravené tak, aby zvládlo väčšie obrázky
- opravy pre macOS a Windows sa týkajú zladenia tém, tlače a správania okien
- viaceré knižnice dodávané s GIMP dostali bezpečnostné aktualizácie

Pre vývojárov projekt pridal sadu testov grafického rozhrania, ktorá má zachytiť regresie rozhrania počas vývoja. Tím sľubuje, že podrobnosti zverejní neskôr.

## Kde je séria

GIMP 3.2 vyšiel v marci 2026 ako druhé funkčné vydanie série GIMP 3. Verzia 3.2.8 je jeho štvrtou údržbovou aktualizáciou po septembrovej 3.2.6. Takéto pravidelné opravné vydania sú súčasťou snahy tímu vydávať menšie aktualizácie častejšie namiesto čakania celé roky medzi verziami, ako to bolo pred GIMP 3.0.

## Ako ho získať

GIMP 3.2.8 je dostupný ako AppImage pre Linux a ako inštalátory pre Windows a macOS, všetko pre 64-bitové procesory Intel alebo AMD a 64-bitové ARM. Dá sa nainštalovať aj z Flathubu, Snap Store a Microsoft Store. Kto GIMP nainštaloval z niektorého z týchto obchodov, dostane aktualizáciu tam.

Pre tých, ktorí pracujú s písmami písanými sprava doľava, sa oplatí toto vydanie nainštalovať. Pre ostatných je to bežné, ale vítané doladenie.

Písali o tom aj [GIMP](https://www.gimp.org/news/2026/11/02/gimp-3-2-8-released/).

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/11/gimp-3-2-8-brings-bug-fixes-fixes-fixes), 3. novembra 2026
