---
title: "iOS 27.3.1 opravuje chybu v zálohovaní iPhonu, ktorú mohli útočníci využiť pri cielených útokoch"
description: "Chyba CVE-2026-145459 v súčasti MobileBackup mohla cez škodlivú databázu spustiť kód počas zálohovania. Oprava vyšla 21. decembra."
cover: "/images/library/lib-mobile-smartphones/cover.webp"
coverAlt: "Päť smartfónov vedľa seba"
coverCredit: "Foto: Kskhh / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:5_different_Smartphones.jpg"
tags: [it-správy, security, apple]
date: 2026-12-23 07:46
image: /articles/iphone-backup-zero-day-ios-27-3-1/share-sk.jpg
---

Aktualizácia iOS 27.3.1, ktorú Apple vydal 21. decembra, opravuje chybu v zálohovaní iPhonu, ktorú už mohol niekto použiť proti konkrétnym ľuďom. Apple v bezpečnostných poznámkach píše o mimoriadne sofistikovanom útoku, informoval 22. decembra web 9to5Mac. Pri vydaní firma uviedla iba to, že aktualizácia obsahuje bezpečnostné opravy.

## Čo chyba umožňuje

Chyba s označením CVE-2026-145459 je v súčasti MobileBackup, ktorá sa stará o zálohy iPhonu a iPadu. Ak zariadenie počas zálohovania spracuje škodlivú databázu SQLite, útočník na ňom môže spustiť vlastný kód. SQLite je rozšírený formát, do ktorého si aplikácie ukladajú údaje.

Apple chybu opravil tak, že obmedzil priečinky, v ktorých MobileBackup tieto databázy spracúva. Oprava je súčasťou iOS 27.3.1 a iPadOS 27.3.1.

Podľa 9to5Mac sa nahlásený útok týkal iPhonov so systémom starším ako iOS 27.3. Ten vyšiel len o týždeň skôr, 14. decembra.

## Kto ju našiel

Apple uvádza dvoch výskumníkov: Maddie Stone z OpenAI a Billa Marczaka z tímu Citizen Lab na Torontskej univerzite. Citizen Lab je známy vyšetrovaním špionážneho softvéru nasadeného proti novinárom a aktivistom.

Stone na sieti X 21. decembra vyzýva ľudí, aby si iPhony aktualizovali, a chybu označuje za zero-day zneužívaný v praxi. To znamená, že ju útočníci používali skôr, než existovala oprava. Podľa Stone výskumníkom pomohol aj model GPT-6.2 Cyber od OpenAI.

## Čo zatiaľ nevieme

Apple neprezradil, kto za útokom stál, kto bol cieľom ani koľkých zariadení sa týkal. Na prvé dve otázky sa firmy pýtala aj agentúra Reuters, odpoveď hneď nedostala.

Opis ukazuje na malý počet vybraných cieľov. Nič zo zverejnených informácií nenaznačuje hromadný útok na majiteľov iPhonov. Keď je však chyba verejne známa, opravu môžu študovať aj ďalší útočníci a hľadať zariadenia bez aktualizácie.

## Ďalšie dve opravy

iOS 27.3.1 a iPadOS 27.3.1 riešia ešte dva bezpečnostné problémy. Prvý mohol útočníkovi umožniť zachytávať sieťovú komunikáciu. Druhý sa týkal služby iCloud Private Relay, ktorá pred webmi skrýva vašu adresu, a mohol stránkam prezradiť vašu IP adresu. Obe tieto opravy sú aj v systéme macOS Golden Gate 27.3.1, ktorý vyšiel v ten istý deň.

## Tento rok nejde o prvý prípad

Koncom septembra Apple opravil zero-day v súčasti CoreGraphics, ktorý sa takisto spájal s mimoriadne sofistikovaným útokom na vybraných ľudí. Vo februári iOS 26.3 uzavrel inú zneužívanú chybu, ktorá podľa The Register existovala desať rokov.

## Čo to znamená pre vašu firmu

Nestačí, že ste minulý týždeň nainštalovali iOS 27.3. Na každom pracovnom iPhone a iPade otvorte Nastavenia, Všeobecné, Aktualizácia softvéru a overte, že na ňom beží verzia 27.3.1. Ak zariadenia spravujete centrálne, schváľte túto verziu ešte pred sviatkami a určte termín inštalácie.

Začnite pri ľuďoch, ktorí sú najpravdepodobnejším cieľom: pri vedení, finančnom oddelení, právnikoch a všetkých, ktorí vedú dôverné rokovania. Ak niekto z kolegov dostane od Applu upozornenie na hrozbu, berte ho vážne a pred vymazaním telefónu zavolajte odborníka, pretože obnovenie môže zničiť dôkazy.

Zdroje: [9to5Mac](https://9to5mac.com/2026/12/22/ios-27-3-1-iphone-backup-flaw/), [The Register (septembrová chyba)](https://theregister.com/security/2026/09/29/apple-patches-coregraphics-zero-day-already-exploited-in-targeted-attacks/5299721), [The Register (iOS 26.3)](https://www.theregister.com/2026/02/12/apple_ios_263/)
