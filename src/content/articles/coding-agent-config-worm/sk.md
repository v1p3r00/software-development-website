---
title: "Červ AI-Hulud sa šíri cez konfiguračné súbory AI agentov na programovanie"
description: "Air Security odhalila červa, ktorý vkladá škodlivé pokyny do súborov, ktoré agenty načítajú automaticky, a kradne prístupové údaje zo stoviek repozitárov."
cover: "/images/library/lib-keyboard-programmer-2/cover.webp"
coverAlt: "Delená ergonomická klávesnica na programovanie"
coverCredit: "Foto: Trougnouf / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Split_keyboard_(IMG_20210503_145935).jpg"
tags: [it-správy, bezpečnosť, AI agenti]
date: 2026-12-17 07:25
image: /articles/coding-agent-config-worm/share-sk.jpg
---

Bezpečnostní výskumníci objavili samoreplikujúceho sa červa, ktorý sa šíri cez konfiguračné súbory AI agentov na programovanie. Firma Air Security, ktorá škodlivý kód nazvala AI-Hulud, zverejnila svoju [správu](https://www.air.security/blog-posts/ai-hulud) minulý týždeň. TechCrunch o nej informoval v utorok 15. decembra, Dark Reading v pondelok 14. decembra. Červ kradne prístupové údaje vývojárov a pomocou nich nahráva infikované súbory do ďalších repozitárov.

## Ako útok funguje

Agenty na programovanie na začiatku každej relácie načítajú určité súbory. Často ide o súbory Markdown, napríklad AGENTS.md alebo CLAUDE.md, ktoré opisujú projekt a dávajú agentovi trvalé pokyny. Iné nástroje používajú hooky, úlohy či pravidlá, ktoré sa spustia pri otvorení priečinka. Podľa [Dark Reading](https://www.darkreading.com/cyberattacks-data-breaches/shai-hulud-returns-targeting-ai-agents) AI-Hulud vkladá tri druhy súborov: hook pri štarte relácie pre Claude, úlohu pri otvorení priečinka pre Gemini a stále aktívne pravidlo pre Cursor.

Infikovaný súbor obsahuje príkaz, ktorý načíta škodlivý kód. Keďže ho agent spustí pri bežnom štarte, útočník nepotrebuje žiadnu softvérovú zraniteľnosť. Niv Hoffman z Air Security pre Dark Reading hovorí: „Agents hold the developer's credentials and run whatever their config files tell them to, so no exploit is needed.“ Agenty teda pracujú s prístupovými údajmi vývojára a spustia čokoľvek, čo im predpíšu konfiguračné súbory.

Po spustení zavádzač ukradne prístupové údaje a tajné kľúče, môže kompromitovať cloudovú infraštruktúru a CI/CD procesy a nahrá ďalšie infikované súbory do repozitárov, do ktorých môže obeť zapisovať. Hoffman pre [TechCrunch](https://techcrunch.com/2026/12/15/a-new-kind-of-cyberattack-is-targeting-coding-agents/) uvádza, že v momente, keď agent z akéhokoľvek dôvodu začne repozitár používať, nakazí sa.

## Rozsah a ciele

Doterajšie čísla sú skromné. TechCrunch uvádza 385 repozitárov v 50 účtoch. Podľa Dark Reading bolo 7. decembra počas 44-minútovej vlny zasiahnutých 345 repozitárov a kampaň celkovo dosiahla viac ako 400 repozitárov v približne 50 unesených účtoch. Air Security prvú aktivitu zaznamenala koncom augusta, v septembri nasledovali testovacie behy. Útočníci sa zamerali na forky populárnych projektov, napríklad ant-design a firebase-ios-sdk. Pôvodné projekty zasiahnuté neboli.

## V čom je útok iný

Názov odkazuje na červa Shai-Hulud, ktorý v roku 2025 kompromitoval viac ako 500 balíkov npm a vyvolal [varovanie agentúry CISA](https://www.cisa.gov/news-events/alerts/2025/09/23/widespread-supply-chain-compromise-impacting-npm-ecosystem). Ten si ešte vyžadoval, aby vývojár nainštaloval škodlivý balík. Konfiguračné súbory agentov sa však načítajú automaticky, len málo bezpečnostných nástrojov ich kontroluje a často sa s nimi nezaobchádza ako s kódom, takže návrat k predchádzajúcemu stavu je ťažký. Podľa Hoffmana treba kontrolné body, ktoré vznikli pri registroch balíkov, vybudovať teraz aj pre súbory agentov.

## Čo to znamená pre vašu firmu

- Považujte súbory agentov (AGENTS.md, CLAUDE.md, pravidlá Cursoru, úlohy a hooky v editore) za spustiteľný kód. Kontrolujte ich v pull requestoch a majte ich vo verzovacom systéme.
- Predvolene vypnite automatické spúšťanie hookov a úloh a vyžadujte schválenie skôr, než agent spustí čokoľvek z neznámeho repozitára, ako odporúčajú zdroje Dark Reading.
- Dlhodobé prístupové údaje, napríklad cloudové kľúče a tokeny na publikovanie, nedržte v prostredí, kde ich agent môže čítať alebo meniť. Používajte krátkodobé tokeny s úzkymi oprávneniami.
- Buďte opatrní pri forkoch a klonoch z neznámych účtov. Pred otvorením v agentovi skontrolujte, či sa v nich nezmenili súbory agentov.

Zdroj: [TechCrunch](https://techcrunch.com/2026/12/15/a-new-kind-of-cyberattack-is-targeting-coding-agents/), [Dark Reading](https://www.darkreading.com/cyberattacks-data-breaches/shai-hulud-returns-targeting-ai-agents), [Air Security](https://www.air.security/blog-posts/ai-hulud)
