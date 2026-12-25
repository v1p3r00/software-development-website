---
title: "Kritická chyba v MongoDB Ops Manager umožňuje zmeniť heslo správcu"
description: "Cez CVE-2026-155101 môže útočník bez prihlásenia prevziať hlavný účet Ops Managera. Chybu opravujú verzie 8.0.29 a 9.0.3, kód na zneužitie je už verejný."
cover: "/images/library/lib-hw-server/cover.webp"
coverAlt: "Blade servery v racku"
coverCredit: "Foto: devopstom / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Viglen_blade_servers.jpg"
tags: [it-správy, security, databases]
date: 2026-12-25 07:33
image: /articles/mongodb-ops-manager-password-reset/share-sk.jpg
---

MongoDB zverejnila kritickú chybu v nástroji Ops Manager, ktorý slúži na prevádzku, monitorovanie a zálohovanie databáz MongoDB na vlastných serveroch. Útočník bez prihlásenia môže nastaviť nové heslo inému účtu vrátane najsilnejšieho, ktorý sa volá Global Owner. Zraniteľnosť CVE-2026-155101 bola oznámená 22. decembra 2026 a opravujú ju verzie 8.0.29 a 9.0.3.

## Aká je závažná

Chyba má skóre 9,3 podľa CVSS 4.0 a 9,8 podľa CVSS 3.1. Zneužiť sa dá cez sieť a oprávnený používateľ pri tom nemusí nič urobiť.

Týka sa inštalácií, kde sa ľudia môžu registrovať sami, čo je predvolené nastavenie. Príčinou je nejednotné zaobchádzanie s veľkými a malými písmenami Unicode pri obnove hesla. Útočník si môže zaregistrovať meno, ktoré sa takmer zhoduje s existujúcim, a obnovou hesla k nemu prepísať heslo skutočného účtu.

Podľa MongoDB to môže viesť k úplnému správcovskému prístupu k inštalácii Ops Managera. Útočník by mohol čítať a meniť dáta vo všetkých spravovaných organizáciách a projektoch a skutočných správcov vymknúť. Ide o účty konzoly Ops Manager, ktoré sú oddelené od používateľov samotných databáz.

## Verzie

- Zraniteľné: 8.0.0 až 8.0.28 a 9.0.0 až 9.0.2
- Opravené: 8.0.29 a 9.0.3, obe vyšli 3. decembra

Z prvej verzie záznamu CVE nebolo jasné, ktoré vydania obsahujú opravu. Záznam neskôr upresnili a MongoDB doplnila aj poznámky k vydaniam. Pre The Hacker News spoločnosť uviedla, že chybu našla vo vlastnom bezpečnostnom programe.

## Zneužíva sa už chyba

O útokoch zatiaľ nie sú správy a pri poslednej kontrole chyba nebola ani v katalógu zneužívaných zraniteľností americkej agentúry CISA. Tá však upozorňuje, že útok sa dá automatizovať. The Hacker News 24. decembra doplnil, že kód na zneužitie je už verejný, jeho funkčnosť však portál neoveril.

Počet ohrozených systémov sa odhaduje ťažko. BleepingComputer s odvolaním na Shodan píše, že na internete vidno viac než 157-tisíc serverov MongoDB, no nevie sa, koľko z nich sprístupňuje aj konzolu Ops Manager. Verziu 8.0.29 malo nainštalovanú iba 255 inštancií.

## Čo urobiť

1. Aktualizujte Ops Manager na 8.0.29 alebo 9.0.3.
2. Ak to nejde hneď, nastavte v konfiguračnom súbore `mms.user.invitationOnly=true`. Noví používatelia potom potrebujú pozvánku. The Hacker News zdôrazňuje, že toto nastavenie riziko znižuje, ale aktualizáciu nenahrádza.
3. Prístup ku konzole povoľte iba cez VPN alebo z internej siete.
4. Prezrite záznamy auditu a hľadajte nečakané obnovy hesiel a nové účty, ktorých mená sa podobajú na existujúcich správcov.

## Čo to znamená pre vašu firmu

Ops Manager je centrálne miesto. Kto ho ovládne, dostane sa ku každej databáze a zálohe, ktorú spravuje. Ak vám databázy prevádzkuje externý dodávateľ, opýtajte sa ho, či Ops Manager používa a v akej verzii. Takéto správcovské konzoly nemajú byť voľne dostupné z internetu ani vtedy, keď majú všetky aktualizácie.

Zdroje: [The Hacker News](https://thehackernews.com/2026/12/critical-mongodb-ops-manager-flaw-lets.html), [BleepingComputer](https://www.bleepingcomputer.com/news/security/critical-mongodb-ops-manager-flaw-lets-hackers-reset-admin-passwords/)
