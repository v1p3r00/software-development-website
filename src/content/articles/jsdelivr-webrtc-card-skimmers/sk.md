---
title: "Skimmery kariet sa vydávajú za Vue, jQuery a Bootstrap na jsDelivr a CDN Lowe's, kradnú cez WebRTC"
description: "Výskumníci našli na ôsmich weboch skimmer maskovaný ako populárne JavaScript knižnice. Upravený súbor na CDN Lowe's posielal údaje o kartách cez WebRTC."
cover: "/images/library/lib-payment-terminal/cover.webp"
coverAlt: "Platobný terminál na karty s PIN klávesnicou"
coverCredit: "Foto: Santeri Viinamäki / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:IZettle_PIN_payment_terminal.jpg"
tags: [it-správy, bezpečnosť, e-commerce, magecart]
date: 2026-12-18 07:11
image: /articles/jsdelivr-webrtc-card-skimmers/share-sk.jpg
---

Útočníci skrývajú skimmery platobných kariet do súborov, ktoré vyzerajú ako populárne JavaScript knižnice, a doručujú ich cez dôveryhodné siete na doručovanie obsahu (CDN). Vyplýva to z výskumov, ktoré 17. decembra 2026 zhrnul web The Hacker News. Bezpečnostná firma Reflectiz našla na ôsmich weboch skimmer maskovaný ako Vue, jQuery a Bootstrap, ktorý sa načítaval z verejnej CDN jsDelivr. Nezávisle od toho Report URI zistila, že na vlastnej CDN amerického reťazca Lowe's bol upravený súbor, ktorý načítal skimmer posielajúci ukradnuté údaje cez WebRTC namiesto bežných webových požiadaviek.

## Kampaň cez jsDelivr

Výskumník Reflectiz Or Sahar uvádza, že kód je maskovaný ako Vue, jQuery a Bootstrap. Na šiestich z ôsmich webov bol skript vložený do HTML platformy. Načítanie kontaktného obrázka v pätičke stránky spôsobilo, že prehliadač stiahol skript, kliknutie nebolo potrebné. Šesť regionálnych webov používalo rôzne obrázky, ktoré všetky viedli k rovnakému súboru vue.global.prod.js s veľkosťou 12 099 bajtov.

Štatistiky jsDelivr ukazujú 240 383 požiadaviek za 30 dní na deväť súborov spojených s kampaňou. Účty na GitHube, kde boli škodlivé súbory, sú už odstránené. jsDelivr doručuje súbory priamo z GitHubu a npm, takže útočníci ním môžu šíriť kód z dôveryhodnej domény.

Technika pripomína kampaň PaperCut, ktorú v novembri opísala firma Guardio. Vtedy bolo cieľom asi 80 amerických spravodajských webov vrátane Boston Herald, Denver Post a New York Daily News, a to cez spoločný pokladničný formulár platobného spracovateľa Payway. Zmena jedného riadku pridala značku skriptu odkazujúcu na 12 KB súbor jQuery.1.3.1.js uložený na GitHube a doručovaný cez jsDelivr.

## Útok na Lowe's

Report URI, služba, ktorú prevádzkuje Scott Helme, zistila, že súbor react@18.3.1.js na vlastnej CDN Lowe's bol upravený 15. decembra 2026. Pozmenený súbor načíta druhý skript z externej domény topadi[.]com a ten potom cez WebRTC stiahne samotný skimmer. Doména vráti skript iba vtedy, keď požiadavka prichádza zo stránky Lowe's, čo sťažuje analýzu.

Skimmer zbieral čísla kariet, dátumy platnosti a kódy CVV, ako aj mená, adresy, telefónne čísla a e-mailové adresy. Škodlivý súbor bol aktívny približne deväť a pol hodiny, kým ho obnovili, a niektoré okrajové servery CDN ho doručovali ešte niekoľko hodín. The Hacker News neuvádza, ako bol súbor upravený.

## Prečo WebRTC

V oboch kampaniach otvorí zavádzač dátový kanál WebRTC na porte UDP 40000 a kód prijatý zo vzdialeného servera spustí cez eval. V prípade Lowe's odchádzajú ukradnuté údaje tiež cez šifrovaný kanál WebRTC, nie cez požiadavku HTTP. Mnohé monitorovacie nástroje a pravidlá Content Security Policy sa sústreďujú na prevádzku HTTP, takže WebRTC ich môže obísť.

Report URI začiatkom decembra opísala aj samostatnú sadu Magecart, ktorá beží na viac než 60 obchodoch na Magente. Upravuje Content Security Policy webu, aby skimmer bežal bez hlásení o porušení, nahrádza pokladničný formulár a škodlivý kód doručí iba raz na jednu IP adresu.

## Čo to znamená pre vašu firmu

- Poznajte všetky skripty tretích strán na pokladničných stránkach vrátane tých z verejných CDN a kde sa dá, pripnite ich ku konkrétnym verziám s hashmi Subresource Integrity.
- Sledujte zmeny skriptov aj na vlastnej CDN. Prípad Lowe's ukazuje, že upraviť sa dajú aj vlastné súbory.
- Na platobných stránkach obmedzte WebRTC a odchádzajúce spojenia cez Content Security Policy a sledujte aj nečakané zmeny samotnej politiky.
- Po incidente overte, že vyprázdnenie cache CDN sa naozaj dostalo na všetky okrajové servery.
- Pri platbách kartou zvážte polia hostované platobnou bránou alebo presmerovanie, aby údaje o karte neprechádzali vašou stránkou. Pomáha to aj s požiadavkami PCI DSS na skripty.

## Čo bude ďalej

Účty na GitHube sú preč, no vzorec falošných súborov knižníc na dôveryhodných CDN sa stále vracia. Zistenia výskumníkov naznačujú, že obrana postavená iba na zoznamoch povolených domén nestačí, keď útočníci doručujú kód z tých istých CDN, ktoré používajú legitímne weby.

Zdroj: [The Hacker News](https://thehackernews.com/2026/12/hackers-abuse-jsdelivr-and-lowes-cdns.html)
