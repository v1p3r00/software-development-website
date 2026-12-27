---
title: "Zo starej dosky na ťažbu kryptomien a šiestich Intel Arc B580 vznikol 72GB AI server za 1600 dolárov"
description: "Zostava bez skrine podľa príspevku na X spracovala 600-tisíc e-mailov rýchlosťou vyše 1600 tokenov za sekundu. Nezávisle overené to nie je."
cover: "/images/library/lib-ai-gpu/cover.webp"
coverAlt: "Grafický procesor na grafickej karte"
coverCredit: "Foto: Marco123456789~enwiki / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_G94_GPU_9600_GT.jpg"
tags: [it-správy, hardware, local-ai, intel-arc]
date: 2026-12-27 07:42
image: /articles/mining-motherboard-72gb-ai-server/share-sk.jpg
---

Stará základná doska na ťažbu kryptomien poslúžila ako základ domáceho AI servera so 72 GB grafickej pamäte za približne 1600 dolárov. Stroj spracoval 600-tisíc e-mailov bez toho, aby odišli do cloudu, napísal 26. decembra web Wccftech. Informácie pochádzajú z príspevku účtu Crazy ML na sieti X.

## Čo je vnútri

Súčiastky sú bežné a časť z nich má už niekoľko rokov:

- základná doska ASRock H510 Pro BTC+ so šiestimi dlhými slotmi PCIe
- šesť grafických kariet Intel Arc B580, každá s 12 GB pamäte
- procesor Intel Core i5-11400T
- 16 GB pamäte DDR4
- zdroj Leadex III

Skriňa chýba. Základná doska je priskrutkovaná ku kusu dreva a karty sedia na otvorených držiakoch.

Základom riešenia je práve doska. Vznikla na ťažbu, preto má sloty dosť ďaleko od seba na šesť veľkých kariet. Na bežnú dosku sa zmestí jedna alebo dve.

## Čo dokáže

Server má podľa príspevku vytvárať viac ako 1600 tokenov za sekundu. Token je kúsok textu, zvyčajne slovo alebo jeho časť. Ide o súčet mnohých súbežných požiadaviek, jedna konverzácia by bola oveľa pomalšia.

Hodí sa to na úlohy, ktoré bežia na pozadí. E-maily sú typickým príkladom, pretože model môže cez noc triediť, zhŕňať alebo indexovať tisíce správ a nikto nečaká na okamžitú odpoveď.

Wccftech vyčísľuje náklady zhruba na 1 dolár za každý token za sekundu. Podľa nášho prepočtu vyšiel gigabajt grafickej pamäte približne na 22 dolárov.

## Na čo si dať pozor

Všetky výsledky pochádzajú z jedného príspevku. Wccftech nerobil vlastné testy a nezávislé meranie neuvádza.

Pamäť 72 GB je navyše rozdelená medzi šesť kariet. Veľký model treba rozložiť a softvér to musí podporovať. Článok neuvádza spotrebu, hluk ani teploty. Šesť grafických kariet v nepretržitej prevádzke sa na účte za elektrinu prejaví.

Podobné projekty sa objavili už skôr. Wccftech opisuje aj stroj s deviatimi kartami GTX 1060 a 54 GB grafickej pamäte za 35 dolárov. Spája ich myšlienka, že nepotrebná technika na ťažbu ešte poslúži pri modeloch AI.

## Čo to znamená pre vašu firmu

Príklad je užitočný pre firmy s množstvom textov, ktoré nechcú nikam nahrávať, napríklad s e-mailmi zákazníkov, zmluvami alebo požiadavkami na podporu. Triediť či zhŕňať ich možno aj na hardvéri lacnejšom ako dobrá pracovná stanica.

Otvorenú zostavu na kuse dreva si však do kancelárie nedávajte. Odkryté súčiastky, chýbajúca záruka na celý stroj a závislosť od jedného človeka sú skutočné náklady. Rozumným prvým krokom je skúška s jednou grafickou kartou a niekoľkými stovkami vlastných dokumentov. Ak bude kvalita odpovedí stačiť, vypočítate si, koľko hardvéru potrebuje celá úloha, a porovnáte to s cenou cloudovej služby.

Zdroj: [Wccftech](https://wccftech.com/asrock-bitcoin-mining-motherboard-72gb-vram-local-ai-server-1600/)
