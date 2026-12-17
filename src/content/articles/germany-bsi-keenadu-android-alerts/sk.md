---
title: "Nemecký úrad BSI varuje majiteľov infikovaných tabletov s Androidom cez zadné vrátka malvéru"
description: "BSI od stredy zobrazuje varovania na lacných tabletoch s Androidom infikovaných firmvérovým malvérom Keenadu a využíva pritom kanál samotného malvéru."
cover: "/images/library/lib-security-cctv-2/cover.webp"
coverAlt: "Kamery CCTV na okraji strechy"
coverCredit: "Foto: Fourhazzy / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Closed-circuit_television_(CCTV)_cameras.jpg"
tags: [it-správy, bezpečnosť, malvér]
date: 2026-12-17 07:24
image: /articles/germany-bsi-keenadu-android-alerts/share-sk.jpg
---

Nemecký Spolkový úrad pre informačnú bezpečnosť (BSI) začal v stredu 16. decembra zobrazovať bezpečnostné varovania priamo na zariadeniach s Androidom infikovaných malvérom Keenadu. Ide o zadné vrátka, ktoré sú predinštalované vo firmvéri lacných tabletov. Úrad posiela príkazy cez komunikačný kanál samotného malvéru, takže varovanie na obrazovku vykreslí sám škodlivý kód. Podľa [tlačovej správy BSI](https://www.bsi.bund.de/DE/Service-Navi/Presse/Pressemitteilungen/Presse2026/260316_BSI_informiert_Betroffene_Keenadu.html) úrad varuje používateľov priamo na ich zariadeniach po prvý raz.

## Čo je Keenadu

Keenadu odhalil Kaspersky vo februári 2026. Podľa firmy bol vložený pri zostavovaní firmvéru, teda pri útoku na dodávateľský reťazec. Časť infikovaného firmvéru mala platné podpisy a do zariadení sa dostala cez bezdrôtové aktualizácie. Kód sa vkladá do procesu Zygote, ktorý v Androide spúšťa všetky aplikácie, takže jeho kópia beží v každej aplikácii. Výskumníci uvádzajú, že útočníkom dáva prakticky neobmedzenú kontrolu nad zariadením obete. Doteraz sa podľa [The Hacker News](https://thehackernews.com/2026/12/germany-sends-security-alerts-to.html) využíval najmä na reklamné podvody a presmerovanie vyhľadávania.

Sophos do 4. marca napočítal viac ako 500 infikovaných zariadení na takmer 50 lacných modeloch v 40 krajinách. Kaspersky vo vlastných dátach zaznamenal za prvých desať mesiacov roka 2026 viac ako 220 000 detekcií. BSI nezverejnil, koľko zariadení v Nemecku zasiahol.

## Ako varovanie funguje

Operácia sa začala v máji. Na základe paragrafu 16 zákona o BSI úrad nariadil nemeckým poskytovateľom internetu presmerovať komunikáciu medzi infikovanými zariadeniami a riadiacimi servermi útočníkov na takzvané sinkhole servery, ktoré prevádzkuje BSI. Útočníci tak strácajú prístup a ďalší malvér sa nedá stiahnuť. Opatrenie schválil spolkový splnomocnenec pre ochranu údajov a podporuje ho Deutsche Telekom Security. Záznamy o spojeniach sa mažú najneskôr po troch mesiacoch.

Varovanie je pruh, ktorý sa 15 sekúnd nedá zavrieť. Potom zostane v stavovom riadku pripomienka v nemčine alebo angličtine podľa jazyka zariadenia. Kým infekcia trvá, varovanie sa vracia, najskôr osem hodín po predchádzajúcom. Skutočné upozornenie nikdy nežiada ťuknutie, heslá ani bankové údaje.

Varovanie malvér neodstráni. Ak sa na tablete neobjaví, neznamená to, že je čistý, pretože ho dostanú len zariadenia, ktorých malvér kontaktuje sinkhole. Prezidentka BSI Claudia Plattner hovorí, že mobilné zariadenia sú čoraz častejšie cieľom kybernetických útokov. Rovnakú techniku použili v roku 2024 proti botnetu BADBOX, keď odpojili najmenej 30 000 zariadení v Nemecku.

## Čo majú majitelia robiť

BSI odporúča vypnúť Wi-Fi aj mobilné dáta, nezadávať v zariadení heslá ani bankové údaje a overiť si u výrobcu, či existuje čistý firmvér pre presný model. Heslá k e-mailu, účtu Google, bankovníctvu a ďalším službám treba zmeniť z iného, dôveryhodného zariadenia. Antivírusová kontrola ani obnovenie továrenských nastavení nepomôžu, pretože Keenadu sídli vo firmvéri. Ak čistá aktualizácia neexistuje, zariadenie treba vymeniť. BSI považuje zariadenie za čisté, ak sa dva dni neobjaví nové varovanie.

## Čo to znamená pre vašu firmu

- Lacné tablety neznámych značiek, ktoré slúžia ako kiosky, pokladničné displeje alebo zdieľané zariadenia, predstavujú reálne riziko. Kupujte od výrobcov, ktorí vydávajú aktualizácie firmvéru, a evidujte používané modely.
- Takéto zariadenia držte mimo firemných účtov a internej siete alebo ich oddeľte do samostatnej siete.
- Ak zamestnanec uvidí varovanie BSI na pracovnom zariadení, považujte všetky účty, ktoré na ňom používal, za kompromitované a heslá zmeňte z čistého počítača.

Zdroj: [The Hacker News](https://thehackernews.com/2026/12/germany-sends-security-alerts-to.html), [BSI](https://www.bsi.bund.de/DE/Service-Navi/Presse/Pressemitteilungen/Presse2026/260316_BSI_informiert_Betroffene_Keenadu.html), [Kaspersky Securelist](https://securelist.com/keenadu-android-backdoor/118913/)
