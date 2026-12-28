---
title: "Steamgrator prináša klienta Steam na upravené konzoly Switch 2"
description: "Neoficiálna aplikácia sa prihlási do Steamu, sťahuje hry a synchronizuje pozície. Hry pre Windows potrebujú Wine a Nintendo môže konzolu zablokovať."
cover: "/images/library/lib-gaming-switch-2/cover.webp"
coverAlt: "Konzola Nintendo Switch 2"
coverCredit: "Foto: Kyu3a / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Nintendo_Switch_2_-_1.jpg"
tags: [it-správy, gaming, modding]
date: 2026-12-28 07:15
image: /articles/steamgrator-switch-2-steam/share-sk.jpg
---

Program Steamgrator prináša klienta Steam na upravené konzoly Nintendo Switch 2. Na GitHube je od 26. decembra 2026 a stojí za ním Marcus André, na internete pod menom marcussacana, píše Notebookcheck. S pomocou Wine môžu priamo na konzole bežať aj hry pre Windows, náročné tituly však budú mať problémy.

## Čo aplikácia vie

Prihlásite sa naskenovaním QR kódu. Aplikácia potom ukáže vašu knižnicu, sťahuje hry a synchronizuje úspechy aj pozície uložené v cloude.

Samotný Steamgrator hry pre Windows nespúšťa. O to sa stará samostatná úprava Wine, programu, ktorý prekladá softvér pre Windows na iné systémy. Ak súbor s Wine chýba, aplikácia sa prihlási a hry stiahne, ale nespustí ich.

## Pomocný program pre počítač

K projektu patrí aj voliteľný program pre počítač v rovnakej sieti. Má tri využitia:

- Sprostredkuje konzole internet, keď sa dostane iba do lokálnej siete.
- Skopíruje hry, ktoré už máte v počítači nainštalované, takže ich netreba sťahovať znova.
- Ponúka režim, v ktorom hra beží na konzole a súbory číta z počítača.

Podľa stránky projektu program hry iba číta, nič nemení ani nemaže. Nemá však heslo. Použiť ho môže každé zariadenie v sieti, preto dokumentácia varuje pred spustením vo verejných sieťach.

## Ako dobre to beží

Rýchlosť herného počítača nečakajte. Podľa tvorcu projektu budú mať hry s veľkou záťažou procesora ťažkosti, Dark Souls 3 však dosahuje 30 snímok za sekundu. Údaj pochádza priamo od tvorcu projektu a nezávislý test sme nenašli.

Objavujú sa aj prvé chyby. Pri jednom teste zasiahol limit prihlásení na Steame, pretože aplikácia sa pri každom reštarte prihlasuje znova. Na oprave sa pracuje.

## Nie všetko je otvorené

Aplikácia a pomocný program majú licenciu MIT, Wine licenciu LGPL. Výnimkou je priložená skompilovaná knižnica pre Steam, ktorej zdrojový kód nie je verejný. Tejto časti musíte veriť bez možnosti kontroly, čo pri programe napojenom na váš účet Steam nie je zanedbateľné.

## Aké sú riziká

Steamgrator potrebuje Switch 2, na ktorom už funguje homebrew, teda softvér neschválený spoločnosťou Nintendo. Bežným používateľom autor projektu odporúča počkať na poriadne návody, lebo pri zlom nastavení môže Nintendo konzolu označiť ako podozrivú. Notebookcheck dodáva, že homebrew môže znamenať stratu záruky a zákaz prístupu k online službám Nintendo.

Podobných pokusov na Switchi 2 pribúda. V decembri sa na konzole objavila aj [hra inFAMOUS Second Son z PS4](/sk/articles/infamous-second-son-switch-2-homebrew/).

## Čo to znamená pre vás

Ak máte neupravený Switch 2, nič sa nemení. Valve ani Nintendo neoznámili aplikáciu Steam pre túto konzolu a tento projekt na nej fungovať nebude.

Ak už homebrew používate, počkajte na niekoľko aktualizácií a na overené návody. Pomocný program spúšťajte iba v domácej sieti a po použití ho zatvorte. Ak chcete na cesty hlavne svoju knižnicu Steam, lepšie poslúži prenosný počítač ako Steam Deck. Pri ňom nehrozí zákaz za úpravu zariadenia.

Zdroje: [Notebookcheck](https://www.notebookcheck.net/Steamgrator-brings-a-native-Steam-client-to-hacked-Nintendo-Switch-2-consoles-with-Windows-games-running-through-Wine.1488886.0.html), [Steamgrator na GitHube](https://github.com/marcussacana/Steamgrator-Switch)
