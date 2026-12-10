---
title: "Fortra zrušila všetky licenčné kľúče Cobalt Strike po bezpečnostnom incidente poháňanom AI"
description: "Fortra vydáva nové licencie pre Cobalt Strike 4.13.1 po kybernetickej udalosti poháňanej AI. Údaje zákazníkov ani inštalačné balíky podľa nej zrejme zasiahnuté neboli."
cover: "/images/library/lib-security-locks/cover.webp"
coverAlt: "Súprava nástrojov na otváranie zámkov"
coverCredit: "Foto: Lukkojaska / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Rake_Lock_Picks.png"
tags: [it-správy, bezpečnosť]
date: 2026-12-10 07:41
---

Spoločnosť Fortra zrušila všetky aktuálne licenčné kľúče pre Cobalt Strike, svoj komerčný nástroj na penetračné testy a red teaming, po udalosti, ktorú sama označuje ako "AI-driven cybersecurity event", teda kybernetickú udalosť poháňanú umelou inteligenciou. Všetkým zákazníkom vydáva nové licencie spolu s novou verziou Cobalt Strike 4.13.1, ktorá prijíma iba nové kľúče. Podľa The Hacker News Fortra zverejnila aktualizáciu v pondelok 7. decembra, týždeň po tom, ako z preventívnych dôvodov odpojila server na sťahovanie produktu.

## Čo Fortra uviedla

Podrobností o incidente je zatiaľ málo. V príspevku na blogu Cobalt Strike Fortra píše, že "recently identified an AI-driven cybersecurity event" a že vyšetrovanie stále prebieha. Neuviedla, ako sa útočník dostal dnu, ku ktorým systémom sa dostal ani akú úlohu zohrala AI.

Podľa súčasného hodnotenia firmy neboli zasiahnuté informácie o zákazníkoch Cobalt Strike ani inštalačné balíky softvéru, hoci podľa nej sa tento názor môže s postupom vyšetrovania zmeniť. Podľa The Hacker News Fortra okrem servera na sťahovanie Cobalt Strike preventívne dočasne vypla aj externé služby niekoľkých ďalších produktov vrátane Brand Protection, Suspicious Email Analysis a Cloud Email Protection.

## Nová verzia, nové kľúče

Verzia 4.13.1 je funkčne rovnaká ako 4.13. Jediná zmena sa týka licencií: odmieta všetky licencie 4.13 a funguje iba s novým kľúčom 4.13.1. Fortra žiada zákazníkov, aby prešli na novú verziu "at your earliest convenience", a uvádza, že tím zákazníckej podpory začal rozosielať nové súbory. "Our goal is that all customers have received their new 4.13.1 license keys by the end of this week," uviedla firma, teda cieľom je, aby všetci zákazníci dostali nové kľúče do konca týždňa.

Tímy, ktoré práve pracujú na zákazke, dostanú určitú rezervu. Podľa Fortry existujúce inštalácie 4.13 fungujú až do vypršania licencie 4.13, takže prebiehajúce testy netreba hneď zastaviť. Služba na sťahovanie je nedostupná "a number of days" a firma na jej obnovení pracuje.

Zrušenie všetkých kľúčov je razantný krok a Fortra nevysvetlila jeho dôvod. Všeobecne platí, že ak uniknú licenčné údaje, neoprávnené osoby môžu s platnými kľúčmi sťahovať alebo spúšťať originálne kópie nástroja. Spojením novej verzie s novými kľúčmi Fortra robí každú starú licenciu pre aktuálne vydanie nepoužiteľnou, bez ohľadu na to, či unikla alebo nie.

## Prečo na Cobalt Strike záleží

Cobalt Strike bezpečnostné tímy často používajú na simuláciu skutočných útočníkov. Prelomené a uniknuté kópie sú však už roky obľúbeným nástrojom ransomvérových gangov a ďalších zločineckých skupín. Fortra spolupracovala s Microsoftom a orgánmi činnými v trestnom konaní na odstraňovaní nelegálnych kópií a podľa The Record firma uviedla, že škodlivé použitie nástroja po tomto zásahu kleslo o 80 %. Akýkoľvek únik licenčných údajov alebo softvéru by mohol časť tohto pokroku zvrátiť, čo vysvetľuje opatrný postup.

Incident zapadá do širšieho trendu. The Hacker News citoval údaje GreyNoise, podľa ktorých za posledných 90 dní prišlo na jej návnadové systémy približne 2 238 útokov z ofenzívnych AI rámcov, ako sú ARTEX a CyberStrikeAI. Útoky prišli z 207 IP adries a mierili na produkty SonicWall, Cisco, Juniper, Check Point a Palo Alto Networks.

## Čo to znamená pre vašu firmu

Ak vaša firma alebo bezpečnostný dodávateľ, s ktorým spolupracujete, používa Cobalt Strike, overte si, či ste dostali novú licenciu 4.13.1, a naplánujte aktualizáciu skôr, než súčasné licencie 4.13 vypršia. Softvér sťahujte iba z oficiálnej služby Fortry, keď bude opäť dostupná.

Pre všetkých ostatných je incident pripomienkou, že aj bezpečnostné firmy sú terčom. Pýtajte sa dodávateľov bezpečnostných nástrojov, ako chránia licenčné systémy a vývojovú infraštruktúru, a sledujte konečné zistenia Fortry, ktoré by mali ukázať, či a ako AI zmenila spôsob útoku.

Zdroj: [The Hacker News](https://thehackernews.com/2026/12/fortra-revokes-all-current-cobalt.html), [Cobalt Strike blog](https://www.cobaltstrike.com/blog/cobalt-strike-4131-and-license-reissuance), [The Record](https://therecord.media/malicious-cobalt-strike-use-down)
