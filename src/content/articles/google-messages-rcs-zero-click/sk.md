---
title: "Útok na Správy Google bez jediného ťuknutia: začína sa prílohou poslanou cez RCS"
description: "Reťazec chýb umožnil na telefóne Pixel 9 Pro XL spustiť kód priamo v aplikácii. Google vstupný bod uzavrel aktualizáciou cez Obchod Play."
cover: "/images/library/lib-mobile-android/cover.webp"
coverAlt: "Tri smartfóny s Androidom"
coverCredit: "Foto: Samsung Galaxy Note 10 & Google / Wikimedia Commons, CC BY 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Android_phones.jpg"
tags: [it-správy, security, android]
date: 2026-12-23 07:39
image: /articles/google-messages-rcs-zero-click/share-sk.jpg
---

Bezpečnostný výskum, pod ktorým je podpísaný Gabriele Digregorio, opisuje útok na aplikáciu Správy Google, pri ktorom sa v telefóne s Androidom spustí cudzí kód bez toho, aby majiteľ na čokoľvek ťukol. Začína sa prílohou poslanou cez RCS, teda štandard, ktorý nahrádza SMS. Web The Hacker News o ňom informoval 21. decembra. Google vstupný bod v novších verziách aplikácie už uzavrel.

Ide o výskumnú ukážku. Článok nespomína žiadne útoky na skutočných používateľov.

## Ako útok fungoval

Správy Google predvolene sťahujú prijaté prílohy RCS na pozadí. Aplikácia použila názov súboru od odosielateľa a neodstránila z neho znaky označujúce cestu. Názov začínajúci sa na "../" preto mohol uložiť súbor mimo priečinka s prílohami, medzi interné súbory aplikácie.

Zvyšok reťazca mal viac krokov:

- Útočník podstrčil falošné súbory s nastaveniami pre súčasť, ktorá rozpoznáva spam.
- Aplikácia ich načítala pri najbližšom reštarte.
- Obyčajná textová správa z čísla mimo kontaktov spustila kontrolu spamu a tá vykonala podstrčený kód.
- Chyba v práci s pamäťou potom umožnila spustiť program útočníka.

Podstrčené súbory prežili aj pád aplikácie. Slúžili ako zadné vrátka, kým majiteľ nevymazal údaje aplikácie.

## Obmedzenia

Útok vznikol a bol otestovaný na telefóne Pixel 9 Pro XL. Nevyšiel zakaždým, pretože krok s pamäťou závisel od stavu telefónu a presnej verzie aplikácie. Po neúspechu to útočník mohol skúsiť znova ďalšou správou.

Potrebný bol aj funkčný účet RCS a súbor bolo treba poslať priamo cez službu RCS, pretože funkcia odosielania v aplikácii názvy súborov čistí. Kód bežal v rámci procesu Správ Google, teda tam, kde aplikácia pracuje s vašimi konverzáciami.

## Čo Google opravil

Google dostal hlásenie 2. septembra a uznal ho 23. septembra. V programe odmien za chyby v mobilných aplikáciách zaň 19. novembra udelil bonus 5 000 dolárov za novosť postupu.

Podľa rozboru 47 verejných verzií aplikácie, ktorý je súčasťou výskumu, sa oprava názvov súborov dostala ku všetkým v zostave 328483063. Zostava 329290063 blokuje aj dva formáty súčastí, ktoré útok zneužíval. Rozbor vznikol s pomocou modelu AI a treba ho brať ako najlepší možný odhad.

Niektoré slabiny zostali. Druhá chyba s cestou k súboru a chyba v pamäti sú podľa výskumu aj v súčasných verziách. Útok sa k nim však dostal len cez vstupný bod, ktorý je už zatvorený.

## Zatiaľ bez čísla CVE

Chyby nedostali identifikátor CVE. Na otázku, ktoré čísla by sa ich týkali, Google podľa článku neodpovedal. Dôležité je to pre firmy, ktorých bezpečnostné nástroje hľadajú známe čísla CVE, pretože na starú verziu aplikácie nemusia upozorniť.

## Čo to znamená pre vás

Oprava prichádza s aplikáciou, nie s mesačnou bezpečnostnou aktualizáciou Androidu. Otvorte Obchod Play, vyhľadajte Správy Google a nainštalujte ponúkanú aktualizáciu. Ak máte zapnuté automatické aktualizácie, pravdepodobne ju už máte. Skontrolujte však telefóny, ktoré sa zriedka pripájajú na Wi-Fi alebo majú málo voľného miesta.

Ak vaša firma spravuje telefóny s Androidom centrálne, nastavte pre Správy Google minimálnu verziu. Aj telefón s najnovšou záplatou Androidu môže mať zastaranú aplikáciu na správy, preto okrem systému kontrolujte aj verzie aplikácií.

Zdroj: [The Hacker News](https://thehackernews.com/2026/12/researcher-chains-rcs-attachment-flaw.html)
