---
title: "Deväť spravodajských webov šírilo kód na útoky na iPhony, zistila firma iVerify"
description: "DarkSword kradne správy, heslá a údaje kryptopeňaženiek z iPhonov so staršími verziami iOS 18. Na iOS 26 a novšie systémy útočníci necielili."
cover: "/images/library/lib-mobile-smartphones-2/cover.webp"
coverAlt: "Smartfóny s rôznymi operačnými systémami"
coverCredit: "Foto: Carlos Varela / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Various_smartphones_-_Android,_Blackberry,_Windows_Phone,_and_iOS.jpg"
tags: [it-správy, security, apple]
date: 2026-12-24 07:42
image: /articles/darksword-iphone-news-sites/share-sk.jpg
---

Deväť spravodajských webov v šiestich krajinách podsúvalo návštevníkom kód útočiaci na iPhony, tvrdí firma iVerify, ktorá sa venuje bezpečnosti mobilov. Weby pôsobia v Spojených arabských emirátoch, Turecku, Argentíne, Venezuele, Nigérii a Gruzínsku. Útočníci použili dve známe sady nástrojov, DarkSword a Coruna, proti telefónom bez aktualizácií.

## Ako útok fungoval

Návštevníci nemuseli nič sťahovať. Útočníci vložili do kódu webov neviditeľný rám s veľkosťou jedného pixela. Ten načítal stránku, ktorá zistila verziu iOS a podľa nej vybrala, čo do telefónu pošle. Používateľom prehliadača Chrome na iPhone sa zobrazila výzva, aby stránku otvorili v Safari.

Najdlhšie bol zasiahnutý web Khaleej Times zo Spojených arabských emirátov. Všetkých 37 súborov JavaScript v jeho sieti na doručovanie obsahu nieslo skrytý rám od 28. novembra do 10. decembra. Na ostatných ôsmich weboch sa kód prvýkrát objavil medzi 2. a 7. decembrom. Zasiahnutá bola aj úvodná stránka medzinárodnej siete škôl SABIS.

Do 11. decembra kód zmizol zo všetkých kontrolovaných webov okrem jedného spravodajského. Koľko telefónov sa nakazilo, zdroje neuvádzajú.

## Ktoré iPhony boli ohrozené

- DarkSword útočil na iOS 18.1.1, 18.4.0-18.6.2 a 18.7.0-18.7.2.
- Verzie iOS 13.0-17.2.1 smerovali na sadu Coruna, pri nej však analytici videli iba falošnú stránku.
- Systém iOS 26 a novší, ako aj všetky ostatné verzie nedostali nič.

Podľa iVerify útočníci nepoužili žiadnu novú zraniteľnosť iOS. Aktualizovaný telefón teda nebol cieľom.

## Čo útočníci berú

DarkSword zbiera množstvo údajov. Hľadá heslá uložené v kľúčenke, správy SMS a iMessage, komunikáciu z WhatsAppu a Telegramu, e-maily, poznámky, kontakty, históriu hovorov a polohy. Berie aj údaje zo Safari, heslá k sieťam Wi-Fi, súbory z iCloud Drive, skryté fotografie a dáta kryptopeňaženiek.

Kampaň iVerify so strednou mierou istoty pripisuje prevažne čínsky hovoriacej zločineckej skupine, ktorej ide o peniaze a ktorej členovia zdieľajú jednu sadu nástrojov. Ide o vlastné hodnotenie firmy, ktorá zároveň predáva ochranu mobilov.

## Súčasť väčšej vlny

V novembri útočníci napadli službu Optimizely, ktorú mnohé weby používajú na testovanie. Incident zasiahol 188 webov vrátane CNN a BBC. Spolu s ním iVerify počíta najmenej 19 zasiahnutých spravodajských médií. Nástroje boli podľa firmy pravdepodobne rovnaké, no dôkaz, že za oboma útokmi stáli tí istí ľudia, nemá.

Podobnú aktivitu vidia aj iní. Kaspersky podľa The Hacker News opísal samostatnú kampaň, ktorá preberá účty na Instagrame a Telegrame a cieli na peňaženky ako Coinbase a MetaMask. ESET našiel podvodnú aplikáciu, ktorá ide po údajoch z viac ako 150 aplikácií kryptopeňaženiek.

Firma iVerify vysvetľuje, že každým krokom si útočníci rozširujú dosah a novú zraniteľnosť na to nepotrebujú.

## Čo to znamená pre vás

Otvorte v iPhone Nastavenia, Všeobecné, Aktualizácia softvéru a nainštalujte najnovšiu verziu. Firma iVerify odporúča iOS 26, prípadne aspoň iOS 18.7.7, ak váš telefón novší systém nepodporuje. Ak vám hrozí vyššie riziko, napríklad pre vašu prácu, zapnite si aj režim blokovania.

Ak ste niektorý zo zasiahnutých webov navštívili so staršou verziou, najprv telefón aktualizujte. Stopy útoku môžu zmiznúť v priebehu niekoľkých dní, preto neskoršia čistá kontrola veľa nedokazuje. Ak kontrola niečo nájde, zmeňte heslá uložené v telefóne a kryptomeny presuňte do novej peňaženky.

Ak prevádzkujete web, prejdite si externé skripty a odstráňte tie, ktoré už nepotrebujete. Porovnajte súbory JavaScript, ktoré dostávajú návštevníci, s originálmi a pomocou pravidiel CSP obmedzte, aké rámy sa môžu načítať. Aktualizujte redakčný systém aj doplnky a zmažte neznáme správcovské účty.

Zdroje: [iVerify](https://www.iverify.com/blog/ios-exploit-kits-global-news-sites), [The Hacker News](https://thehackernews.com/2026/12/hackers-deploy-darksword-on-news-sites.html)
