---
title: "Hackerská skupina Patchwork zaútočila na 123 organizácií zadnými vrátkami BADNEWS"
description: "Podľa Group-IB sa skupina napojená na Indiu zamerala najmä na pakistanské štátne inštitúcie a posielala e-maily z ukradnutých schránok."
cover: "/images/library/lib-security-hacker-conf/cover.webp"
coverAlt: "Tímy na hackerskej súťaži capture-the-flag na DEF CON"
coverCredit: "Foto: Tony Webster / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:DARPA_Cyber_Grand_Challenge_CTF_(Capture_the_Flag)_at_DEF_CON_24.jpg"
tags: [it-správy, bezpečnosť, špionáž]
date: 2026-12-08 07:09
---

Kyberšpionážna skupina známa ako Patchwork sa v phishingových kampaniach zamerala na 123 organizácií, najmä v Pakistane, a infikovala ich svojimi dlhoročne používanými zadnými vrátkami BADNEWS. Vyplýva to z výskumu spoločnosti Group-IB, o ktorom 7. decembra 2026 informoval web The Hacker News. Viac než 100 cieľov je v Pakistane a zhruba tri pätiny z nich tvoria federálne a provinčné štátne orgány.

Patchwork je skupina napojená na Indiu, ktorá je známa aj pod menami Chinastrats, Dropping Elephant, Louse, Operation Hangover, Quilted Tiger a Zinc Emerson.

## Na koho útočili

Okrem pakistanských úradov sú medzi obeťami súkromné firmy, poskytovatelia internetu a telekomunikační operátori. V Číne sa skupina zamerala na univerzity, výskumné inštitúcie, letecké a energetické firmy. Na Srí Lanke boli cieľom príslušníci ozbrojených síl.

## Ako útoky fungujú

Phishingové e-maily prichádzajú zo skutočných schránok, ktoré útočníci predtým ovládli, a preto sa ťažšie odhaľujú. Tvária sa ako bežná obchodná pošta, napríklad podklady na výročné valné zhromaždenie.

Každá správa obsahuje v prílohe alebo cez odkaz archív RAR chránený heslom, ktoré je uvedené priamo v texte. V archíve je škodlivý odkaz systému Windows (súbor LNK). Po otvorení spustí zahmlený kód v PowerShelli, ktorý:

- zobrazí obeti návnadový dokument,
- stiahne legitímny spustiteľný súbor spolu so škodlivou knižnicou DLL,
- vytvorí naplánovanú úlohu, ktorá sa spúšťa každú minútu.

Legitímny program potom načíta podvrhnutú knižnicu DLL (DLL side-loading), ktorá dešifruje BADNEWS a spustí ho v pamäti. Naplánované úlohy sa maskujú ako aktualizačné nástroje Google a Microsoft s názvami ako GoogleUpdateTask a MicrosoftEdgeUpdateTask.

## Zadné vrátka BADNEWS

BADNEWS zbiera informácie o systéme a s riadiacim serverom komunikuje cez HTTPS. Dokáže spúšťať príkazy cez cmd.exe, nahrávať a sťahovať súbory, spúšťať programy, robiť snímky obrazovky a zaznamenávať stlačenia kláves. Podľa The Hacker News tento malvér od roku 2015 používa výhradne Patchwork. Názov dostal podľa toho, že riadiace servery hľadá cez RSS kanály, fóra, blogy a dynamické DNS. Spoločnosť Forcepoint ho v roku 2016 opísala ako nástroj „schopný spúšťať ľubovoľné príkazy, robiť snímky obrazovky a sám sa aktualizovať“.

K širšej výbave skupiny patria aj Quasar RAT, Brute Ratel C4, xRAT, NDiskMonitor, EyeShell, PGoShell, Protego a VajraSpy.

## Čo prezradili odkryté pracovné priečinky

Group-IB našiel aj verejne dostupné pracovné priečinky útočníkov. Súbor creds_huge.txt obsahoval 65 schránok a 1 200 hesiel, súbor creds_focus.txt 20 schránok a 400 hesiel. Oba naznačujú útoky typu password spraying na e-mailové účty.

V druhom priečinku boli skripty na prieskum, útoky na prihlasovanie do webmailu, SSH a databáz a na zneužitie systémov Roundcube, Zimbra a ďalších služieb dostupných z internetu. Podľa Group-IB sa útočníci pokúšali nahrať webshelly v PHP a JSP cez HTTP PUT, WebDAV a nahrávacie formuláre aplikácií. Zneužili aj funkciu Cisco Smart Install na získanie konfigurácie sieťových zariadení.

## Susedná kampaň

The Hacker News opísal aj aktivitu skupiny Bitter, známej tiež ako Manlinghua, ktorá sa takisto zameriava na južnú Áziu. Podľa 360 Advanced Threat Research Institute útočila Bitter od 28. októbra do 17. novembra 2026 na nemenovanú čínsku organizáciu. Používala vzdialenú plochu, naplánovanú úlohu VerifiedUpdaterTaskMachine napodobňujúcu Microsoft OneDrive, zadné vrátka a pokusy o presun v sieti.

## Čo to znamená pre vašu firmu

Väčšina organizácií nie je cieľom štátom podporovanej špionáže, no techniky z tejto kampane sú bežné a obrana proti nim je lacná.

- Buďte opatrní pri archívoch chránených heslom v e-mailoch, najmä ak je heslo v tej istej správe. Mnohé filtre do nich nevidia.
- Blokujte alebo sledujte súbory LNK z e-mailu a PowerShell, ktorý spúšťajú.
- Skontrolujte naplánované úlohy, ktoré bežia každú minútu alebo sa z nezvyčajných ciest vydávajú za aktualizácie prehliadačov.
- Chráňte schránky pomocou MFA a pravidiel na blokovanie účtov. Zoznamy hesiel skupiny Patchwork ukazujú, že password spraying proti webmailu stále funguje.
- Rýchlo aktualizujte poštové servery dostupné z internetu, napríklad Roundcube a Zimbra, a vypnite Cisco Smart Install tam, kde ho nepotrebujete.

Zdroj: [The Hacker News](https://thehackernews.com/2026/12/patchwork-hackers-target-123.html), [Group-IB](https://www.group-ib.com/blog/patchwork-exposed/)
