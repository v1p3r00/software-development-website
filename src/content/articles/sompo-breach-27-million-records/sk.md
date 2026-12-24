---
title: "Z japonskej poisťovne Sompo mohlo uniknúť až 27,57 milióna záznamov"
description: "Útočníci sa 4. decembra dostali do dotazníkového systému dodávateľa. Bankové údaje ani karty podľa Sompo neunikli a zneužitie sa zatiaľ nepotvrdilo."
cover: "/images/library/lib-business-office-2/cover.webp"
coverAlt: "Pracovník pri stole v tichej kancelárii"
coverCredit: "Foto: Jadon Barnes xjadonx / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lone_office_worker_(Unsplash).jpg"
tags: [it-správy, security, data-breach]
date: 2026-12-24 07:33
image: /articles/sompo-breach-27-million-records/share-sk.jpg
---

Poisťovňa Sompo Japan Insurance varuje, že pri útoku na jedného z jej dodávateľov mohlo uniknúť až 27,57 milióna záznamov. Číslo zverejnila 21. decembra v druhej správe o prípade a o deň neskôr o ňom písal BleepingComputer.

Do vlastnej siete Sompo sa útočníci podľa poisťovne nedostali. Prenikli na servery firmy Scala Communications, ktorá pre ňu prevádzkuje dotazníkový systém "i-entry".

## Čo sa stalo

Neoprávnený prístup trval 4. decembra približne od 3:28 do 18:11 japonského času, uvádza technologický web SmartScope na základe správ Sompo. Scala potom zablokovala cestu, ktorú útočníci použili. Prvé oznámenie vydala poisťovňa 7. decembra.

Ide o druhý incident u toho istého dodávateľa v priebehu niekoľkých mesiacov. V októbri bol oznámený prienik do systému "i-ask", ktorý Scala používa na otázky zákazníkov. Sompo oba prípady rieši oddelene.

## Čo záznamy obsahujú

Sompo rozdeľuje údaje, ktoré mohli uniknúť, do skupín:

- najviac 11,62 milióna záznamov s menom, kontaktom, dátumom narodenia a číslom zmluvy
- najviac 2,39 milióna s menom, kontaktom a číslom zmluvy
- najviac 2,28 milióna s menom, kontaktom a číslom zmluvy poistenej osoby
- najviac 960-tisíc voľných textových odpovedí, z ktorých niektoré môžu obsahovať zdravotné údaje
- najviac 620-tisíc s neznámym číslom zmluvy
- najviac 9,7 milióna údajov, ktoré bez databázy Sompo nikoho neidentifikujú, napríklad samotné číslo zmluvy
- najviac 3-tisíc iných kombinácií

Súčet neznamená počet ľudí. SmartScope upozorňuje, že skupiny sa prekrývajú a Sompo údaje ešte páruje. Koľkých osôb sa prípad týka, poisťovňa neuviedla.

Čísla bankových účtov, platobné karty ani japonské osobné identifikátory My Number podľa Sompo medzi dotknutými údajmi nie sú. Vyšetrovanie zatiaľ nenašlo známky toho, že by niekto záznamy zverejnil alebo zneužil. Do vydania článku na BleepingComputer sa k útoku neprihlásila žiadna ransomvérová skupina.

## Koho sa to môže týkať

Systém slúžil na viacero účelov, napríklad na dotazníky po uzavretí zmluvy alebo nahlásení škody, na kampane autopoistenia a na formuláre na zrušenie online služieb. Prípad sa môže týkať aj súčasných a bývalých zamestnancov a agentúr, pretože v systéme bežali aj interné prieskumy.

Sompo bude dotknutých ľudí informovať priamo, keď ich identifikuje. Vyšetrovanie pokračuje.

## Čo to znamená pre vašu firmu

Vlastné systémy Sompo vydržali, a firma napriek tomu vysvetľuje možný únik miliónov záznamov. Dotazníkový nástroj pôsobí popri databáze zákazníkov neškodne, no môžu sa v ňom nazbierať rovnaké mená, dátumy narodenia a čísla zmlúv.

Niekoľko vecí sa oplatí skontrolovať v každej firme:

- Spíšte všetky externé služby, ktoré uchovávajú údaje zákazníkov, vrátane formulárov, dotazníkov, newsletterov a rezervačných systémov.
- Pýtajte si menej údajov. Dotazník spokojnosti len zriedka potrebuje dátum narodenia.
- Mažte staré odpovede. Určte lehotu a overte, či ju poskytovateľ naozaj dodržiava.
- Pozor na voľné textové polia. Ľudia do nich píšu aj to, na čo ste sa nepýtali, vrátane zdravotných údajov.
- Prečítajte si zmluvu: dokedy vám musí poskytovateľ oznámiť incident a kto informuje zákazníkov.

Ak ste klientom Sompo, dajte si pozor na hovory a e-maily, ktoré spomínajú vaše meno alebo zmluvu. Neotvárajte v nich odkazy a podporu kontaktujte cez oficiálnu stránku poisťovne.

Zdroje: [BleepingComputer](https://www.bleepingcomputer.com/news/security/insurance-giant-sompo-warns-of-breach-exposing-276-million-records/), [SmartScope](https://smartscope.blog/en/blog/sompo-japan-i-entry-data-breach-no-bank-2026/)
