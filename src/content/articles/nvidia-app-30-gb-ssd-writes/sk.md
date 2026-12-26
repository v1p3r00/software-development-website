---
title: "Nvidia app môže po jedinej snímke obrazovky zapísať na SSD asi 30 GB, tvrdí používateľ"
description: "Podľa príspevku na fóre prekrytie pri ďalšom štarte znova indexuje celú galériu. Nvidia neodpovedala a Notebookchecku sa chybu nepodarilo vyvolať."
cover: "/images/library/lib-hw-gpu-card/cover.webp"
coverAlt: "Grafická karta pre stolový počítač"
coverCredit: "Foto: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Sapphire-Radeon-HD-5570-Video-Card.jpg"
tags: [it-správy, hardware, nvidia]
date: 2026-12-26 07:16
image: /articles/nvidia-app-30-gb-ssd-writes/share-sk.jpg
---

Jediná snímka obrazovky môže podľa príspevku na fóre GeForce spôsobiť, že aplikácia Nvidia app pri ďalšom štarte zapíše na SSD približne 30 GB. O hlásení informoval 24. decembra Notebookcheck. Nvidia dovtedy neodpovedala a webu sa problém nepodarilo zopakovať, zatiaľ teda ide o zistenie jedného používateľa.

## Čo hlásenie opisuje

Účet JohnB1911 má v galérii asi 27 000 súborov. Podľa jeho príspevku prekrytie (overlay) aplikácie Nvidia app považuje po snímke obrazovky celú galériu za zmenenú a pri ďalšom spustení všetko znova indexuje. Na tomto počítači trval jeden taký proces približne 40 minút.

Prejavuje sa to neustálym zápisom na disk, vysokým zaťažením procesora po štarte a hlučnejšími ventilátormi. Ak sa prekrytie počas procesu zatvorí, údajne sa začne odznova. Hlásenie sa týka verzie 11.0.9.603.

## Predpokladaná príčina

Prekrytie sleduje priečinok galérie pomocou kontrolného súčtu, teda čísla, ktoré sa pri zmene priečinka zmení. Podľa záznamov ho program po snímke počíta dvakrát s odstupom asi 0,4 sekundy a uloží prvú hodnotu. Ak sa druhá líši, pri ďalšom štarte hodnoty nesedia a aplikácia index vytvorí nanovo.

V jednom prípade sa hodnoty líšili pri 37 zo 41 HDR snímok.

Ten istý účet v staršej téme píše, že prekrytie pri každom spustení asi 30 000-krát prepíše indexový súbor s veľkosťou 5,3 MB. Spolu je to približne 157 GB, z ktorých sa na SSD podľa odhadu dostane 30 GB.

## Aké je to vážne

Notebookcheck to prepočítal. Pri každodennom výskyte by išlo o 11 až 23 TB zápisov ročne. Bežné 1 TB SSD je dimenzované približne na 600 TB, za rok by sa teda spotrebovali asi 2 až 4 percentá. Web to označuje za plytvanie, ktoré však zdravý disk samo osebe pravdepodobne nezničí.

Sú aj pochybnosti. Ďalší účet s viac než 10 000 obrázkami hlási podobné indexovanie, snímky obrazovky však ako príčinu neuvádza. Jeden z komentárov chybu spochybňuje a pripisuje ju iným programom, ktoré menia súbory v priečinku.

Podľa Notebookchecku prípad nesúvisí s novembrovou chybou ovládača GeForce, ktorá tiež spôsobovala veľké zápisy na SSD.

## Neoficiálne riešenia

- Na počítači z hlásenia zápisy ustali po vypnutí prekrytia.
- Údajne pomáha aj to, ak pred vypnutím počítača ako posledné nahráte jednosekundové video a záznam si necháte.

## Čo to znamená pre vás

Ak máte malú galériu alebo prekrytie nepoužívate, pravdepodobne si nič nevšimnete. Ak však máte tisíce snímok a počítač je po štarte celé minúty hlučný a zaťažený, pozrite sa v Správcovi úloh, ktorý program zapisuje na disk.

Ak je to prekrytie Nvidie, najjednoduchším testom je vypnúť ho. Staré snímky môžete presunúť do iného priečinka, podľa hlásenia však môže rovnaký nesúlad vyvolať aj mazanie súborov. Meniť SSD kvôli tejto správe netreba. Sledujte aktualizácie aplikácie a prípadnú odpoveď Nvidie.

Zdroj: [Notebookcheck](https://www.notebookcheck.net/Nvidia-app-bug-reportedly-writes-about-30-GB-to-a-user-s-SSD-at-startup-after-a-single-screenshot.1487511.0.html)
