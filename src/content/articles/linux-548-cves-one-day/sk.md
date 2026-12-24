---
title: "Projekt jadra Linux zverejnil za jeden deň 548 CVE vrátane 14-ročnej chyby v ovládači TUN"
description: "Dávka je o 71 % väčšia než predchádzajúce dva týždne spolu. O útokoch správy nie sú, na zdieľaných serveroch si však staré chyby pýtajú pozornosť."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Obrazovka notebooku s terminálom, v ktorom beží aktualizácia Linuxu"
coverCredit: "Foto: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-správy, linux, security]
date: 2026-12-24 07:28
image: /articles/linux-548-cves-one-day/share-sk.jpg
---

Projekt jadra Linux oznámil v priebehu jediného dňa 548 bezpečnostných identifikátorov, informoval 23. decembra portál The Hacker News. Je to približne o 71 % viac než za predchádzajúce dva týždne dokopy, keď ich od 8. do 21. decembra pribudlo 320. Najznámejšou položkou je chyba v sieťovom ovládači TUN, ktorá je v jadre už 14 rokov.

Číslo hovorí viac o administratíve než o nebezpečenstve. Tím jadra prideľuje CVE vtedy, keď sa oprava dostane do stabilnej vetvy. Dátum teda ukazuje pridelenie čísla, nie objavenie chyby. Ani jedna zo štyroch chýb, ktoré portál vyzdvihuje, sa nespája s útokom.

## Štyri dôležité chyby

**CVE-2026-146388** je v ovládači TUN, ktorý vytvára virtuálne sieťové rozhrania. Siaha až k Linuxu 3.6 zo septembra 2012. V systémoch, ktoré povoľujú potrebné menné priestory a virtuálne zariadenia, môže miestny používateľ bez oprávnení čítať ľubovoľnú pamäť jadra. Autorstvo hlásenia aj opravy má Juan Agustin Niccolini. Oprava bola odoslaná 28. novembra a prijatá 7. decembra.

**CVE-2026-146391** je príbuzná chyba v ovládači TAP a je ešte staršia, pochádza z jadra 2.6.34. Zneužiť ju je ťažšie, lebo útočník potrebuje práva správcu siete v mennom priestore zariadenia.

**CVE-2026-157425** sa týka linuxových strojov, ktoré ponúkajú úložisko cez iSCSI. Neprihlásený klient dokáže server zhodiť zneužitím chyby v časovaní prihlasovania. Problém existuje od verzie 4.12.

**CVE-2026-157519** je v nástroji perf na meranie výkonu. Používateľom bez oprávnení umožňuje odvodiť obsah pamäte jadra z počtu udalostí.

## Ktoré verzie obsahujú opravy

Linux 7.4 obsahuje všetky štyri opravy. V starších vetvách sú prvými opravenými vydaniami 7.3.10, 6.18.69, 6.12.123, 6.6.166 a 6.1.196. Pri vetvách 6.6 a 6.1 nie je pre chybu v nástroji perf uvedená žiadna opravená verzia.

Podpora vetiev 5.15 a 5.10 sa na kernel.org skončila. Kto ich ešte používa, je odkázaný na opravy od tvorcu distribúcie.

Práca na chybách TUN a TAP sa ešte neskončila. Pre vetvy 6.1, 6.6, 6.12 a 6.18 čaká v poradí doplňujúca oprava zamykania, ktorú tam zaradil tím stabilných vetiev. V čase vydania článku ešte nebola v žiadnom vydanom jadre.

Ako dlho môže trvať posledný krok, ukazuje Debian. Opravy mala v tom čase iba vetva unstable. Bezpečnostné jadrá pre Debian 12 a 13 boli voči chybám TUN a iSCSI stále zraniteľné.

## Veľké dávky sa stali bežnými

The Hacker News napočítal len 3. decembra v oznamovacom zozname jadra 624 správ a za dva týždne do 7. decembra 2306 oznámení CVE. Security Online opísal ďalšiu dávku 312 chýb za týždeň od 14. do 20. decembra. Podľa tohto webu sa 90 z nich týka siete a sieťových ovládačov a 39 oznámení spomína programovacích asistentov s umelou inteligenciou alebo jazykové modely.

## Čo to znamená pre vašu firmu

Posúdiť 548 položiek po jednej nedokáže nikto a ani to netreba. Väčšinu rizika pokryjú tri kroky:

- Sledujte bezpečnostné oznámenia svojej distribúcie, nie číslo verzie pôvodného jadra. Distribučné jadro so starším číslom už môže opravu obsahovať.
- Kým nemáte opravu, povoľte prístup k portálom iSCSI len oprávneným strojom. Náhradné riešenie pre túto chybu nie je uvedené.
- Prednostne aktualizujte zdieľané servery, hostiteľov kontajnerov a ďalšie systémy, na ktorých môže spúšťať kód viac ľudí. Tam má chyba v TUN najväčší význam.

Samotná inštalácia balíka nestačí. Nové jadro začne platiť až po reštarte, preto si naplánujte údržbu. Príkazom `uname -r` zistíte, ktorá verzia skutočne beží.

Zdroje: [The Hacker News](https://thehackernews.com/2026/12/548-linux-kernel-cves-land-in-one-day.html), [Security Online](https://securityonline.info/linux-kernel-dec-14-20-2026-312-flaws/)
