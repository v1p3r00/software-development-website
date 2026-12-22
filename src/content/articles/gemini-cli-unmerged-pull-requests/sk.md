---
title: "Útočníci spustili kód v buildoch Gemini CLI, Genesis a tRPC cez pull requesty, ktoré nikto neprijal"
description: "Dve vlny pull requestov spustili cudzie skripty v buildoch open-source projektov. Pri Gemini CLI sa dostali k úlohe s API kľúčom."
cover: "/images/library/lib-open-source-hackathon/cover.webp"
coverAlt: "Vývojári pracujú na notebookoch na hackathone"
coverCredit: "Foto: Vmuru / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Junction_2015.jpg"
tags: [it-správy, security, programming, open-source]
date: 2026-12-22 07:32
image: /articles/gemini-cli-unmerged-pull-requests/share-sk.jpg
---

Útočníci spustili vlastný kód v buildovacích systémoch projektov Gemini CLI, Genesis, tRPC a ďalších open-source projektov. Stačilo im otvoriť pull requesty, ktoré nikto neprijal. The Hacker News opísal 21. decembra dve vlny útokov na základe rekonštrukcie bezpečnostných firiem SafeDep a StepSecurity. Krádež tajných údajov sa zatiaľ nepotvrdila.

## Dvadsať žiadostí za deň

V prvej vlne otvoril účet massimotest2028 od piatkového večera 18. decembra do sobotného večera 19. decembra 20 pull requestov v 11 repozitároch. Všetky sám zatvoril, väčšinu do minúty. Každý vyzeral ako bežná oprava, menil však jeden príkaz na build alebo inštaláciu, takže automatizácia projektu spustila skript útočníka.

Kód sa spustil v 9 z 11 repozitárov. Pri Gemini CLI a Genesis sa dostal do úloh GitHub Actions s prístupom k tajným údajom. Pri projektoch Supabase, Excalidraw, tRPC, Material UI, Chakra UI, nodejs.org a v dokumentácii Strapi bežal v náhľadových buildoch na Verceli alebo Netlify.

O deň neskôr zopakoval postup druhý účet, nespresso2020, so 14 pull requestmi v 11 projektoch počas troch hodín. Genesis, tRPC a Chakra UI boli terčom v oboch vlnách. Kto za účtami stojí, nie je známe a súvislosť medzi nimi sa nepreukázala.

## Kam sa skripty dostali

Pri Gemini CLI prevzal kód útočníka druhý workflow a spustil ho s kľúčom projektu GEMINI_API_KEY. Skript nahral zašifrovaný súbor, ktorý dokáže otvoriť iba útočník. Správcovia projektu dostali od výskumníkov odporúčanie považovať kľúč za prezradený.

Pri Genesis bol počas behu skriptu dostupný aj súkromný repozitár s doplnkom. Skript zozbieral zoznam súborov, posledné commity a konfiguráciu a nahral zašifrovaný balík s veľkosťou 11,7 MB. Výskumníci to označujú za „najvážnejší výsledok dňa, nie však potvrdený únik“.

Tím nodejs.org skontroloval svoje náhľadové prostredie a našiel v ňom len verejné hodnoty. Matt Cowley z tímu píše: „V dôsledku tohto pokusu o útok neunikli žiadne tajné údaje.“ Väčšina ostatných projektov sa verejne nevyjadrila.

## Kde ochrana zabrala

GitHub od 2. decembra vo verejných repozitároch predvolene blokuje rizikový spúšťač pull_request_target. Dva pokusy z prvej vlny sa naň spoliehali a vôbec sa nespustili. Útočníci však využili iné cesty, napríklad zreťazené workflowy, buildovacie príkazy náhľadových služieb a inštalačné skripty.

Zavážilo aj nastavenie hostingu. Vercel pri svelte.dev build ani nespustil, pretože projekt mal zapnutú ochranu pred cudzími forkmi. Netlify od 16. novembra predvolene zadržiava náhľady od cudzích prispievateľov, no projektom, ktoré si predtým zvolili slabšie nastavenie, zostalo pôvodné.

## Čo to znamená pre vašu firmu

Ak sa váš web alebo aplikácia zostavuje automaticky z repozitára, buildovací systém pravdepodobne uchováva heslá a API kľúče. Pri verejnom repozitári ho môže spustiť aj návrh od cudzieho človeka. Požiadajte svojho vývojára, aby skontroloval tri veci:

- Buildy z cudzích forkov nedostávajú tajné údaje alebo čakajú na schválenie človekom.
- Vo Verceli je zapnutá funkcia Git Fork Protection a v Netlify je preverené nastavenie pre nedôveryhodné nasadenia.
- Náhľadové prostredia používajú samostatné testovacie kľúče s malými oprávneniami.

Ak bol medzi cieľmi aj váš projekt, vymeňte každý kľúč, ktorý mohol build prečítať, a vymažte súbory a vyrovnávacie pamäte, ktoré pri týchto behoch vznikli.

Zdroj: [The Hacker News](https://thehackernews.com/2026/12/attackers-run-malicious-code-in-gemini.html)
