---
title: "Útočníci inštalujú nástroje na vzdialený prístup na servery PaperCut"
description: "PaperCut vyzval zákazníkov, aby webový prístup k serverom NG a MF obmedzili na dôveryhodné adresy."
cover: "/images/library/lib-security-hacker-conf/cover.webp"
coverAlt: "Tímy na hackerskej súťaži capture-the-flag na DEF CON"
coverCredit: "Foto: Tony Webster / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:DARPA_Cyber_Grand_Challenge_CTF_(Capture_the_Flag)_at_DEF_CON_24.jpg"
tags: [it-správy, bezpečnosť, zraniteľnosti]
date: 2026-08-31 18:45
---

Útočníci zneužívajú dve zraniteľnosti nultého dňa v serveroch na správu tlače PaperCut MF a NG a na napadnuté stroje inštalujú nástroje na vzdialený prístup. PaperCut na útoky upozornil 27. augusta 2026 a odvtedy vydal niekoľko kôl záplat. Server Help Net Security o kampani informoval 31. augusta 2026.

## Zraniteľnosti

Útočníci spájajú dve chyby. CVE-2026-81578 je problém s riadením prístupu vo webovom rozhraní správy PaperCut. CVE-2026-82078 je nebezpečné dynamické načítanie tried v nástrojoch na pripojenie k databáze. Spolu umožňujú obísť overenie, zmeniť konfiguráciu systému a spustiť ľubovoľný kód v Jave s právami serverového procesu PaperCut.

Prvou radou PaperCutu bolo okamžite obmedziť webový prístup len na dôveryhodné IP adresy. Núdzové záplaty pre verzie 25 a 26 prišli 28. augusta, potom aj pre verziu 24 s ďalším spevnením. Tretie kolo nahradilo obe predchádzajúce a opravilo dve regresie. Verzie 23 a staršie záplatu nedostanú a PaperCut odporúča prechod na novšiu verziu. Aktualizovať treba aj Site Servery a sekundárne tlačové servery, Print Deploy a Mobility Print zasiahnuté nie sú.

## Čo útočníci robia

Podľa PaperCutu útočníci najprv zisťujú používateľov, oprávnenia, bežiace procesy, radiče domény a prihlásené relácie. Potom stiahnu skript sendit.sh do priečinka C:\ProgramData. Ten potichu nainštaluje nástroj na vzdialenú podporu SimpleHelp, nastaví ho na automatické spustenie a overí, že beží. Ako druhý, záložný kanál sa inštaluje AnyDesk. V niektorých prípadoch ochrana koncových bodov škodlivý kód zablokovala a stroj izolovala.

Aktivitu potvrdilo viacero bezpečnostných firiem. Rapid7 zverejnil technickú analýzu, watchTowr našiel spôsoby, ako obísť prvé záplaty, a ďalšie obídenie overenia, Huntress zaznamenal útoky u dvoch zákazníkov a Defused zachytil pokusy vo svojich návnadových systémoch od 29. augusta. Podľa Defused istý aktér zneužíva obídenie overenia na únos externého vyhľadávania používateľov v PaperCute.

## Rozsah rizika

Huntress sleduje približne 2 500 inštalácií PaperCut a 47 percent z nich beží na verzii 23 alebo staršej, pre ktorú oprava neexistuje. Konečný cieľ útočníkov nie je známy.

## Čo robiť

Správcovia by mali obmedziť prístup k webovému rozhraniu, nainštalovať najnovšiu záplatu aj vtedy, ak majú staršie, a pred aktualizáciou uložiť záznamy. Znakom napadnutia môže byť služba Windows s názvom "Remote Access Service", ktorá spúšťa SimpleService.exe, a neočakávané inštalácie AnyDesk. Napadnuté servery treba obnoviť z čistej zálohy. PaperCut nie je terčom prvýkrát: v roku 2023 partneri skupín Clop a LockBit zneužili staršie chyby PaperCut na nasadenie ransomvéru.

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/08/31/papercut-attack-remote-access-tools/), 31. augusta 2026
