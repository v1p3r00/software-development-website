---
title: "Mistral vydáva modely Nano a Flash 5 s otvorenými váhami, mieri na čínskych konkurentov"
description: "Mistral Nano beží na jednom Nvidia H100, model Flash 5 so 422 miliardami parametrov je určený pre financie, agentový vývoj a kybernetickú obranu."
cover: "/images/library/lib-ai-neural-2/cover.webp"
coverAlt: "Rady superpočítača v zariadení NASA"
coverCredit: "Foto: Trower, NASA / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Columbia_Supercomputer_-_NASA_Advanced_Supercomputing_Facility.jpg"
tags: [it-správy, umelá-inteligencia, open-source]
date: 2026-12-18 07:43
image: /articles/mistral-two-small-open-models/share-sk.jpg
---

Francúzska firma Mistral vydala dva nové modely s otvorenými váhami, Mistral Nano a Mistral Flash 5, a priamo nimi konkuruje čínskym vývojárom, ktorí dnes v otvorených modeloch vedú. TechCrunch o novinke informoval 17. decembra 2026. Modely boli predtrénované od nuly spolu s Nvidiou a majú byť lacnejšie na prevádzku než najväčšie systémy na trhu.

## Dve veľkosti na rôzne úlohy

Menší z nich je Mistral Nano. Podľa TechCrunch má zhruba desatinu veľkosti bežných špičkových modelov a beží na jednej GPU Nvidia H100. Mistral ho určuje na objemnú prácu s veľkým počtom tokenov, napríklad analýzu dokumentov, kde je dôležitejšia cena za požiadavku než maximálny výkon.

Mistral Flash 5 má 422 miliárd parametrov. Potrebuje osem H100, štyri H200 alebo dve GPU B200 či B300. Mistral ho odporúča pre financie, agentový vývoj softvéru a kybernetickú obranu. Dopĺňa vlajkovú loď firmy Mistral Flash 4, ktorá vyšla približne pred štyrmi mesiacmi.

Oba modely podľa Mistralu stavajú na novej architektúre s dôrazom na mechanizmus pozornosti, aby zvládli dlhé, viackrokové agentové postupnosti.

## Ako si stoja

Porovnania pochádzajú od Mistralu a z externých rebríčkov, ktoré cituje TechCrunch, a nezávisle overené neboli. Mistral uvádza, že Nano je na úrovni modelu Claude Haiku 5.5 od Anthropicu a model Inkling 2 Small od Thinking Machines prekonáva výrazne pri šesťkrát menšom počte parametrov.

Podľa Artificial Analysis má Flash 5 vyššie skóre v indexe inteligencie než model Ergo od Amazonu. Zhruba sa vyrovná modelu V4.1 Flash od DeepSeeku, ale zatiaľ nedosahuje schopnosti modelu Kimi K3.1 od Moonshotu, ktorý je približne sedemkrát väčší.

Výber porovnaní ukazuje, kam firma mieri. V otvorene vydávaných modeloch udávajú tempo čínske laboratóriá ako DeepSeek a Moonshot a Mistral chce európskym firmám a vývojárom ponúknuť konkurencieschopnú alternatívu podobnej alebo menšej veľkosti.

## Tvrdenia o bezpečnosti

Pierre Stock, viceprezident Mistralu pre vedu, pre TechCrunch hovorí: "We found internally that our model refuses to do malicious actions way more than all the open-source competitors." Podľa interných testov teda model odmieta škodlivé požiadavky oveľa častejšie než otvorení konkurenti. Nezávislé údaje k tomu správa neuvádza.

## Peniaze a infraštruktúra

V ten istý týždeň Mistral oznámil dlhové financovanie vo výške 229 miliónov eur (približne 250 miliónov dolárov) na rozšírenie dátových centier vo Francúzsku. Článok TechCrunch neuvádza licenčné podmienky, ceny ani to, kde sa dajú modely stiahnuť alebo používať cez API.

## Čo to znamená pre vašu firmu

- Schopný model, ktorý sa zmestí na jednu H100, robí vlastnú prevádzku reálnou aj pre stredné firmy, ktoré chcú mať dokumenty na vlastnom hardvéri.
- Flash 5 potrebuje server s viacerými GPU, no stále má nižšie nároky ako najväčšie otvorené modely. Tímy, ktoré skúšajú čínske otvorené modely na agentové programovanie či analýzu, majú teraz európsku alternatívu na testovanie.
- Pre firmy v EÚ, ktoré riešia dátovú suverenitu alebo riziko dodávateľov, môže francúzsky dodávateľ s dátovými centrami vo Francúzsku zjednodušiť nákup aj súlad s predpismi.
- Pred prechodom si overte licenciu a spustite vlastné testy, pretože zverejnené porovnania pochádzajú od výrobcu a vybraných rebríčkov.

Zdroj: [TechCrunch](https://techcrunch.com/2026/12/17/mistral-takes-aim-at-chinas-open-ai-dominance-with-two-new-models/)
