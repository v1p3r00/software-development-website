---
title: "Kritická chyba v Livewire umožňuje spustiť kód na weboch v Laraveli bez prihlásenia"
description: "Zraniteľné sú verzie 4.3.2 až 4.4.13, ak stránka používa stránkovanie Livewire. Pomôže len aktualizácia na 4.4.14."
cover: "/images/library/lib-keyboard-programmer-2/cover.webp"
coverAlt: "Delená ergonomická klávesnica na programovanie"
coverCredit: "Foto: Trougnouf / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Split_keyboard_(IMG_20210503_145935).jpg"
tags: [it-správy, programming, php]
date: 2026-12-31 07:33
image: /articles/livewire-critical-php-flaw/share-sk.jpg
---

Kritická chyba v Livewire, obľúbenom nástroji na tvorbu interaktívnych stránok v PHP frameworku Laravel, môže útočníkovi bez účtu dovoliť spustiť na serveri vlastný kód. Projekt zverejnil bezpečnostné upozornenie 29. decembra 2026 a chybu opravil vo verzii 4.4.14. Týka sa všetkých vydaní od 4.3.2 po 4.4.13.

„Okrem aktualizácie neexistuje žiadne náhradné riešenie,“ píše sa v upozornení.

## Koho sa to týka

Aplikácia je ohrozená, ak platia dve veci. Beží na niektorej zo zraniteľných verzií a útočník sa dostane aspoň k jednému komponentu Livewire, ktorý používa `WithPagination`. Tá časť delí dlhé zoznamy na strany, takže je bežná v zoznamoch produktov, vo výsledkoch vyhľadávania, na blogoch a v administrácii.

Netreba na to žiadne zvláštne nastavenie a zraniteľné sú aj weby v produkčnom režime. Prihlasovanie nepomôže, ak sa môže zaregistrovať ktokoľvek, pretože aj komponenty za otvorenou registráciou sú dosiahnuteľné.

Livewire 3.x a verzie 4.0.0 až 4.3.1 zraniteľné nie sú.

## Čo môže útočník urobiť

Livewire podpisuje údaje, ktoré posiela do prehliadača, aby ich neskôr spoznal ako vlastné. Podľa upozornenia mohol útočník prinútiť server, aby podpísal podvrhnuté údaje, a Livewire im potom pri aktualizácii komponentu dôveroval. Vďaka tomu sa dali vytvárať objekty z tried, ktoré si útočník vybral.

Stačili mu triedy dodávané s Laravelom a mohol:

- prečítať konfiguráciu vrátane `APP_KEY`
- čítať záznamy z databázy
- spustiť na serveri ľubovoľný kód PHP

`APP_KEY` je tajný kľúč, ktorým aplikácia v Laraveli šifruje a podpisuje údaje. Kto ho má, môže ho zneužiť aj po odstránení pôvodnej chyby.

Projekt chybu označuje za kritickú. V čase zverejnenia nemala číslo CVE, takže nástroje, ktoré sledujú iba CVE, ju nemusia zachytiť. Hľadajte označenie GHSA-cj62-77f8-5j8p. Na chybu upozornila dvojica výskumníkov s prezývkami kryzi a vicevirus. The Hacker News dodáva, že projekt nespomína žiadne skutočné útoky.

## Čo to znamená pre vašu firmu

Na Laraveli stojí veľa firemných webov, e-shopov a interných systémov a ich majitelia často nevedia, že je v nich aj Livewire. Ak ste web nerobili sami, pošlite tento článok svojmu vývojárovi a opýtajte sa na nainštalovanú verziu.

Postup pre vývojárov:

- **Skontrolujte verziu.** Spustite `composer show livewire/livewire` v každom projekte vrátane testovacích webov a starých zákaziek.
- **Aktualizujte na 4.4.14 alebo novšiu** a zmenu nasaďte aj na ostrý server. Aktualizácia len na počítači vývojára web neochráni.
- **Hľadajte stopy.** Prezrite záznamy servera a nedávno zmenené súbory.
- **Pri podozrení na útok vymeňte tajné údaje.** Projekt odporúča vymeniť `APP_KEY` a ostatné prístupové údaje v konfigurácii, napríklad kľúče k databáze, e-mailu a platbám.

Výmenu `APP_KEY` si naplánujte. Odhlási používateľov a údaje zašifrované starým kľúčom treba vyriešiť vopred.

Zdroj: [Bezpečnostné upozornenie Livewire](https://github.com/livewire/livewire/security/advisories/GHSA-cj62-77f8-5j8p), [The Hacker News](https://thehackernews.com/2026/12/laravel-livewire-patches-critical-flaw.html)
