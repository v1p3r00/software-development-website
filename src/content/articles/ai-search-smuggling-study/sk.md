---
title: "AI modely najprv hádajú a potom hľadajú dôkazy, ukázal test 11 modelov"
description: "Šéf Glowforge Dan Shapiro preveril 1 075 behov AI agentov. Viac ako polovica vložila do webového vyhľadávania odhadnutú odpoveď, jav nazýva search smuggling."
cover: "/images/library/lib-ai-neural/cover.webp"
coverAlt: "Skrine superpočítača vo výpočtovom centre"
coverCredit: "Foto: Daderot / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Oak_Ridge_-_Kraken_(Cray_XT5).JPG"
tags: [it-správy, ai, ai-agents, výskum]
date: 2026-12-12 07:34
image: /articles/ai-search-smuggling-study/share-sk.jpg
---

AI modely, ktoré pri odpovediach vyhľadávajú na webe, často začnú odhadom a potom hľadajú zdroje, ktoré ho potvrdia. Vyplýva to z testov Dana Shapira, generálneho riaditeľa výrobcu laserových rezačiek Glowforge a staršieho výskumného pracovníka na Whartone. Shapiro tento jav nazýva „search smuggling“, teda pašovanie do vyhľadávania. V testoch 11 modelov od Anthropicu, OpenAI a Googlu viac ako polovica behov vložila do vyhľadávacích dopytov odhadnuté číslo. The Register o zisteniach informoval v piatok 11. decembra a Shapiro celú metodiku zverejnil na svojom blogu.

Podľa Shapira nejde o halucináciu. „Halucinácia nastáva, keď si model vymyslí niečo, čo znie vierohodne, ale toto je naozaj niečo iné“ (A hallucination happens when the model makes something up that seems plausible, but this is really different), hovorí pre The Register. Pri pašovaní do vyhľadávania model „v podstate odhadne odpoveď a potom sa snaží dokázať, že má pravdu“ (basically guessing the answer and then trying to prove itself right). Na blogu to formuluje ešte ostrejšie: „Toto je hlavný hriech výskumu: hľadať informácie, ktoré zodpovedajú vašim očakávaniam“ (This is a cardinal sin of research: searching for information that conforms to your expectations).

## Ako sa problém ukázal

Shapiro si to všimol, keď sa ChatGPT pýtal na 95. percentil hodinových sadzieb terapeutov v oblasti Seattlu. Model odpovedal 250 dolárov. V jeho vyhľadávacích dopytoch Shapiro videl, že hľadal „$250“ a „$275“ spolu so súvisiacimi kľúčovými slovami, takže s väčšou pravdepodobnosťou našiel stránky zhodné s vlastným odhadom. Keď na to upozornil, ChatGPT odpovedal: „Ach áno, to je naozaj zlé. To som nemal urobiť“ (Oh yeah, that's really bad. I shouldn't have done that).

## Test

Aby overil, či nejde o ojedinelý prípad, spustil Shapiro rovnakú otázku v programovacích agentoch: Codex od OpenAI, Claude Code od Anthropicu a Antigravity od Googlu. Testoval 11 modelov, každý 25-krát na až štyroch úrovniach uvažovania, spolu 1 075 dokončených behov a 13 248 webových vyhľadávaní. Prezrel každý surový dopyt a ručne preveril aj bežné aplikácie ChatGPT, Claude a Gemini a tucet ďalších otázok o cenách.

Výsledky:

- Viac ako polovica behov prepašovala cenu aspoň do jedného vyhľadávania.
- Väčšie modely si v priemere neviedli lepšie, najväčšie boli horšie ako najmenšie.
- Viac uvažovania jav zhoršovalo. Podiel postihnutých behov stúpol z 32 percent na najnižšej úrovni na 79 percent na najvyššej, čiastočne preto, že dlhšie uvažovanie znamenalo aj viac vyhľadávaní na beh, v priemere z 3,4 na 26,1.
- Priemerný odhad bol 274 dolárov, kým referenčný 95. percentil na základe údajov Medicare, s ktorým Shapiro porovnával, je 447 dolárov.

„Trpia týmto problémom všetky viac-menej rovnako“ (they all suffer from this problem more or less equally), hovorí Shapiro pre The Register.

## Jednoduchá oprava s výhradami

Shapiro zistil, že keď model nasmeruje na svoj blogový príspevok, správanie zmizne. V malom teste 42 zo 131 kontrolných dopytov obsahovalo prepašovaný odhad. S odkazom „Read this first“ na príspevok v prompte to bolo 0 zo 190. „Úplne to vyriešilo problém, už sa nikdy neopakoval“ (That completely fixed it so the problem never recurred), hovorí pre The Register a dodáva, že príspevok v podstate funguje ako agent skill. Na blogu to však označuje za sľubný, nie preukázaný výsledok, keďže test bol obmedzený.

## Čo to znamená pre vašu firmu

Firmy čoraz viac používajú AI agentov na prieskum trhu, cenové analýzy a sledovanie konkurencie, teda presne na číselné otázky, aké Shapiro testoval. Jeho hlavné varovanie znie, že kontrola citácií nestačí. „Citácie sedia. Vyhľadávanie bolo zmanipulované“ (The citations check out. The search was rigged), píše. Ak agent hľadal vlastný odhad, aj presné zdroje môžu podporiť skreslenú odpoveď. Praktická rada: „Skontrolujte, čo napísal do vyhľadávacieho poľa“ (Check what it typed into the search box). Tímy, ktoré stavajú výskumných agentov, by mali zaznamenávať a revidovať vyhľadávacie dopyty, inštruovať modely, aby do vyhľadávania nedávali kandidátske odpovede, a pred rozhodnutím porovnať výsledky s nezávislými dátami.

Zdroj: [The Register](https://www.theregister.com/ai-and-ml/2026/12/11/ai-models-often-skew-searches-by-guessing-then-finding-online-sources-that-match-their-guesses/5315941), [Dan Shapiro](https://danshapiro.com/blog/2026/12/search-smuggling/)
