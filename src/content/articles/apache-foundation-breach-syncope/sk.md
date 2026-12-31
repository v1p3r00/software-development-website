---
title: "Útočník sa dostal do systémov Apache Software Foundation cez verejné demo"
description: "Testovací server Syncope dával návštevníkom správcovské prihlásenie. Zdrojový kód ani vydania projektov podľa nadácie zasiahnuté neboli."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Sieťové prepínače s prepojovacími káblami"
coverCredit: "Foto: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [it-správy, security, open-source]
date: 2026-12-31 07:44
image: /articles/apache-foundation-breach-syncope/share-sk.jpg
---

Do časti internej infraštruktúry nadácie Apache Software Foundation (ASF), ktorá stojí za stovkami open source projektov, prenikol neznámy útočník. Nadácia neoprávnený prístup zistila 8. decembra 2026 a bezpečnostné oznámenie má dátum 21. december. Cestou dnu bol verejný demo server, ktorý každému návštevníkovi poskytoval správcovské prihlásenie na vyskúšanie.

„Nemyslíme si, že by bol zasiahnutý zdrojový kód alebo vydania niektorého z projektov ASF,“ uvádza nadácia.

## Ako demo otvorilo dvere

Na serveri bežal Apache Syncope, vlastný softvér nadácie na správu identít a prístupových práv. Správcovské prihlásenie bolo verejné zámerne, aby si produkt mohol vyskúšať každý.

Problém spôsobila súčasť, ktorú Syncope obsahuje už v základe. Správcovi umožňuje spúšťať príkazy priamo na serveri. Kto sa do dema prihlásil, mohol sa tak dostať aj mimo samotnej aplikácie. Chyba má označenie CVE-2026-149407.

Odtiaľ útočník prenikol k niektorým interným systémom, zálohám a prihlasovacím údajom, ktoré v nich boli uložené. ASF demo odpojila, uzavrela použité cesty a vymenila údaje, ktoré mohli uniknúť. Kontaktovala aj projekty a strany, ktoré musia niečo urobiť.

## Čo oznámenie nehovorí

The Hacker News upozorňuje na viaceré medzery. Z oznámenia sa nedá zistiť, či niekto údaje skopíroval, či boli uniknuté prihlasovacie údaje použité inde a kto za prienikom stojí.

Aj hodnotenie závažnosti treba čítať v súvislostiach. Projekt Syncope označuje chybu za „dôležitú“ a v americkej databáze zraniteľností má 7,2 bodu z 10. Toto skóre predpokladá, že útočník už má správcovské práva. Na demo serveri ich mal každý.

## Ktorých verzií sa to týka

- **4.1.x:** zraniteľné sú verzie po 4.1.4 vrátane. Prejdite na 4.1.5 alebo 4.2.0.
- **4.0.x:** zraniteľné sú verzie po 4.0.9 vrátane. Samostatná oprava nie je, treba prejsť na 4.1.5 alebo 4.2.0.
- **3.0.x:** zraniteľné sú verzie po 3.0.16 vrátane a postup je rovnaký.

Obe opravené verzie vyšli 18. decembra. Spolu odstraňujú 24 chýb a niektoré z nich si vyžadujú ďalšie kroky.

Samotná aktualizácia nestačí. Projekt žiada správcov, aby skontrolovali, či sa v nastavenom adresári bundles nenachádza súbor konektora ConnId CMD, a ak áno, aby ho odstránili. Potom treba reštartovať všetky inštancie Syncope Core.

## Čo to znamená pre vašu firmu

Ak používate len iný softvér Apache, napríklad webový server, nadácia od vás nič nežiada. Ak sa to zmení, osloví podľa vlastných slov ďalšie strany. Ak prevádzkujete Syncope, aktualizujte hneď a urobte aj kroky uvedené vyššie.

Prípad je zároveň poučením pre každého, kto má verejné demo alebo testovací web:

- **Oddeľte ho.** Z dema nemá viesť sieťová cesta k interným systémom ani k zálohám.
- **Nedávajte naň skutočné prihlasovacie údaje.** Používajte účty a kľúče, ktoré inde nefungujú.
- **Rátajte s návštevníkmi so zlými úmyslami.** Vypnite všetky funkcie, ktoré vedia spúšťať príkazy alebo čítať súbory.
- **Pravidelne ho obnovujte.** Server zostavte v pravidelných intervaloch nanovo z čistej kópie a vypnite ho, keď ho už nikto nepotrebuje.

Zdroj: [Apache Software Foundation](https://infra.apache.org/blog/security-notice-2026.html), [The Hacker News](https://thehackernews.com/2026/12/apache-software-foundation-breached-via.html)
