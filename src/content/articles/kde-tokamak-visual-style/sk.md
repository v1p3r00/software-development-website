---
title: "Tokamak je návrh úplne nového vzhľadu pre pracovnú plochu KDE Plasma"
description: "Tokamak mení okná, ikony aj animácie a dá sa vyskúšať cez testovací obraz ISO. Ide o osobný návrh, ktorý projekt KDE zatiaľ oficiálne nedostal."
cover: "/images/library/lib-creative-drawing-tablet/cover.webp"
coverAlt: "Ilustrátor kreslí na perovom displeji"
coverCredit: "Foto: David Revoy / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Penciling_on_Wacom_Cintiq_13HD_by_David_Revoy.jpg"
tags: [it-správy, linux, kde]
date: 2026-12-26 07:10
image: /articles/kde-tokamak-visual-style/share-sk.jpg
---

Na blogu The Libre News vyšiel návrh nového vzhľadu pre pracovnú plochu Plasma a aplikácie KDE. Pod štýlom s názvom Tokamak je podpísaný vývojár a dizajnér KDE Niccolò Venerandi. Návrh zahŕňa povrchy, ikony aj animácie a každý si ho môže vyskúšať cez testovací obraz ISO. Phoronix o ňom informoval 24. decembra.

Venerandi zdôrazňuje, že ide o osobný návrh, nie o rozhodnutie alebo plán projektu KDE. Do KDE zatiaľ nebolo nič odoslané.

## Štyri materiály

Dizajn tvoria štyri druhy povrchov a každý má svoju úlohu:

- **Pastel** je nepriehľadný a jemne zafarbený podľa tapety. Používa sa na to, čo zostáva na obrazovke, napríklad na pozadie obsahu a bočné panely.
- **Frost** je mierne priesvitný a rozmazaný. Majú ho ponuky, oznámenia, bubliny s nápoveďou, dialógové okná, panel a záhlavia.
- **Glaze** patrí prvkom, na ktoré sa kliká, teda tlačidlám, kartám a položkám zoznamov. Svetlo naň dopadá od ukazovateľa myši a povrch reaguje už na jeho priblíženie.
- **Veil** rozmaže a odfarbí to, čo je pod aktívnym oknom, ponukami alebo vyhľadávaním KRunner.

## Pohyb a ikony

Animácie sa riadia pevnými pravidlami. Prvky sa pri presune a zmene veľkosti nikdy nedostanú za svoj cieľ, takže nič nepruží späť. Farba a priehľadnosť sa menia jednoduchým prelínaním. Okná a ponuky sa otvárajú z miesta, ku ktorému patria.

Jednofarebné ikony vychádzajú zo symbolických ikon Oxygen, ktorých autorom je Nuno Pinheiro. Farebné nadväzujú na ikony miest s podpisom Ken Vermette a na ikony aplikácií Breeze. Priečinky preberajú farbu zvýraznenia z tapety.

Stránka dizajnu ukazuje návrhy 47 okien aplikácií a 29 obrazoviek Plasma vo svetlej aj tmavej verzii.

## Funguje už teraz, ale v samostatných vetvách

Tokamak sa skladá najmä z CSS, ikon SVG, farebných schém a témy ikon. Využíva Union, štýlový nástroj KDE založený na CSS. Ten predtým dovoľoval na jeden prvok iba jeden tieň a jednu plnú farbu, preto bolo treba doplniť viac tieňov, farebné prechody, animované zmeny a osvetlenie podľa ukazovateľa.

Úpravy si vyžiadal aj správca okien KWin a knižnica Qt. Aplikácie Dolphin, Konsole a Kate teraz preberajú rozostupy a farby zo štýlu.

Podľa príspevku to všetko dnes funguje vo vlastných vetvách autora, no nie každá aplikácia už zodpovedá svojmu návrhu.

## Čo bude ďalej

O odoslaní do KDE zatiaľ nie je rozhodnuté, závisí to od reakcie komunity. Príspevok žiada čitateľov, aby napísali, či sa im dizajn páči. Phoronix píše, že bude zaujímavé sledovať, či KDE štýl v roku 2027 prijme, alebo sa bude ďalej vyvíjať.

## Čo to znamená pre vás

Na vašom počítači sa zatiaľ nič nemení. Ak používate Plasmu, aktualizácia vás na Tokamak neprepne a neexistuje ani sľúbený termín.

Ak ste zvedaví, testovací obraz je systém KDE Linux s už nastaveným štýlom. Spustite ho vo virtuálnom počítači alebo na náhradnom stroji, nie na tom, na ktorom pracujete, lebo ide o experimentálny kód. Potom pošlite svoj názor, pretože od ohlasov závisí aj ďalší osud návrhu.

Zdroje: [The Libre News](https://thelibre.news/a-proposal-for-a-new-kde-styling-system/), [Phoronix](https://www.phoronix.com/news/KDE-Tokamak-Design-Style)
