---
title: "MacBook Pro s M4 Max má v Linuxe v nečinnosti spotrebu len 2,4 wattu"
description: "Účet AxxzyWasTaken hlási po 18 opravách až o 64% nižšiu spotrebu. Ide o vlastné merania s veľmi tmavým displejom a časť zmien ešte nie je prijatá."
cover: "/images/library/lib-hw-laptop/cover.webp"
coverAlt: "Podsvietená klávesnica notebooku"
coverCredit: "Foto: Gre123gr / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Backlit_Laptop_Keyboard.jpg"
tags: [it-správy, linux, apple, hardware]
date: 2026-12-29 07:26
image: /articles/m4-max-linux-battery-life/share-sk.jpg
---

Spotreba Linuxu na MacBooku Pro s čipom Apple M4 Max výrazne klesla, aspoň podľa meraní, ktoré zverejňuje účet AxxzyWasTaken. So zapnutým displejom a bez spustených programov odoberá notebook 2,38 W namiesto 3,49 W. Výsledok má dátum 26. december 2026 a je na vlastnej stránke tohto vývojárskeho účtu, ktorá sleduje zmeny kódu posielané napríklad do projektu Aurora Silicon.

## Päť testov

Ide o 16-palcový MacBook Pro s batériou 99,6 Wh a Linuxom 7.4. Stránka uvádza tieto mediány:

- **Nečinnosť so zapnutým displejom:** z 3,49 na 2,38 W, asi 42 hodín
- **Ľahká práca na ploche:** z 5,50 na 3,04 W, asi 33 hodín
- **Video 1080p v prehrávači:** z 8,83 na 3,16 W, asi 32 hodín
- **Video 1080p v prehliadači:** z 8,50 na 3,56 W, asi 28 hodín
- **Nepretržité posúvanie stránky:** z 15,50 na 5,71 W, asi 17,5 hodiny

Úspora je od 32 do 64%. Najvyšší výkon v 3D sa podľa stránky nezmenil.

## Hodiny berte s rezervou

Výdrž je vypočítaná, nie odmeraná úplným vybitím. Ide o kapacitu batérie vydelenú priemernou spotrebou. Každé meranie trvá iba 12 sekúnd po tom, ako sa systém ustáli.

Displej bol navyše veľmi tmavý, s hodnotou 30 na stupnici do 1000, a podsvietenie klávesnice bolo vypnuté. Wi-Fi bola zapnutá. Aj samotná stránka upozorňuje, že pri vyššom jase bude výdrž kratšia. Počas bežného pracovného dňa s rôznymi úlohami a čitateľným displejom sa batéria vybije oveľa skôr.

Čísla pochádzajú z jedného zdroja a jedného počítača. Nezávislý test sme nenašli.

## Porovnanie s macOS

Pre nečinnosť existuje aj porovnanie so systémom od Apple pri rovnakom jase. macOS odoberal 4,78 W, čo je asi 21 hodín. Najnižšia hodnota v Linuxe, 2,34 W, je o 51% nižšia.

Neznamená to, že Linux je vo všeobecnosti úspornejší. macOS môže na pozadí robiť viac a zvyšné štyri testy porovnané neboli.

## Odkiaľ je úspora

Nejde o jeden veľký trik. Stránka hovorí o 18 opravách, ktoré pôsobia spolu. Smer ukazujú zmeny odoslané 28. decembra. Vypínajú nepoužívané časti čipu, nechávajú skupiny jadier procesora dlhšie spať a šetria energiu pri pripojení SSD a v režime spánku aj pri Bluetooth.

Záznam z 22. decembra uvádza, že 17 zmien bolo odoslaných do verejných projektov, aby ich mohli používať všetci. Zmeny z 28. decembra boli v čase, keď sme stránku čítali, ešte otvorené, teda neprijaté.

## Prečo to Linux na Macu potrebuje

Apple neposkytuje ovládače pre Linux. Dobrovoľníci musia zistiť, ako uspať každú časť čipu, a na čo sa zabudne, to ďalej odoberá energiu. O projekte [Aurora Silicon](/sk/articles/aurora-silicon-linux-apple-m6/), ktorý podporuje Macy až po M6, sme písali 24. decembra. [Asahi Linux](/sk/articles/asahi-linux-7-4-progress/) je samostatný a starší projekt.

## Čo to znamená pre vás

Na pracovný Mac kvôli týmto číslam Linux neinštalujte. Podpora M4 je mladá a úsporné zmeny môžu spôsobiť ťažkosti so spánkom alebo pripojenými zariadeniami.

Ak už Linux na takom počítači skúšate, počkajte, kým opravy prídu s bežnými aktualizáciami. Potom si spravte vlastné meranie: nabite batériu naplno, nastavte zvyčajný jas, dve hodiny pracujte a zapíšte si, koľko percent ubudlo. Povie vám to viac než ktorákoľvek tabuľka.

Zdroj: [Vývojárska stránka AxxzyWasTaken](https://axxzywastaken.github.io/aurora-feed/)
