---
title: "Údržba Linux man-pages sa zastavuje, sponzorské peniaze nestačia"
description: "Alejandro Colomar prerušuje prácu na manuálových stránkach Linuxu aj na projekte shadow. Z piatich sponzorov zostali traja."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Nálepky a odznaky o Linuxe a slobodnom softvéri na stole"
coverCredit: "Foto: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-správy, linux, open-source, funding]
date: 2026-12-29 07:41
image: /articles/linux-man-pages-no-funding/share-sk.jpg
---

Alejandro Colomar, ktorého prácou je údržba projektu Linux man-pages, ju podľa oznámenia z 24. decembra 2026 dočasne a na neurčito prerušuje. Dôvodom sú peniaze. Rozhodnutie platí aj pre projekt shadow, teda súpravu nástrojov na správu používateľských účtov v Linuxe.

V správe pre e-mailovú konferenciu linuxového jadra stojí, že túto prácu už nie je možné finančne utiahnuť.

## Načo tieto projekty slúžia

Man-pages sú príručka, ktorá sa otvorí, keď v termináli napíšete `man` a názov funkcie. Projekt opisuje rozhrania linuxového jadra a knižnice GNU C, teda vrstvy, cez ktorú väčšina programov komunikuje so systémom. Programátori v nej hľadajú, čo volanie robí a aké chyby môže vrátiť.

Shadow dodáva príkazy ako `useradd`, ktorý vytvára používateľa, a `pwck`, ktorý kontroluje súbory s heslami. Chyba v takomto nástroji môže ohroziť bezpečnosť.

## Ako sa financovanie zmenšilo

Prácu dva roky sponzorovalo niekoľko firiem. Platby sa začali na spodnej hranici pôvodného návrhu a neskôr mali rásť. Zostali rovnaké a ich hodnotu znižovala inflácia.

Potom klesol počet sponzorov z piatich na troch a celková suma sa dostala výrazne pod rozumnú úroveň. Obnova dohody trvá každý rok celé mesiace a výsledok nie je nikdy istý. Ktorí dvaja sponzori odišli, zdroje, ktoré sme čítali, neuvádzajú.

Vyschol aj druhý príjem. Google platil za bezpečnejší kód v shadow cez svoj program odmien za opravy, projekt však už do tohto programu nezaraďuje. Ešte v júni 2026 sa pritom na svojom blogu o otvorenom softvéri uvádzal ako sponzor práce na man-pages.

Agentúra Sovereign Tech Agency podľa správy na žiadosti o podporu zatiaľ nereagovala. Sponzorom nebola ani Linux Foundation, pomáhala však s vybavovaním dohody.

## Čo bude s projektmi

Oznámenie sa týka práce jedného človeka a ani jeden projekt sa nezatvoril. RuntimeWire pripomína, že medzi autormi shadow sú ešte tri mená: Serge E. Hallyn, Christian Brauner a Iker Pedrosa. Na kernel.org je ako hlavný správca man-pages stále Michael Kerrisk a Alejandro Colomar tam figuruje od roku 2020 ako druhé meno. Kto bude robiť každodennú prácu, nie je jasné.

Vo vašom počítači sa nič nemení. Nainštalované manuálové stránky zostanú a distribúcie ich budú dodávať ďalej. Dôsledky by prišli pomaly, ak by sa opisy nových funkcií jadra oneskorovali alebo by chyby v texte zostali neopravené.

Dvere zostávajú otvorené. Firmy, ktoré by chceli prácu sponzorovať, sa podľa správy môžu ozvať s ponukou.

## Čo to znamená pre vašu firmu

Od podobných malých projektov závisí takmer každý server a cloudová služba a o mnohé sa stará jeden či dvaja ľudia. Všimnete si ich, až keď sa niečo zastaví.

Ak vyvíjate pre Linux, zistite, bez ktorých otvorených súčastí sa váš produkt nezaobíde a kto ich udržiava. Pravidelná platba, hoci skromná, pomôže viac než jednorazový dar, lebo sa s ňou dá plánovať. Počíta sa aj platený pracovný čas. Keď niekto z vášho tímu opraví manuálovú stránku, ktorú práve používal, za hodinu niečo vráti späť.

Ak máte shadow vo vlastných systémových obrazoch, v najbližších mesiacoch pozornejšie sledujte jeho bezpečnostné oznámenia.

Zdroje: [E-mailová konferencia linuxového jadra](https://lkml.iu.edu/2612.3/01083.html), [RuntimeWire](https://runtimewire.com/article/linux-man-pages-maintainer-stops-work-as-sponsors-fall-from-five-to-three)
