---
title: "Imigračné systémy šiestich krajín odhaľovali pasy a víza miliónov ľudí, zistil bezpečnostný výskum"
description: "Výskum Eaton Zveare odhalil chyby v imigračných portáloch Nigérie, Etiópie, Fidži, Ghany, Srí Lanky a Zambie. Dávali prístup k pasom, vízam aj sledovaným osobám."
cover: "/images/library/lib-security-hacker-conf-2/cover.webp"
coverAlt: "Pracovné stoly v súťažnej zóne hackerskej konferencie"
coverCredit: "Foto: ArnoldReinhold / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Contest_area_Def_Con_24.agr.jpg"
tags: [it-správy, bezpečnosť]
date: 2026-12-11 07:40
image: /articles/immigration-systems-exposed-passports/share-sk.jpg
---

Vládne imigračné systémy najmenej šiestich krajín sprístupňovali pasy, žiadosti o víza a cestovné údaje miliónov ľudí. Zistenia zazneli vo štvrtok 10. decembra na konferencii Black Hat Europe 2026 v Londýne. Za výskumom stojí Eaton Zveare. Ide o Nigériu, Etiópiu, Fidži, Ghanu, Srí Lanku a Zambiu. Podľa Zveare sú už všetky zraniteľnosti opravené, a to po mesiacoch komunikácie s vládami a dodávateľmi systémov.

Chyby umožňovali oveľa viac než len čítanie údajov. Podľa portálu TechCrunch, ktorý o zisteniach informoval súbežne s magazínom Wired, sa cez ne dalo dostať k funkciám na schvaľovanie a zamietanie víz, k systémom na preverovanie žiadostí aj k zoznamom sledovaných osôb. Podľa Zveare chyby poskytovali „kontrolu nad hranicami viacerých krajín" (control over the borders of multiple countries). Prednáška niesla názov „God Mode at the Border: Compromising Global Passport, Visa and Immigration Systems".

## Ako sa na systémy prišlo

Výskum sa začal približne pred rokom, keď sa cez vyhľadávanie výrazu „admin panel" v Bingu podarilo nájsť administrátorské rozhranie nigérijského imigračného systému, informoval portál Dark Reading v článku pred prednáškou. Potom nasledovalo hľadanie podobných systémov v ďalších krajinách.

Problémy neboli v samotných serveroch, ale vo webovom kóde prihlasovacích stránok imigračných systémov. Ktokoľvek ich mohol využiť a dostať sa do backendu bez platného účtu. Dark Reading uviedol chyby v autorizácii na úrovni objektov a funkcií, chýbajúce overovanie a nefunkčné riadenie prístupu, pričom v niektorých prípadoch autentifikačné tokeny úplne chýbali. V Nigérii výskum odhalil približne tucet zraniteľností, v ostatných krajinách po niekoľko. Do jedného zo systémov sa hackeri už predtým dostali a časť backendu znehodnotili.

## Kto bol v dátach

Uniknuté záznamy obsahovali pasy a osobné údaje cestujúcich aj žiadosti o víza vrátane tých, ktoré ľudia podali na veľvyslanectvách týchto krajín v zahraničí. Nigérijské veľvyslanectvá spracovali žiadosti desiatok tisíc ľudí, ktorí o víza žiadali v USA a Kanade. Údaje niektorých krajín zahŕňali aj európskych žiadateľov, ktorých chránia prísne pravidlá ochrany súkromia. Podľa Dark Reading mohli dáta obsahovať aj biometrické údaje, napríklad odtlačky prstov.

Podľa Zveare boli v dátach celebrity, šéfovia firiem, diplomati, členovia britskej a dánskej kráľovskej rodiny, hlavy štátov, premiéri a poradcovia pre národnú bezpečnosť. Nachádza sa v nich aj šéf OpenAI Sam Altman, ktorý Nigériu navštívil v roku 2023. Jeho začiernený pas je zobrazený v blogu Zveare. OpenAI pre Wired uviedla, že Altman si odvtedy pas vymenil. Zambijský imigračný systém podľa Zveare spracoval údaje 1 200 Severokórejčanov a TechCrunch uviedol, že videl žiadosti o víza od severokórejských šéfov firiem, diplomatov a ich manželov či manželiek.

## Pomalé reakcie a dodávatelia

Oprava trvala dlho. Mnohé národné tímy pre riešenie počítačových incidentov (CERT) vôbec nereagovali. „Žiaľ, mnohé z nich neodpovedali" (Unfortunately, a lot of them did not respond), znie citát Zveare pre Dark Reading. V takých prípadoch nasledoval priamy kontakt s dodávateľmi, ktorí systémy postavili. Čas reakcie sa pohyboval od niekoľkých dní po viac ako šesť mesiacov. Nigérijský tím dostal pochvalu za rýchle a dobré opravy.

Mnohé systémy postavili externí dodávatelia a podľa TechCrunchu sa problémy objavili po nasadení novej webovej stránky vytvorenej takzvaným vibe codingom, teda s výrazným využitím nástrojov AI. „Týchto dodávateľov treba poriadne preveriť" (You have to properly vet these contractors), uvádza Zveare pre Dark Reading. Pre TechCrunch zas: „Stačí jeden nový systém vytvorený vibe codingom a máme novú katastrofu" (All it takes is one new vibe-coded system to cause a new disaster). Podľa Zveare AI útočníkom výrazne uľahčuje zneužitie takýchto jednoduchých chýb, najmä tých, ktoré obchádzajú prihlasovacie obrazovky.

Reakcie vlád v správach uvedené neboli.

## Čo to znamená pre vašu firmu

Nešlo o sofistikované útoky, ale o základné chyby v riadení prístupu na verejných webových rozhraniach, ktoré postavili externé firmy. Ak vaša organizácia outsourcuje webové portály, najmä administrátorské rozhrania, zaraďte do preberacieho procesu bezpečnostné testy autorizácie a autentifikácie, overte, že administrátorské rozhrania neindexujú vyhľadávače, a majte funkčný kanál, cez ktorý môžu výskumníci hlásiť chyby. Kód generovaný AI zrýchľuje vývoj, no potrebuje rovnakú kontrolu ako akýkoľvek iný kód.

Zdroj: [TechCrunch](https://techcrunch.com/2026/12/10/government-immigration-systems-around-the-world-exposed-millions-of-peoples-passports-and-travel-data/), [Dark Reading](https://darkreading.com/vulnerabilities-threats/god-mode-flaws-wreak-border-control-havoc)
