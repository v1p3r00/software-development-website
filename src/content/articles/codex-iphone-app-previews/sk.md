---
title: "Codex Cloud už ukáže živý náhľad aplikácií pre iPhone a iPad aj bez Macu"
description: "Aplikáciu opíšete v ChatGPT, vyskúšate v prehliadači a požiadate o zmeny. Na skutočnú inštaláciu stále potrebujete Mac s Xcode."
cover: "/images/library/lib-mobile-smartphones-2/cover.webp"
coverAlt: "Smartfóny s rôznymi operačnými systémami"
coverCredit: "Foto: Carlos Varela / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Various_smartphones_-_Android,_Blackberry,_Windows_Phone,_and_iOS.jpg"
tags: [it-správy, ai, programming, openai]
date: 2026-12-29 07:28
image: /articles/codex-iphone-app-previews/share-sk.jpg
---

OpenAI pridala do služby Codex Cloud živé náhľady aplikácií pre iPhone a iPad. Codex Cloud je programovací agent, ktorý pracuje na vzdialených počítačoch. Novinku firma oznámila 28. decembra 2026. Podľa 9to5Mac môžete aplikáciu opísať v ChatGPT na iPhone, vyskúšať výsledok a žiadať o úpravy bez toho, aby ste použili Mac.

https://x.com/OpenAIDevs/status/2137619257206976604

## Ako to funguje

V aplikácii ChatGPT otvoríte Codex, vyberiete cloudové prostredie a opíšete, čo chcete. Potom požiadate o náhľad, ktorý sa otvorí cez súkromný odkaz.

OpenAI to predvádza na snoubordovej hre Powderline. Zadanie znelo pridať do hry saltá vzad. Codex upravil súbor `Tricks.swift` a doplnil tlačidlo Flip, za každé salto je 500 bodov. Ak je tlačidlo na nevhodnom mieste, môžete Codex požiadať, aby ho presunul.

Vývojársky účet OpenAI zdôrazňuje, že netreba nastavovať Xcode. Ide o program Apple na tvorbu aplikácií pre iPhone, ktorý beží len na počítačoch Mac.

## Náhľad nie je nainštalovaná aplikácia

Dôležité je poznať obmedzenia. 9to5Mac s odkazom na stránky podpory OpenAI uvádza:

- náhľad beží v prehliadači
- podporuje len časť SwiftUI, nástrojov Apple na tvorbu obrazoviek
- otvorenie odkazu do telefónu nič nenainštaluje
- na zostavenie, podpísanie a inštaláciu skutočnej aplikácie stále treba Mac s Xcode

Aplikácia teda môže v náhľade vyzerať dobre a pred spustením na telefóne aj tak vyžadovať ďalšiu prácu. Článok neuvádza, ktoré časti SwiftUI chýbajú, a nespomína ani Android.

## Kto to môže používať

Náhľady sú dostupné pre používateľov ChatGPT Plus, Pro a Business, ktorí majú prístup ku Codex Cloud. O bezplatnom pláne ani o prípadných poplatkoch navyše článok nehovorí.

## Pravidlá Apple v pozadí

Nástroje, ktoré tvoria aplikácie podľa opisu, už mali s Apple problémy. The Information informoval, že Apple prekážal spôsob, akým niektoré z nich vrátane Replitu zobrazovali náhľady na iPhone. Aspoň v jednom prípade bol možným riešením náhľad v prehliadači. Replit v máji po štvormesačnej prestávke obnovil aktualizácie pre iPhone, no nevysvetlil, ako vec s Apple vyriešil.

Postoj Apple k náhľadom od OpenAI článok neuvádza.

## Iná cesta: virtuálny Mac v cloude

Iné firmy riešia rovnaký problém inak. [Grok Build dáva svojim agentom virtuálne Macy](/sk/articles/grok-build-virtual-mac-xcode/) s Xcode a iOS Simulatorom, takže v cloude dokážu zostaviť a spustiť skutočnú aplikáciu. Ak Mac máte, môžete používať [Codex priamo v Xcode](/sk/articles/xcode-26-3-agentic-coding/).

## Čo to znamená pre vašu firmu

Náhľad je lacný spôsob, ako overiť nápad. Skôr než zaplatíte za vývoj, môžete si s kolegami alebo zákazníkmi preklikať hrubú verziu a zozbierať pripomienky, kým sa zmeny robia ľahko.

Nepovažujte ho však za hotový produkt. Prihlasovanie, platby, ochrana údajov, testovanie a schválenie v App Store sú samostatná práca. Do skúšobnej verzie nevkladajte skutočné údaje zákazníkov a pred zdieľaním si overte, kto môže súkromný odkaz otvoriť.

Zdroj: [9to5Mac](https://9to5mac.com/2026/12/28/codex-cloud-iphone-ipad-app-previews/)
