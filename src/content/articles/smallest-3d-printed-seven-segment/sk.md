---
title: "Malá 3D tlačená mechanická sedemsegmentová číslica funguje s jediným krokovým motorom"
description: "Dva stĺpce tlačených vačiek vysúvajú oranžové segmenty z čiernej prednej dosky. Súbory majú byť dostupné po dokončení testov."
cover: "/images/library/lib-maker-arduino-2/cover.webp"
coverAlt: "Doska Arduino prepojená s nepájivým poľom"
coverCredit: "Foto: Valerio Bozzolan / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Linux_Day_Ivrea_2021_-_talk_FabLab_Arduino_sensore_qualit%C3%A0_aria.jpg"
tags: [it-správy, maker, 3d-printing, electronics]
date: 2026-12-22 07:00
image: /articles/smallest-3d-printed-seven-segment/share-sk.jpg
---

Projekt s podpisom sjm4306 predstavuje mechanickú sedemsegmentovú číslicu, ktorej celý pohyblivý mechanizmus je vytlačený na 3D tlačiarni. Hackaday o nej písal 21. decembra a označil ju za najmenšiu svojho druhu, akú doteraz videl. Oranžové segmenty sa vysúvajú spoza čiernej prednej dosky a skladajú čísla od 0 do 9. O všetok pohyb sa stará jediný krokový motor.

## Ako to funguje

Za prednou doskou sú dva stĺpce vačiek, ktoré spája dvojica ozubených kolies. Keď ich motor otáča, tvar každej vačky určuje, či sa jej segment vysunie alebo zasunie. Číslice nasledujú v pevnom poradí.

Východiskovú polohu mechanizmus nájde pomocou magnetu a Hallovho snímača, ktorý zaznamená, keď magnet prejde okolo. Vačky aj ozubené kolesá sú tlačené. Motor však držia bežné kovové skrutky M3, pretože tlačené by sa mohli odstrihnúť.

Stránka projektu na Hackaday.io uvádza cieľ: číslica vysoká nie oveľa viac než 2 palce, teda asi 5 cm, ktorú vytlačí bežná dýza s priemerom 0,4 mm a na ktorú netreba veľa filamentu. Konečné rozmery stránka zatiaľ neuvádza.

[Video od sjm4306 s mechanickou číslicou](https://www.youtube.com/watch?v=cxRs64RwKb0)

## Hlavným problémom bolo trenie

Malé mechanizmy trpia trením viac a platilo to aj tu. V prvej verzii sa segmenty pohybovali po tlačených koľajničkách. Mechanizmus sa otáčal ťažko a hrozilo zlomenie osí. Väčšinu koľajničiek preto nahradili voľne pohyblivé ramená, ktoré sa zacvaknú na miesto.

Denník projektu otvorene opisuje slabé miesta. Zacvakávacie ramená sa po vybratí uvoľňujú a segment G, teda stredná čiarka, sa občas zasekol. Pomohla prepracovaná vačka, ktorá podľa denníka funguje aj s pripojeným motorom. Pri poslednej aktualizácii test snímača ešte čakal na objednané magnety.

## Načo je mechanický displej

LED číslica spotrebúva energiu po celý čas, keď svieti, a na silnom svetle sa zle číta. Mechanickú číslicu vidno ako text vytlačený na papieri a energiu potrebuje len pri zmene. Daňou za to sú rozmery, hluk a zložitosť, preto sa takéto displeje do malých zariadení hodia len zriedka.

Čitatelia Hackaday v komentároch navrhujú použitie v stolových hodinách. Jeden z nich pripomína, že displej e-ink by mal ešte nižšiu spotrebu.

## Čo to znamená pre vás

Súbory zatiaľ nie sú na stiahnutie. V komentároch sjm4306 píše, že pripravuje testovací program pre Arduino a súbory majú nasledovať o týždeň alebo dva, ak nebudú potrebné väčšie zmeny. V pláne je aj softvérová knižnica na ovládanie viacerých číslic naraz.

Ak si chcete číslicu postaviť, sledujte stránku na Hackaday.io a počkajte na overenú verziu. Dovtedy sa oplatí prečítať denník, ktorý ponúka praktické poznatky o trení, toleranciách a zacvakávacích dieloch v malej mierke.

Zdroj: [Hackaday](https://hackaday.com/2026/12/21/building-the-smallest-3d-printed-seven-segment-display/), [Hackaday.io](https://hackaday.io/project/207671-smallest-3d-printed-mechanical-seven-segment-digit)
