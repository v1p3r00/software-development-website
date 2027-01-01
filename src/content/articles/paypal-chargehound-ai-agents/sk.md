---
title: "PayPal prerobil rozhranie Chargehoundu s AI agentmi: týždeň do testu, tri mesiace do ostrej verzie"
description: "Tím pôvodne počítal s 18 mesiacmi. Väčšinu času agentov zabrala kontrola nových stránok oproti starým a testy sa do CI dostali príliš neskoro."
cover: "/images/library/lib-business-meeting/cover.webp"
coverAlt: "Rokovacia kabína v biznis parku"
coverCredit: "Foto: Sludge G / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Meeting_Pod_Chiswick_Business_Park_-_2024-07-21.jpg"
tags: [it-správy, programming, ai]
date: 2027-01-01 07:03
image: /articles/paypal-chargehound-ai-agents/share-sk.jpg
---

PayPal prestaval webové rozhranie služby Chargehound pomocou skupiny koordinovaných AI agentov. Obchodníci v nej riešia spory o spätné platby z kariet. Funkčná verzia bola na testovacom serveri približne týždeň po prvej zmene a do produkcie sa dostala o tri mesiace neskôr. Vývojári odhadovali prácu bez agentov na 18 mesiacov.

Projekt 7. decembra 2026 opísal na firemnom blogu pre vývojárov Padam Sandhu z PayPalu. InfoQ o ňom informoval 31. decembra. Údaje pochádzajú od PayPalu a nezávisle overené neboli.

## Od februára do júna

Staré rozhranie pochádzalo z roku 2016 a miešalo tri UI frameworky. Prvá zmena nového vznikla 25. februára a testovacia verzia bola hotová 3. marca. Mala 185 nových súborov a približne 34-tisíc riadkov kódu. Do produkčného vydania 1. júna sa zmenilo 580 súborov a pribudlo vyše 90-tisíc riadkov.

Zákazníci ho hneď nevideli. Nové stránky sa zapínali pre každého obchodníka zvlášť a skúšobná prevádzka so skutočnými obchodníkmi sa začala 30. júna.

Tri mesiace po testovacej verzii zabrali nové funkčné testy, právne a obchodné schvaľovanie a ručné testovanie. Chargehound predtým funkčné testy nikdy nemal.

## Ako boli agenti rozdelení

Najprv prišla príprava. Tím samostatne aktualizoval React z verzie 16 na 18 a vytvoril spoločnú knižnicu dizajnu. Štyria výskumní agenti zmapovali aplikáciu a práca sa rozdelila na 26 malých plánov.

Úlohy potom prideľoval hlavný agent. Agenti, ktorí písali kód, pracovali v oddelených priečinkoch, aby neupravovali rovnaké súbory. Ďalší písali testy, kontrolovali dizajn alebo sa starali o údaje.

Najdôležitejšia kontrola porovnávala staré s novým. Dvaja agenti v prehliadači robili rovnaké kroky s rovnakými údajmi, jeden v pôvodnom a druhý v novom rozhraní. Pokračovalo sa iba vtedy, keď obaja došli k rovnakému výsledku. Overovanie podľa odhadu v blogu zabralo 60 až 70 percent času agentov.

## Čo sa nepodarilo

Jedna chyba prešla jednotkovými testami aj kontrolou kódu. Dizajnové hodnoty PayPalu počítajú so základným písmom 16 pixelov, starý framework však používal 10. Texty a medzery vyšli primalé a ukázala to až vykreslená stránka.

Väčšie poučenie sa týka poradia. Agenti spúšťali testy po každom súbore, tie však neboli zapojené do systému CI, ktorý rozhoduje o začlenení kódu. Sada testov od tímu kvality pribudla až v auguste, po vydaní. Blog to označuje za nesprávne poradie a odporúča postaviť kontroly skôr, než agent vytvorí prvú stránku.

Obmedzenia mala aj cesta späť. Obchodníci sa mohli vrátiť k pôvodným stránkam, obe verzie však používali spoločný backend a údaje, takže návrat nezrušil každú zmenu.

## Čo to znamená pre vašu firmu

Projekt ukazuje, kam ide čas, keď kód píše AI. Jeho vytvorenie trvalo dni, overenie funkčnosti mesiace.

- **Začnite kontrolami.** Najprv napíšte automatické testy pre starý systém. Ukážu, či sa nový správa rovnako.
- **Oddeľte aktualizácie.** Knižnice aktualizujte v samostatnom kroku, aby ste vedeli, čo spôsobilo problém.
- **Nechajte bežať starú verziu.** Zákazníkov prepínajte po malých skupinách a umožnite im jednoduchý návrat.
- **Počítajte s prácou ľudí.** Schvaľovanie, ručné testovanie a spätná väzba sa nezrýchlia len preto, že kód vznikol rýchlo.

Ak vám dodávateľ ponúkne prerobenie za týždeň, opýtajte sa, čo zahŕňa. Verzia na testovacom serveri a produkt, na ktorý sa zákazníci môžu spoľahnúť, sú dve rozdielne fázy.

Zdroj: [PayPal Developer](https://developer.paypal.com/community/blog/Rebuilding-your-entire-product-in-a-week/), [InfoQ](https://www.infoq.com/news/2026/12/paypal-multi-agent-workflow/)
