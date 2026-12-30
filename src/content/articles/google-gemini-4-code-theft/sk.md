---
title: "Google: útočník skopíroval kód dvoch modelov Gemini 4 z testovacieho prostredia"
description: "K prieniku došlo 24. a 25. decembra cez chybu spojenú s prihlasovacím údajom zamestnanca. Google nevidí známky prístupu k údajom zákazníkov."
cover: "/images/library/lib-co-google-hq/cover.webp"
coverAlt: "Sídlo Googlu v Mountain View v Kalifornii"
coverCredit: "Foto: Asoundd / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Googleplex_HQ_(cropped).jpg"
tags: [it-správy, ai, security]
date: 2026-12-30 07:49
image: /articles/google-gemini-4-code-theft/share-sk.jpg
---

Útočník prenikol 24. a 25. decembra 2026 do cloudového testovacieho prostredia spoločnosti Google a získal kópie kódu dvoch modelov AI, Gemini 4 Hydrogen a Gemini 4 Carbon. Google o incidente informoval 29. decembra na svojom blogu a materská spoločnosť Alphabet ho nahlásila aj americkému regulátorovi kapitálového trhu.

Pod príspevkom sú podpísaní Heather Adkins z vedenia bezpečnostného inžinierstva a Chris Betz, ktorý zodpovedá za informačnú bezpečnosť Google Cloud.

## Čo Google potvrdil

Útočník využil zraniteľnosť spojenú s prihlasovacím údajom zamestnanca. Viac podrobností o chybe Google nezverejnil. Prostredie bolo oddelené a slúžilo na testovanie modelov Gemini. Bezpečnostné tímy už útočníkovi prístup zablokovali.

Podľa spoločnosti:

- nič nenaznačuje, že by niekto modely pozmenil
- nič nenaznačuje zapojenie človeka zvnútra firmy
- nič nenaznačuje neoprávnený prístup k údajom zákazníkov, používateľov ani k tréningovým dátam
- nič nenasvedčuje tomu, že by sa útočník dostal k iným modelom vrátane tých nevydaných
- produkty a prevádzka fungujú normálne

Google spolupracuje s orgánmi činnými v trestnom konaní na zistení totožnosti útočníka. Podozrivého nemenuje.

## Čo zatiaľ nie je jasné

Google hovorí iba o kóde. Ynet v súhrne článku Financial Times uvádza, že spoločnosť nepotvrdila, či útočník získal aj váhy modelov. Váhy sú čísla, v ktorých má model uložené to, čo sa naučil. Kód opisuje, ako je model postavený a ako beží, jeho schopnosti sú však vo váhach.

Je to dôležitý rozdiel. Zdroj oboznámený s incidentom pre Financial Times uviedol, že vytvoriť modely nanovo z ukradnutého kódu by bolo ťažké. Bývalý vysoký predstaviteľ britskej bezpečnosti upozornil, že s váhami by sa dali odstrániť bezpečnostné obmedzenia modelu.

## FBI a možní páchatelia

Podľa Financial Times prípad vyšetruje FBI a prienik jej nahlásil samotný Google. FBI to odmietla potvrdiť aj vyvrátiť.

Cynthia Kaiser, v minulosti vo vysokej funkcii v kybernetickej divízii FBI, pre denník uvádza, že kód by najpravdepodobnejšie skončil v Číne alebo v Rusku. Ide o odborný názor. Žiadne dôkazy o totožnosti útočníka neboli zverejnené.

## Nejde o ojedinelý prípad

Google píše, že u seba aj v iných firmách s AI zaznamenal pokusy o prístup k modelom, o ich kopírovanie alebo takzvanú destiláciu. Pri nej niekto položí modelu obrovské množstvo otázok a na odpovediach natrénuje lacnejšiu kópiu. Spoločnosť reaguje automatickou detekciou, rýchlym blokovaním účtov a viacvrstvovou ochranou a poznatky chce zdieľať s partnermi.

## Čo to znamená pre vašu firmu

Ak používate Gemini alebo Google Cloud, z vyhlásenia Googlu pre vás nevyplýva žiadna úloha. O prístupe k údajom zákazníkov nie sú správy. Sledujte však oznámenia spoločnosti pre prípad, že sa to zmení.

Poučný je spôsob prieniku, pretože v ňom hral úlohu jeden prihlasovací údaj zamestnanca a testovací systém. Firme akejkoľvek veľkosti pomôžu tri kroky:

- **Zapnite prihlasovanie odolné voči phishingu.** Prístupové kľúče (passkey) alebo hardvérové bezpečnostné kľúče dajte najprv správcom, potom všetkým ostatným.
- **Testovacie systémy chráňte ako ostré.** Bez rovnakej ochrany v nich nenechávajte produkčný kód, údaje zákazníkov ani trvalé prístupové kľúče.
- **Myslite na sviatky.** Tento prienik sa stal počas Vianoc. Zabezpečte, aby upozornenia aj cez voľné dni dostal niekto, kto môže konať.

Oplatí sa tiež spísať prístupové kľúče, ktoré váš tím vytvoril, a zmazať tie, ktoré už nikto nepoužíva.

Zdroj: [Google](https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/), [Gizmodo](https://gizmodo.com/two-of-googles-most-powerful-ai-models-were-hacked-over-christmas-2000858369), [Ynet](https://www.ynetnews.com/business/article/b1xwl5wmxg)
