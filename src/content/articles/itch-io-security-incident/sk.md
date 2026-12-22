---
title: "Hacker ukradol obchodu itch.io kópiu databázy z roku 2015, zablokovaných je 43-tisíc starých hesiel"
description: "Útočník prenikol 15. decembra na starší server. Ak ste mali v apríli 2015 účet na itch.io, zmeňte si heslo všade, kde ste použili to isté."
cover: "/images/library/lib-gaming-controller/cover.webp"
coverAlt: "Čierny bezdrôtový herný ovládač"
coverCredit: "Foto: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Xbox-360-Controller-Black.jpg"
tags: [it-správy, gaming, security, data-breach]
date: 2026-12-22 07:09
image: /articles/itch-io-security-incident/share-sk.jpg
---

Nezávislý herný obchod itch.io oznámil, že útočník 15. decembra prenikol na jeden z jeho starších serverov a ukradol kópiu databázy z apríla 2015. Oznámenie z 19. decembra podpisuje Leaf Corcoran z vedenia firmy a 21. decembra o ňom písal GamingOnLinux. Útočník získal aj testovaciu kópiu zdrojového kódu webu z roku 2013.

## Koho sa to týka

Incident sa týka ľudí, ktorí mali v apríli 2015 účet na itch.io, a tých, ktorých e-mailová adresa bola dovtedy použitá pri nákupe. Podľa oznámenia kópia neobsahuje žiadnu aktivitu po apríli 2015.

V databáze sú používateľské mená, e-mailové adresy a haše hesiel. Heslá chránil bcrypt, no so slabším nastavením, než sa odporúča dnes. Podľa toho, ako kto web používal, môže kópia obsahovať aj históriu nákupov, IP adresu, meno, adresu a časť čísla karty. Celé čísla kariet ani bezpečnostné kódy sa neukladali.

Vývojárov, ktorí na webe predávali hry, sa únik dotýka viac. Kópia obsahuje záznamy o predaji a výplatách, e-maily k PayPalu a pri menšej skupine aj názov banky a posledné štyri číslice účtu. Sú v nej aj API kľúče a externé kľúče, napríklad kľúče do Steamu.

## Čo útočník s údajmi robil

Niektoré staré kľúče ešte fungovali. Podľa oznámenia si cez ne útočník pri obmedzenom počte účtov prečítal profily, zoznamy hier a zárobky. Cez staré overovacie odkazy z e-mailov sa dostal do 10 účtov, a to na menej než 25 minút. Záznamy ukazujú, že otvoril len základné stránky a nič nezmenil.

Útočník si tiež priradil 575 starých nákupov k novovytvoreným účtom a získal tak prístup k niektorým externým kľúčom. Obchod tieto kroky zrušil. Cez staré prístupové tokeny si pozrel aj niektoré záznamy zákazníkov a predajcov u spracovateľa platieb, bez celých čísel kariet. Spracovateľ ešte overuje, o ktoré záznamy išlo.

## Ako reagoval itch.io

Obchod zrušil všetky API kľúče, prihlasovacie odkazy a prístupové tokeny z kópie. Približne pri 43-tisíc účtoch zablokoval staré heslá a používateľov odhlásil, takže si musia cez e-mail nastaviť nové. Vymenil aj všetky odkazy na stiahnutie a kľúče vydané pred aprílom 2015, ukradnuté externé kľúče z webu odstránil a vývojárov začal vyzývať, aby ich zrušili.

## Čo to znamená pre vás

Ak ste mali účet na itch.io 14. apríla 2015 alebo skôr a rovnaké heslo ste použili aj inde, rada obchodu je jasná: „na týchto stránkach si ho, prosím, okamžite zmeňte“. So správcom hesiel sa ľahšie udržiava iné heslo pre každú stránku.

Zapnite si na itch.io dvojfaktorové overenie a buďte opatrní pri e-mailoch, ktoré spomínajú váš účet alebo starý nákup, pretože s ukradnutými údajmi môže aj falošná správa vyzerať ako pravá. Ak ste tam pred rokom 2015 predávali hry, pozrite sa, aké kľúče do Steamu a iných obchodov ste vtedy nahrali, a nepoužité zrušte. Otázky môžete poslať na adresu uvedenú v oznámení s predmetom „2026 Security Incident“.

Zdroj: [GamingOnLinux](https://www.gamingonlinux.com/2026/12/game-store-itch-io-revealed-a-security-incident/)
