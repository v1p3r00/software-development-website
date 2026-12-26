---
title: "Na Vianoce vyšlo Ruby 4.1 s novým kompilátorom pripraveným na ostrú prevádzku"
description: "Kompilátor ZJIT opúšťa testovaciu fázu, paralelné Ractory sú oveľa rýchlejšie a spotreba pamäte klesá. Časť staršieho kódu treba pred prechodom upraviť."
cover: "/images/library/lib-keyboard-programmer-2/cover.webp"
coverAlt: "Delená ergonomická klávesnica na programovanie"
coverCredit: "Foto: Trougnouf / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Split_keyboard_(IMG_20210503_145935).jpg"
tags: [it-správy, programming, ruby]
date: 2026-12-26 07:34
image: /articles/ruby-4-1-released/share-sk.jpg
---

Ruby 4.1.0 vyšlo 25. decembra, podľa tradície jazyka na Vianoce. Nový kompilátor ZJIT je podľa vývojárov v tejto verzii pripravený na ostrú prevádzku. Výrazne rýchlejšie je v ich teste aj paralelné spracovanie a jeden z testov Rails potrebuje menej pamäte.

## Nový kompilátor ešte nie je rýchlejší vo všetkom

ZJIT počas behu prekladá často používané časti programu do strojového kódu. Je novšou alternatívou kompilátora YJIT, ktorý už Ruby obsahovalo.

Podľa oznámenia o vydaní ZJIT 22. decembra predstihol YJIT v 30 zo 49 testov. V 16 testoch, ktoré sú najbližšie skutočným aplikáciám, bol v priemere stále asi o 3 percentá pomalší. Blog Code With Rails dodáva, že aj plnú rýchlosť dosiahne neskôr. Pri systéme Storefront Renderer od Shopify potrebuje 35-45 minút, YJIT 5-10 minút.

ZJIT treba zapnúť voľbou `--zjit`. V aplikácii Rails sa odporúča vypnúť YJIT a ZJIT povoliť v inicializačnom súbore.

## Ractory a pamäť

Ractory umožňujú v Ruby spúšťať kód paralelne na viacerých jadrách procesora. Každý si teraz čistí vlastnú pamäť, takže na seba nemusia toľko čakať. V oficiálnom teste so 16 pracovnými procesmi klesol čas z 8,27 na 0,96 sekundy, čo je 8,6-násobné zrýchlenie. Ractory zostávajú experimentálne, hoci upozornenie na to sa už nezobrazuje.

V teste railsbench potrebuje Ruby 4.1 96 MB pamäte, o 16 percent menej než verzia 4.0.

## Menšie novinky v jazyku

- `AbstractMethodError` je nová chyba pre metódy, ktoré má definovať podtrieda
- `Module#descendants` vypíše všetky triedy a moduly odvodené od danej triedy alebo modulu
- `autoload_relative` načíta v prípade potreby súbor umiestnený relatívne k aktuálnemu
- na konci zoznamu parametrov metódy môže byť čiarka
- `ENV.fetch_values` prečíta viac premenných prostredia a ohlási chybu, ak niektorá chýba

## Čo môže prestať fungovať

- `Symbol#to_s` vracia zmrazený reťazec, takže kód, ktorý ho mení, skončí chybou
- zmrazené sú všetky objekty regulárnych výrazov
- funkcia `ObjectSpace._id2ref` je odstránená
- `prism`, `tsort` a `win32-registry` musia byť pri používaní Bundlera uvedené v súbore Gemfile
- `net-ftp` a `net-pop` už nie sú súčasťou Ruby a treba ich inštalovať samostatne

Code With Rails upozorňuje aj na menej viditeľnú zmenu. Niektoré premenné prostredia na ladenie správy pamäte sú premenované, napríklad doterajšia `RUBY_GC_HEAP_INIT_SLOTS`, a staré názvy Ruby bez upozornenia ignoruje.

## Čo to znamená pre vašu firmu

Ak váš web alebo interný systém beží na Ruby on Rails, nemusíte aktualizovať počas sviatkov. Naplánujte si to na január a najprv overte, či verziu 4.1 podporujú gemy, ktoré používate.

Code With Rails odporúča spustiť testy na súčasnej verzii s nastavením `RUBYOPT="-W:deprecated"`, opraviť upozornenia, skontrolovať nastavenia pamäte a až potom prejsť na 4.1. Doterajší kompilátor si spočiatku nechajte a ZJIT vyskúšajte ako samostatný krok. Budete tak vedieť, ktorá zmena ovplyvnila rýchlosť alebo spotrebu pamäte.

Zdroje: [ruby-lang.org](https://www.ruby-lang.org/en/news/2026/12/25/ruby-4-1-0-released/), [Code With Rails](https://codewithrails.com/blog/ruby-4-1-whats-new/), [Nithin Bekal](https://nithinbekal.com/posts/ruby-4-1/)
