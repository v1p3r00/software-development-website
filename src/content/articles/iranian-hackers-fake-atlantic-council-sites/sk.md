---
title: "Údajne iránski hackeri používajú falošné weby Atlantic Council a CBS News na inštaláciu zadných vrátok"
description: "Bezpečnostná firma Iru uvádza, že falošné stránky na stretnutia a registráciu hostí nútia expertov think-tankov vložiť príkazy, ktoré nainštalujú zadné vrátka na macOS a Windows."
cover: "/images/library/lib-reverse-engineering/cover.webp"
coverAlt: "Detail elektronickej dosky plošných spojov"
coverCredit: "Foto: Martin Brown / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:A2_MODULE_CIRCUIT_BOARD_-_NARA_-_17426419.jpg"
tags: [it-správy, bezpečnosť, špionáž, macos]
date: 2026-12-21 07:25
image: /articles/iranian-hackers-fake-atlantic-council-sites/share-sk.jpg
---

Údajne iránska špionážna skupina vytvorila napodobeniny webov think-tanku Atlantic Council a CBS News, aby infikovala politických expertov zadnými vrátkami na macOS a Windows. Vyplýva to z výskumu bezpečnostnej firmy Iru zverejneného tento týždeň. Falošné stránky sa vydávajú za portály na stretnutia a formuláre na registráciu hostí a používajú trik typu ClickFix, ktorý návštevníka vyzve, aby vložil príkaz do vlastného Terminalu alebo okna Spustiť vo Windows. Cieľom sú pracovníci think-tankov, bývalí vládni úradníci, akademici a ďalší experti, ktorých novinári oslovujú s prosbou o komentár.

## Ako návnada funguje

Falošná stránka Atlantic Council je portál na stretnutia na podobne znejúcej doméne. Po príchode zobrazí falošnú kontrolu Cloudflare. Na Macu kontrola žiada používateľa, aby vložil príkaz do Terminalu, ktorý stiahne aplikáciu RandApp. Podľa nej Iru kampaň pomenovala. RandApp potom podľa The Hacker News nainštaluje zadné vrátka, ktoré Iru nazýva DotNetAgent a ktoré sú postavené na technológii .NET Native AOT od Microsoftu.

Napodobenina CBS News na doméne s koncovkou .date neskôr hostila falošný formulár s pozvánkou pre hostí. Kampaň bola „postavená tak, aby zasiahla pracovníkov think-tankov, bývalých úradníkov a externých expertov“, píše výskumník Iru Cristian Molina, ako ho cituje CyberScoop.

## Čo malvér robí

Na macOS sa DotNetAgent inštaluje ako LaunchAgent s názvom com.updatechecker.myrandapp. Každých 300 sekúnd kontaktuje riadiaci server, pred každou kontrolou s náhodným čakaním 60 až 120 sekúnd. Dokáže spúšťať príkazy a sťahovať aj nahrávať súbory.

Používatelia Windows dostanú iný nástroj s rovnakými schopnosťami, zadné vrátka napísané v C++ v súbore umpdc.dll. S DotNetAgentom nezdieľajú žiadny kód. Príkaz ClickFix vo Windows stiahne niekoľko súborov, jeden skopíruje do profilu používateľa a spustí ho ako PowerShell. Tento zavádzač vyberá zadné vrátka podľa presnej veľkosti 355 840 bajtov. Pretrvanie v systéme zabezpečuje únos COM objektu a naplánovaná úloha „Check System Updates“, ktorá každých päť minút spúšťa legitímnu súčasť Windows DataExchangeHost.exe vedľa škodlivej knižnice DLL. Iru predpokladá techniku DLL sideloading, nepotvrdila ju však.

## Prečo výskumníci ukazujú na Irán

Pripisovanie je opatrné. Podľa CyberScoop Iru hodnotí prepojenie na iránsku vládu so strednou istotou a okruh cieľov s vysokou istotou. Časť dôkazov tvorí načasovanie. Registrácie domén sa začali 17. februára 2026, pár dní pred začiatkom amerických a izraelských útokov na Irán, a pokračovali do konca júla. Šírenie malvéru siaha podľa The Hacker News do júla a falošný portál Atlantic Council sa používal od 13. augusta.

„Infraštruktúra kampane sleduje vojnový kalendár,“ píše Molina. Poznamenáva tiež, že jedno z prepojení medzi vzorkami „stojí len na veľkosti, keďže VirusTotal nemá kópiu súboru wsmsvc.b“, jedného zo stiahnutých súborov. Nie je jasné, či útoky viedli k skutočnému kompromitovaniu niektorého z cieľov.

Podľa Iru nemajú CBS News, Atlantic Council ani RAND Corporation s kampaňou nič spoločné.

## Čo to znamená pre vašu firmu

Útoky ClickFix fungujú, pretože škodlivý príkaz spustí obeť sama, a tak môžu prekĺznuť popri bezpečnostných nástrojoch, ktoré sledujú sťahovanie súborov a prílohy e-mailov. Iru radí bezpečnostným tímom think-tankov, politických organizácií a médií, aby každú stránku na stretnutia alebo registráciu hostí, ktorá žiada vložiť príkaz do Terminalu alebo okna Spustiť, považovali za škodlivú. Rovnaké pravidlo platí pre každú firmu, žiadna skutočná stránka ani overovacia kontrola to nepotrebuje. Zamestnanci, ktorí dostávajú pozvánky od známych organizácií, by mali dôkladne skontrolovať doménu a v prípade pochybností overiť pozvánku cez známy kontakt.

Zdroj: [The Hacker News](https://thehackernews.com/2026/12/suspected-iranian-hackers-use-fake.html), [CyberScoop](https://cyberscoop.com/iranian-hackers-fake-cbs-news-atlantic-council-randapp-dotnetagent/)
