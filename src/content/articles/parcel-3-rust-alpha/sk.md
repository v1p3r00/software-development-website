---
title: "Parcel 3 je prepísaný do Rustu, externý test rýchlosti však nie je jednoznačný"
description: "Projekt hlási až 108-násobné zrýchlenie oproti Parcelu 2. V externom teste zostavuje rýchlo, no živé aktualizácie má pomalšie než Rspack."
cover: "/images/library/lib-code-screen/cover.webp"
coverAlt: "Programový kód na monitore počítača"
coverCredit: "Foto: Markus Spiske markusspiske / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg"
tags: [it-správy, programming, web]
date: 2026-12-31 07:22
image: /articles/parcel-3-rust-alpha/share-sk.jpg
---

Parcel, nástroj s otvoreným kódom, ktorý pripravuje kód webových stránok pre prehliadač, je od základu prepísaný do jazyka Rust. Prvá alfa verzia Parcelu 3 vyšla 4. novembra 2026 a InfoQ zhrnul stav projektu 30. decembra. Vývojári sľubujú až 100-krát rýchlejšie zostavenie než vo verzii 2. Meranie mimo projektu ukazuje menej jednoznačný obraz.

Takýto nástroj, po anglicky bundler, pozbiera skripty, štýly a obrázky webu, preloží ich a zabalí do súborov, ktoré prehliadač rýchlo načíta. Parcel sa preslávil tým, že na to nepotrebuje takmer žiadne nastavovanie.

## Prečo začal tím odznova

Niektoré časti Parcelu 2 už boli v Ruste, jadro však zostalo v JavaScripte. Podľa oznámenia to obmedzovalo rýchlosť, pretože vlákna nemohli zdieľať pamäť a údaje sa museli stále znova prevádzať medzi procesmi a jazykmi.

Verzia 3 je jediný program s veľkosťou do 30 MB, ktorý nepotrebuje Node.js ani balíky z npm. Parcel 2 zaberal so závislosťami približne 120 MB.

Doplnky sa dajú písať v jazykoch Rust, Go, Swift alebo C. Doplnky v JavaScripte fungujú naďalej, bežia však na malom jadre QuickJS, ktoré je pri plnom výkone pomalšie než jadro v Node.js. Tím ho odporúča iba pre doplnky, ktoré sa spúšťajú zriedka.

## Vlastné čísla projektu

Oznámenie porovnáva studené vývojárske zostavenia, teda také, ktoré nevyužívajú uložené výsledky:

- **Web s dokumentáciou, asi 340 stránok:** predtým 87,59 sekundy, teraz 0,81 sekundy, 108-krát rýchlejšie
- **Knižnica s asi 160 balíkmi:** predtým 131,47 sekundy, teraz 2,71 sekundy, 49-krát rýchlejšie
- **Storybook s asi 100 položkami:** predtým 16,62 sekundy, teraz 0,57 sekundy, 29-krát rýchlejšie

Spotreba pamäte pri webe s dokumentáciou klesla z 13,9 GB na 2,1 GB. Často citované stonásobné zrýchlenie teda opisuje najlepší z troch prípadov. Porovnanie sa navyše týka iba predošlej verzie Parcelu a stránka neuvádza, na akom hardvéri sa meralo.

## Čo ukazuje externý test

InfoQ cituje aj verejné meranie, ktoré spravuje rstackjs, skupina stojaca za konkurenčným nástrojom Rspack. Vo výsledkoch z 23. decembra mala piata alfa verzia Parcelu 3 na testovacom projekte v Reacte najrýchlejšie produkčné zostavenie bez vyrovnávacej pamäte a najnižšiu špičkovú spotrebu pamäte pri vývoji.

Zaostala však pri aktualizácii bežiacej stránky po zmene kódu, čo vývojári pociťujú celý deň. Parcel potreboval 193 milisekúnd, Rspack 71 a Rsbuild 66. Samotné meranie upozorňuje, že beží na rôznych počítačoch GitHubu a výsledky môžu kolísať.

## Čo ešte chýba

Alfa verzia zatiaľ nevie vytvárať deklaračné súbory TypeScriptu. Chýbajú aj kompresné doplnky, vlastné doplnky pre balenie a rozhranie na ovládanie Parcelu z JavaScriptu. Babel a PostCSS sa už nespustia automaticky, keď program nájde ich konfiguráciu, takže projekty, ktoré ich potrebujú, si ich musia pridať ručne.

Vývojári odstránili aj scope hoisting, techniku, ktorá spája moduly do spoločného rozsahu platnosti. Podľa nich tak zostáva menej miest, kde môžu vzniknúť chyby.

## Čo to znamená pre vašu firmu

Kratšie zostavenie šetrí čas vývojárov aj náklady na servery. Alfa verzia však nepatrí pod ostrý internetový obchod ani zákaznícky portál.

- **Merajte na vlastnom projekte.** Parcel 3 sa dá nainštalovať popri verzii 2, takže obe môžete porovnať na rovnakom kóde.
- **Otestujte aj živé aktualizácie.** Rýchle úplné zostavenie povie málo o tom, koľko čakáte po každom uložení.
- **Najprv si spíšte doplnky.** Ak závisíte od Babelu, PostCSS alebo typových deklarácií, pred plánovaním si pozrite príručku na prechod.
- **Nemeňte nástroj iba pre rýchlosť.** Ak vám zostavenie trvá pár sekúnd, prechod bude pravdepodobne stáť viac, než ušetrí.

Zdroj: [InfoQ](https://www.infoq.com/news/2026/12/parcel-3-alpha-rust/), [Parcel](https://v3.parceljs.org/blog/v3-alpha/)
