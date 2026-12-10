---
title: "Prvá beta Androidu 18 chráni pred NFC relay podvodmi novými povoleniami a prináša dekodér PNG v Ruste"
description: "Prvá beta Androidu 18 viaže platobné NFC funkcie na nové povolenia, v Skia nahrádza libpng implementáciou v Ruste a sprísňuje predvolené nastavenie WebView."
cover: "/images/library/lib-mobile-android/cover.webp"
coverAlt: "Tri smartfóny s Androidom"
coverCredit: "Foto: Samsung Galaxy Note 10 & Google / Wikimedia Commons, CC BY 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Android_phones.jpg"
tags: [it-správy, android, bezpečnosť]
date: 2026-12-10 07:34
---

Google vydal prvú betu Androidu 18 a viaceré jej zmeny sa zameriavajú na bezpečnostné problémy, ktoré v posledných rokoch poškodili používateľov Androidu. Aktualizáciu zverejnenú 4. decembra 2026 oznámil Matthew McCullough, viceprezident pre produktový manažment Android Developer. Prináša nové ochrany proti NFC relay útokom na bezkontaktné platby, v grafickom engine Skia nahrádza knižnicu libpng napísanú v C++ implementáciou v Ruste a mení predvolené nastavenie WebView, ktoré mohlo ohroziť dáta aplikácií.

"Today we're releasing the first Beta of Android 18, continuing our work to build a platform that prioritizes privacy, security, and refined performance," uvádza sa v príspevku na blogu Android Developers, teda že Google vydáva prvú betu a pokračuje v budovaní platformy zameranej na súkromie, bezpečnosť a výkon. Beta 1 zodpovedá API úrovni 38 a je dostupná pre podporované telefóny Pixel cez program Android Beta alebo cez obrazy emulátora v Android Studiu.

## Uzamknutie platobného NFC

NFC relay podvody sa stali bežným spôsobom krádeží z bezkontaktných kariet. Škodlivá aplikácia v telefóne obete zachytáva živé údaje karty a v reálnom čase ich posiela zločincom, ktorí ich použijú na platobnom termináli alebo v bankomate s NFC. Podľa The Hacker News na tejto technike stavajú rodiny androidového malvéru, ako je WindRelay.

Android 18 zavádza to, čo Google nazýva "granular permission gating for financial Application Identifiers (AIDs)", teda podrobné viazanie finančných identifikátorov aplikácií na povolenia. Prístup k platobným NFC funkciám sa presúva za dve nové povolenia normálnej úrovne:

- `android.permission.NFC_PAYMENT_AID_CE` pre služby Host Card Emulation, vďaka ktorým telefón funguje ako platobná karta.
- `android.permission.NFC_PAYMENT_AID_READER` pre aplikácie v režime čítačky, ktoré komunikujú s externými platobnými kartami.

Nová metóda `NfcAdapter.getAidsForPaymentPermission()` umožňuje aplikáciám zistiť, ktoré chránené prefixy platobných AID platforma vynucuje. Cieľom je sťažiť aplikácii bez legitímnej platobnej úlohy nenápadné čítanie alebo emuláciu kariet.

## Rust namiesto libpng v Skia

Spracovanie obrázkov je klasickým zdrojom chýb poškodenia pamäte, pretože aplikácie často zobrazujú obrázky z nedôveryhodných zdrojov. V Androide 18 používa Skia, 2D grafická knižnica stojaca za veľkou časťou vykresľovania v Androide, namiesto libpng implementáciu PNG v Ruste na dekódovanie a kódovanie súborov PNG a obrázkov PNG vložených do súborov ICO.

Google opisuje zmenu ako priamu náhradu so zhodou v pixeloch aj funkciách vrátane prvkov NinePatch, gainmap a HDR metadát. Podľa McCullougha má pomôcť "harden apps against memory-corruption vulnerabilities when rendering untrusted image data", teda posilniť aplikácie proti zraniteľnostiam poškodenia pamäte pri vykresľovaní nedôveryhodných obrázkov.

## WebView a ďalšie zmeny

Pre aplikácie cielené na Android 18 sa predvolená hodnota `WebSettings.getAllowContentAccess()` mení z true na false. "When allowContentAccess is disabled, WebView blocks all attempts to access content:// URIs," uvádza Google, teda WebView zablokuje všetky pokusy o prístup k content:// URI. Týka sa to volania `loadUrl()`, iframov, obrázkov, `fetch()` aj ďalších webových API a bráni škodlivému webovému obsahu zneužiť oprávnenia aplikácie na prístup k jej lokálnym dátam. Aplikácie cielené na API 38 budú mať obmedzené aj implicitné URI oprávnenia, Beta 1 to však ešte nevynucuje.

Beta tiež prináša mäkké pamäťové limity pre jednotlivé procesy služieb na pozadí, predvolene zapnutý časový garbage collection v runtime ART, vloženú dlaždicu fotoaparátu vo Photo Pickeri a vylepšenia okien v desktopovom režime.

Google plánuje betaverzie každé dva týždne a stabilitu platformy, keď budú API a správanie voči aplikáciám finálne, chce dosiahnuť vo februári 2027. Finálne vydanie má podľa blogu nasledovať o "several months", teda o niekoľko mesiacov neskôr.

## Čo to znamená pre vašu firmu

Banky, poskytovatelia platieb a vývojári fintech aplikácií by mali svoje NFC procesy otestovať na Beta 1 už teraz. Ak aplikácia používa Host Card Emulation alebo číta platobné karty, bude musieť deklarovať nové povolenia, inak po prechode na novú úroveň API platobné funkcie pravdepodobne prestanú fungovať.

Vývojári aplikácií, ktoré cez WebView zobrazujú lokálne súbory, by mali overiť, či sa spoliehajú na prístup k content URI, a ak ho potrebujú, nastaviť ho výslovne. Pre ostatných je dekodér PNG v Ruste ochranou, ktorá prichádza bez zmeny kódu. Firmy, ktoré spravujú flotily zariadení s Androidom, môžu po príchode Androidu 18 očakávať menej príležitostí na jeden typ kartových podvodov, staršie telefóny bez aktualizácie však zostanú zraniteľné.

Zdroj: [Android Developers Blog](https://developer.android.com/about/versions/18/blog-beta1), [The Hacker News](https://thehackernews.com/2026/12/google-releases-android-18-beta-1-with.html)
