---
title: "Microsoft vydal mimoriadnu opravu ďalšej aktívne zneužívanej zero-day chyby v IIS"
description: "Dva dni po Patch Tuesday Microsoft mimo plánu opravil zneužívanú chybu v IIS, ktorú našiel pri vyšetrovaní útokov cez zraniteľnosť NemesIIS."
cover: "/images/library/lib-hw-server/cover.webp"
coverAlt: "Blade servery v racku"
coverCredit: "Foto: devopstom / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Viglen_blade_servers.jpg"
tags: [it-správy, bezpečnosť, microsoft, iis]
date: 2026-12-12 07:47
image: /articles/microsoft-second-iis-zero-day/share-sk.jpg
---

Microsoft vo štvrtok 10. decembra vydal mimoriadne bezpečnostné aktualizácie, ktoré opravujú novú zero-day zraniteľnosť vo webovom serveri Internet Information Services (IIS). Útočníci ju už zneužívajú. Chyba s označením CVE-2026-105519 a skóre CVSS 8,1 prišla len dva dni po decembrovom Patch Tuesday, keď firma opravila NemesIIS, inú kritickú chybu v IIS, ktorá je tiež masívne zneužívaná.

Podľa BleepingComputer Microsoft novú zraniteľnosť objavil pri vyšetrovaní NemesIIS (CVE-2026-142748). Firma o aktívnom zneužívaní vie, no neuviedla, kedy útoky prvý raz zaznamenala, kto za nimi stojí ani či bola chyba verejne známa ešte pred opravou.

## Ako chyba funguje

CVE-2026-105519 vychádza z nesprávneho vyhodnotenia ekvivalencie ciest v IIS. Neautentifikovaný útočník ju môže zneužiť na diaľku, bez interakcie používateľa, špeciálne pripravenou sieťovou požiadavkou na zraniteľnú aplikáciu IIS. Podmienkou je, aby cieľová aplikácia používala autentifikáciu ASP.NET Forms spolu s obmedzením prístupu nastaveným v konfigurácii pre chránený koncový bod.

Dopad závisí od aplikácie. The Hacker News uvádza obídenie obmedzení prístupu, únik citlivých údajov, prístup k chráneným funkciám, odopretie služby aj vzdialené spustenie kódu. Chybu podľa Microsoftu našli jeho zamestnanci Kyle Huang a Yizhou Feng spolu s Yangzhengom Li.

Americká agentúra pre kybernetickú bezpečnosť CISA zaradila chybu do katalógu aktívne zneužívaných zraniteľností a federálne civilné úrady musia opravy nasadiť do 13. decembra 2026.

## Aktualizácie pre Windows 10, 11 a Server

Microsoft vydal kumulatívne aktualizácie pre podporované verzie Windows a Windows Server. Podľa zoznamu BleepingComputer ide napríklad o KB5143578 pre Windows 11 26H1, KB5143579 pre Windows 11 24H2, 25H2 a 26H2, KB5143580 pre Windows Server 2025 a KB5143584 pre Windows Server 2022, plus samostatné balíky hotpatch. Keďže aktualizácie sú kumulatívne a obsahujú aj opravu NemesIIS, správcovia, ktorí vynechali Patch Tuesday, môžu nainštalovať obe opravy naraz.

## Útoky cez NemesIIS pokračujú

Nová zero-day chyba prichádza v čase, keď útočníci stále zneužívajú NemesIIS, kritickú chybu v ASP.NET so skóre 9,8, ktorú Microsoft opravil v rámci Patch Tuesday 8. decembra. Podľa The Hacker News bezpečnostná firma Huntress k 10. decembru videla 3 247 zasiahnutých serverov a Previdian zaznamenal 20 193 pokusov o zneužitie z 1 037 IP adries v 53 krajinách. Microsoft v pokynoch k novej chybe najprv uviedol detekcie Defendera súvisiace s NemesIIS, neskôr ich nahradil detekciou „Exploit:Win32/IISMemLeak.BT“.

Firma Censys, ktorá skenuje internet, eviduje približne 2 milióny hostiteľov IIS a 17,8 milióna webových prezentácií na IIS. Zhruba 72 000 hostiteľov, teda necelé 4 percentá, a 520 000 webov zobrazuje prihlasovaciu stránku s autentifikáciou Forms. Censys upozorňuje, že nejde o počet zraniteľných serverov.

## Čo to znamená pre vašu firmu

Ak vaša firma prevádzkuje na IIS verejný web, intranet alebo podnikovú aplikáciu, tento týždeň priniesol dve zneužívané chyby za sebou. Najprv aktualizujte servery IIS dostupné z internetu a kritické systémy a overte, že reštart naozaj prebehol, pretože ochrana podľa Microsoftu začne platiť až potom.

Samotná aktualizácia nemusí stačiť. Microsoft odporúča na serveroch s klasickým ASP.NET na .NET Framework preveriť, či neboli ukradnuté strojové kľúče ASP.NET. S ukradnutými kľúčmi si útočníci môžu udržať prístup aj po oprave, preto kompromitované kľúče vymeňte podľa pokynov Microsoftu a server pred označením za čistý preskúmajte. Organizácie s Azure Front Door môžu počas nasadzovania aktualizácií blokovať útoky vlastným pravidlom webového aplikačného firewallu. Ak vám aplikácie na IIS prevádzkuje externý dodávateľ, požiadajte ho o potvrdenie, že sú nainštalované obe decembrové opravy.

Zdroj: [BleepingComputer](https://www.bleepingcomputer.com/news/security/microsoft-releases-emergency-patch-for-new-iis-zero-day-exploited-in-attacks/), [The Hacker News](https://thehackernews.com/2026/12/microsoft-releases-emergency-patch-for.html), [Help Net Security](https://www.helpnetsecurity.com/2026/12/09/nemesiis-cve-2026-142748-december-2026-patch-tuesday/)
