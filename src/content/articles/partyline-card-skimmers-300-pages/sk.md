---
title: "Kód kradnúci údaje o kartách našli na viac než 300 platobných stránkach"
description: "Guardio Labs spája napadnuté platobné stránky v ôsmich krajinách s operáciou PartyLine. Útočníci menia najmä skripty a formuláre, ktoré zdieľa mnoho webov."
cover: "/images/library/lib-payment-terminal/cover.webp"
coverAlt: "Platobný terminál na karty s PIN klávesnicou"
coverCredit: "Foto: Santeri Viinamäki / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:IZettle_PIN_payment_terminal.jpg"
tags: [it-správy, security, ecommerce]
date: 2026-12-25 07:37
image: /articles/partyline-card-skimmers-300-pages/share-sk.jpg
---

Na viac než 300 platobných stránok v ôsmich krajinách sa dostal kód, ktorý kradne údaje z platobných kariet. Vyplýva to z výskumu Guardio Labs, o ktorom 24. decembra 2026 informoval portál The Hacker News. Operácia s názvom PartyLine zasiahla portály na platenie parkovacích pokút, účtov za energie, okresných daní z nehnuteľností, sociálneho poistenia aj telefónneho kreditu pre väzňov. Medzi obeťami sú aj predajcovia lístkov a platforma pre viac než 220 obchodov s nábytkom.

## Jeden dodávateľ, množstvo obetí

Útočníci často nemusia prelomiť každý web zvlášť. Stačí im upraviť súbor alebo formulár, ktorý mnohé weby načítavajú od rovnakého poskytovateľa.

- **Payway.** V prvej vlne, opísanej v novembri, zmenili platobný formulár tohto spracovateľa platieb. Ohrozených bolo asi 80 webov amerických novín vrátane Boston Herald, Denver Post a New York Daily News. Škodlivý riadok zmizol 19. novembra.
- **RenCommerce.** Kód pribudol do súboru jQuery, ktorý platforma posiela obchodom s nábytkom. Údaje ukradne už vtedy, keď zákazník prejde kurzorom nad tlačidlo objednávky, kliknúť nemusí.
- **ArrowPOS.** Spoločný skript objednávkového systému pre reštaurácie rozniesol kód asi na 290 stránok.
- **UserWay.** Kód bol pripojený k rozšírenému doplnku tejto firmy na zlepšenie prístupnosti webu.

Prípad ArrowPOS ukazuje, akí vytrvalí útočníci sú. Podľa bezpečnostnej firmy Reflectiz bol súbor napadnutý 7. decembra, 11. decembra ho nahradila čistá verzia a 16. decembra bol napadnutý znova. Tento stav trval aj 20. decembra. Či tam naozaj došlo ku krádeži údajov o kartách, Reflectiz nezistil.

## Ako sa kód skrýva

Zavádzač čaká, kým sa na stránke objaví pole pre údaje o karte. Vo väčšine verzií potom otvorí dátový kanál WebRTC na server útočníkov cez port UDP 40000 a prijme cez neho samotný škodlivý kód. Nástroje, ktoré sledujú bežné webové požiadavky, si to nemusia všimnúť.

Yuval Barkan, viceprezident Guardio pre výskum a inovácie, hovorí, že server najprv skontroluje stránku, IP adresu a prehliadač a až potom niečo pošle. Jedna zachytená verzia s veľkosťou asi 2,7 KB zbiera číslo karty, platnosť a CVV, na požiadanie aj meno, e-mail, telefón a adresu.

Guardio od 10. novembra do 18. decembra napočítal vyše 1,69 milióna požiadaviek na zavádzač. Údaj hovorí o tom, koľkokrát sa kód načítaval, a nerovná sa počtu ukradnutých kariet.

## Prienik so staršími zisteniami

Výsledky sa čiastočne prekrývajú s prácou firiem Reflectiz, Report URI, Source Defense, Jscrambler a Sansec. Minulý týždeň sme písali o [skimmeroch maskovaných ako Vue, jQuery a Bootstrap](/sk/articles/jsdelivr-webrtc-card-skimmers/) na jsDelivr a na CDN obchodného reťazca Lowe's. Sansec sleduje útočníka pod menom QuickFetch a tvrdí, že je aktívny najmenej od júna.

## Čo to znamená pre vašu firmu

Ak prijímate platby kartou online, cudzí skript v pokladni je aj vaším rizikom. Z odporúčaní výskumníkov začnite týmito krokmi:

- Spíšte všetky skripty, ktoré sa na platobných stránkach načítavajú, a odstráňte tie, ktoré tam nepotrebujete.
- Zafixujte verzie knižníc, overujte ich a sledujte zmeny v kópiách uložených u iných.
- Sledujte v pokladni spojenia WebRTC a v pravidlách Content Security Policy nedávajte príliš široké povolenia.
- Testujte aj košík a pokladňu. Reflectiz upozorňuje, že nástroje, ktoré načítajú iba úvodnú stránku, tento kód nikdy neuvidia.

Ak ste od 7. decembra objednávali cez stránku reštaurácie na systéme ArrowPOS, prezrite si výpis z karty a neznáme platby nahláste banke.

Zdroje: [The Hacker News](https://thehackernews.com/2026/12/hackers-plant-card-skimming-loaders-on.html), [Hackread](https://hackread.com/reflectiz-finds-payment-card-skimmer-hidden-in-arrowpos-code-exposing-290-restaurant-ordering-pages/)
