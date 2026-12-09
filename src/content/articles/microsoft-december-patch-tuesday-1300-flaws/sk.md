---
title: "Decembrový Patch Tuesday od Microsoftu opravuje vyše 1 300 chýb, zero-day v Exchange nie"
description: "Posledný Patch Tuesday roka 2026 zahŕňa Windows, Office, SQL Server a ďalšie. Aktívne zneužívaná chyba Exchange CVE-2026-145693 opravu stále nemá."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Sieťové prepínače s prepojovacími káblami"
coverCredit: "Foto: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [it-správy, bezpečnosť, microsoft, windows]
date: 2026-12-09 07:45
---

Microsoft v utorok 8. decembra vydal decembrové bezpečnostné aktualizácie, ktoré opravujú viac ako 1 300 zraniteľností vo Windowse, Office, SQL Serveri, Azure a vo vývojárskych nástrojoch. Chyba, na ktorú správcovia čakajú najviac, však v balíku chýba. Zero-day v Exchange Serveri s označením CVE-2026-145693, ktorý útočníci už zneužívajú, zostáva neopravený. Podľa Microsoftu má dočasné obmedzujúce opatrenie zostať aktívne, kým nepríde riadna oprava.

## Čísla

SecurityWeek napočítal 1 329 CVE v produktoch Microsoftu. Windows z toho tvorí 811, Office 220, SQL Server viac ako 100 a vývojárske nástroje 78. Opravy dostali aj SharePoint Server, Exchange Server, Azure, Defender, .NET, Microsoft 365 Apps for Enterprise, Visual Studio a PowerShell.

Iné analytické firmy dospeli k iným súčtom podľa toho, čo započítali. Tenable uvádza 1 323 CVE, BleepingComputer 1 541 chýb. Tak či onak, pokračuje séria veľmi veľkých mesačných balíkov. Novembrová aktualizácia opravila vyše 1 000 chýb vrátane zneužívaného zero-day v Outlooku.

Podľa SecurityWeek sa zatiaľ nezdá, že by niektorú z tento mesiac opravených chýb útočníci zneužili. Dve však boli verejne známe ešte pred vydaním opráv:

- **CVE-2026-135312** v Moderátorovi (Windows Narrator). Podľa Microsoftu môže neoverený útočník s fyzickým prístupom k zariadeniu spustiť Moderátora z uzamknutej obrazovky a obísť obmedzenia prihlásenia.
- **CVE-2026-20961** v Entra Connect, cez ktorú môže overený útočník získať vyššie oprávnenia.

Microsoft hodnotí zneužitie oboch ako „menej pravdepodobné“.

## Problém s Exchange

Najväčšou medzerou balíka je CVE-2026-145693, chyba typu spoofing v Exchange Serveri s hodnotením CVSS 9,3. Podľa The Hacker News môže neoverený útočník poslať upravený e-mail, ktorý spustí skript v relácii obete v Outlooku na webe. Microsoft minulý týždeň uviedol, že chybu útočníci aktívne zneužívajú, ale nepovedal, kto za útokmi stojí. Odporúča ponechať rovnaké opatrenie, aké navrhol pri staršej chybe Exchange CVE-2026-42897, až kým nevyjde oprava.

Poznámky k vydaniu spomínajú aj zneužitie CVE-2026-139934, chyby v Azure API Management, ktorú Microsoft opravil v polovici novembra. Podľa SecurityWeek ju útočníci použili proti viacerým organizáciám vrátane nórskych energetických firiem, pôvodné bezpečnostné upozornenie Microsoftu to však neuvádza.

## Čo to znamená pre vašu firmu

Pre väčšinu organizácií platí bežný postup: otestovať a nasadiť aktualizácie Windowsu a Office, s prednosťou pre servery dostupné z internetu. Dve vopred zverejnené chyby si žiadajú osobitnú pozornosť. Chyba v Moderátorovi je dôležitá pri notebookoch a zdieľaných zariadeniach, ku ktorým sa dá fyzicky dostať. Chyba v Entra Connect sa týka firiem, ktoré synchronizujú lokálny Active Directory s cloudom Microsoftu.

Správcovia Exchange sú v ťažšej situácii. Pri zneužívanej chybe bez opravy je hlavnou obranou dočasné opatrenie. Oplatí sa overiť, že je naozaj aktívne na každom serveri Exchange, a kde sa dá, obmedziť dostupnosť Outlooku na webe, kým Microsoft nevydá opravu.

Zdroj: [SecurityWeek](https://www.securityweek.com/microsofts-december-patches-fix-1300-flaws-but-not-the-exchange-zero-day/), [Tenable](https://www.tenable.com/blog/microsofts-december-2026-patch-tuesday-addresses-1323-cves-cve-2026-145693), [The Hacker News](https://thehackernews.com/2026/12/weekly-recap-exchange-0-day-iphone.html)
