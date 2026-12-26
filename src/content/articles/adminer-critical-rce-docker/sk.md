---
title: "Adminer 6.3.4 opravuje kritickú chybu, ktorú možno zneužiť bez prihlásenia"
description: "Chyba sa týka všetkých verzií do 6.3.3 a oficiálny obraz pre Docker v deň vydania zaostával. Aktualizujte alebo obmedzte prístup na prihlasovaciu stránku."
cover: "/images/library/lib-hw-server/cover.webp"
coverAlt: "Blade servery v racku"
coverCredit: "Foto: devopstom / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Viglen_blade_servers.jpg"
tags: [it-správy, security, databases]
date: 2026-12-26 07:26
image: /articles/adminer-critical-rce-docker/share-sk.jpg
---

Adminer, obľúbený nástroj na správu databáz v prehliadači, má kritickú bezpečnostnú dieru, na ktorej zneužitie sa netreba prihlásiť. Opravená verzia 6.3.4 vyšla 25. decembra a vývojár chybu hodnotí známkou 9,8 z 10. Týka sa všetkých verzií do 6.3.3 vrátane.

Útočník, ktorý sa dostane na prihlasovaciu stránku, môže za určitých podmienok spustiť na serveri vlastný kód. Kód beží s právami webového servera, nie ako root. V čase vydania článku The Hacker News neboli známe útoky na skutočné weby. Bezpečnostné oznámenie však obsahuje funkčnú ukážku, takže pokusy možno očakávať.

## Koho sa to týka

Podľa oznámenia musí byť splnených viac podmienok naraz:

- na serveri je ovládač PostgreSQL pre PHP s názvom pdo_pgsql
- server sa môže pripájať na vonkajšie adresy
- z dočasného priečinka sa dajú spúšťať programy
- systém používa OpenSSL 3 s podporou engine

Riziko môžete mať aj vtedy, ak Adminer používate len s MySQL, pretože ovládač PostgreSQL môže byť nainštalovaný aj tak. Obsahujú ho obe oficiálne zostavy pre Docker vo vetve 6.x. Útok je potvrdený na obrazoch pre Docker s verziami 6.3.3, 6.3.2, 5.4.2 a 5.0.6 a tiež na Debiane 13 s webovými servermi Apache a nginx.

Pre staršiu vetvu 5.x v čase zverejnenia opravené vydanie neexistovalo.

## Obraz pre Docker meškal

Popoludní 25. decembra ukazovala značka „latest“ oficiálneho obrazu pre Docker stále na zraniteľnú verziu 6.3.2. Kto si vtedy obraz stiahol znova, opravu nedostal. Obraz má viac než 100 miliónov stiahnutí, toto číslo však nehovorí, koľko kópií naozaj beží.

Chybu nahlásil výskumník uvedený pod menom „thecasual“. Oznámenie má označenie GHSA-ppcf-545x-q33p, číslo CVE zatiaľ pridelené nebolo.

Verzia 6.3.4 zatvára aj druhú dieru. Pri MySQL a MariaDB mohol import pripravenej zálohy databázy spustiť príkazy s právami správcu.

## Čo urobiť

- Nahraďte súbor Admineru verziou 6.3.4 alebo novšou. Zmažte aj staré kópie uložené pod inými názvami.
- Pri Dockeri po stiahnutí nového obrazu vytvorte kontajner nanovo a potom skontrolujte verziu priamo v bežiacom Admineri. Samotné stiahnutie obrazu bežiaci kontajner nezmení.
- Ak dnes aktualizovať nemôžete, obmedzte prístup na prihlasovaciu stránku na úrovni siete alebo webového servera, napríklad len na svoju VPN. Doplnok login-ip tento útok podľa oznámenia nezastaví.
- Ak bola stránka otvorená do internetu, prezrite záznamy webového servera, porovnajte súbory na serveri s čistými kópiami a zmeňte heslá k databázam, ktoré sa tam používali.

Nie je to prvý takýto problém v tomto roku. V júli sa objavila chyba v ovládači pre Microsoft SQL Server a v septembri dve ďalšie, všetky zneužiteľné bez prihlásenia.

## Čo to znamená pre vašu firmu

Adminer sa na server často dostane počas vývoja alebo sťahovania webu a potom sa naň zabudne. Je to jediný súbor PHP, ktorý sa ľahko nahrá a ľahko prehliadne. Opýtajte sa správcu svojho webu, či na serveri Adminer je, v akej verzii a kto ho môže otvoriť.

Nástroj na správu databázy nemusí byť dostupný z celého internetu. Ak ho potrebujete len občas, po použití ho odstráňte.

Zdroj: [The Hacker News](https://thehackernews.com/2026/12/adminer-fixes-critical-pre-auth-rce.html)
