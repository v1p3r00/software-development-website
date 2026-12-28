---
title: "Patent Huawei ukazuje cestu k čipom triedy 1,4 nm so staršími litografickými strojmi"
description: "Prihláška z roku 2022 opisuje šesťnásobné vzorovanie s rozstupom 14 až 18 nm. Či by postup obstál v sériovej výrobe, zatiaľ nie je jasné."
cover: "/images/library/lib-hw-cpu/cover.webp"
coverAlt: "Zbierka historických procesorov"
coverCredit: "Foto: Martijn Boer / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Collection_of_historical_CPUs.jpg"
tags: [it-správy, hardware, chips]
date: 2026-12-28 07:29
image: /articles/huawei-1-4nm-sasp-patent/share-sk.jpg
---

Patentová prihláška Huawei z roku 2022 opisuje, ako by sa veľmi jemné spoje v čipoch dali vyrábať na starších litografických strojoch. O dokumente CN119301758A písal 27. decembra Wccftech a spojil ho s plánom firmy dosiahnuť do roku 2031 hustotu čipov triedy 1,4 nm. Metóda sa volá samozarovnané šesťnásobné vzorovanie, skrátene SASP.

Ide o patent, nie o hotový výrobok. Huawei neoznámilo, že postup používa, a Wccftech je k jeho šanciam vo výrobe skeptický.

## Prečo Huawei potrebuje obchádzku

Najvyspelejšie čipy na svete vznikajú litografiou EUV, ktorá kreslí veľmi jemné čiary v menšom počte krokov. Vývozné obmedzenia však tieto stroje do Číny nepustia. Tamojší výrobcovia používajú staršie stroje DUV s argón-fluoridovým (ArF) laserom.

Existujú v dvoch podobách. Pri imerzných strojoch zostruje obraz vrstva vody medzi šošovkou a kremíkovou doskou. Suché stroje pracujú bez nej a sú menej presné. Podľa Wccftechu ohrozujú americké vývozné pravidlá vrátane nového zákona MATCH Act už aj prístup k imerzným strojom. Postup založený najmä na suchých strojoch by preto bol pre Huawei užitočnou zálohou.

## Ako funguje šesťnásobné vzorovanie

Ak stroj nedokáže nakresliť čiary dosť blízko pri sebe, výrobcovia prácu rozdelia na viac krokov. Na boky existujúcich čiar nanesú tenkú vrstvu a použijú ju ako šablónu pre nové, hustejšie čiary. Nové čiary sa riadia podľa starých, preto sa metóda nazýva samozarovnaná.

Rozstup je vzdialenosť medzi rovnakými bodmi dvoch susedných čiar. Wccftech uvádza tieto hranice:

- **Štvornásobné vzorovanie (SAQP):** končí pri rozstupe okolo 24 nm, čo zhruba zodpovedá triede 3 nm.
- **Šesťnásobné vzorovanie (SASP):** mohlo by dosiahnuť 14 až 18 nm.

Metóda Huawei má dve fázy. V prvej vzniknú trojnásobným vzorovaním párne dráhy vrátane napájacích a uzemňovacích vodičov. Na to stačia suché stroje ArF. V druhej vzniknú dvojnásobným vzorovaním nepárne dráhy, ktoré ležia v inej výške než párne.

Čiary treba potom na správnych miestach prerušiť. Rezy s rozstupom aspoň 90 nm si vyžadujú jednu expozíciu na imerznom stroji alebo dve na suchom.

## Problémom je počet krokov

Jedna z vrstiev spojov, označená M1, by mala rozstup 45 nm. Wccftech s odkazom na analýzu Fredericka Chena píše, že na ňu treba dvojnásobné vzorovanie s imerziou alebo trojnásobné so suchými strojmi.

Každý ďalší krok stojí čas a peniaze a môže pridať chyby. Kroky musia na seba nadväzovať s presnosťou na niekoľko nanometrov. Aj postup, ktorý funguje v laboratóriu, môže dávať príliš málo dobrých čipov na to, aby sa oplatil. Wccftech dodáva, že tomu uverí, až keď to uvidí.

## Čo zatiaľ povedalo Huawei

Firma v máji 2026 predstavila prístup LogicFolding, ktorým chce zvyšovať hustotu čipov bez najnovších strojov. Cieľom je dosiahnuť do roku 2031 hustotu porovnateľnú s triedou 1,4 nm. Názvy ako 1,4 nm označujú generáciu technológie a neudávajú rozmer žiadnej skutočnej časti čipu.

Patent nedokazuje, že SASP je súčasťou tohto plánu. Súvislosť uvádza Wccftech, nie samotná firma.

## Čo to znamená pre vašu firmu

Pre kupujúcich počítačov, telefónov či serverov sa v blízkej budúcnosti nič nemení. Cieľový rok je vzdialený päť rokov a patentová prihláška nehovorí nič o výťažnosti ani o cene.

Firmám v dodávateľskom reťazci polovodičov prípad ukazuje, ako vývozné pravidlá ovplyvňujú výskum. Ak sa prístup k imerzným strojom obmedzí, dopyt sa môže presunúť k zariadeniam na nanášanie vrstiev, leptanie a meranie, pretože viacnásobné vzorovanie potrebuje viac takých krokov. Dodávatelia v týchto oblastiach by mali sledovať, na ktoré stroje sa nové americké pravidlá vzťahujú. Aktuálny stav zákona opisujeme v [článku o zákone o vývoze čipov](/sk/articles/trump-chip-bill-unsigned-taiwan/).

Zdroje: [Wccftech](https://wccftech.com/huawei-1-4nm-sasp-patent-dry-arf/), [Fortune](https://fortune.com/2026/05/25/huawei-touts-chip-breakthrough-to-shorten-gap-with-tsmc)
