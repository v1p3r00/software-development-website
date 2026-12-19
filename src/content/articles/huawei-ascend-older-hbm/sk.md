---
title: "Huawei podľa správ varuje zákazníkov, že budúce AI čipy Ascend môžu dostať staršiu pamäť HBM2E alebo LPDDR5"
description: "Pre nedostatok HBM3E Huawei údajne upozornil zákazníkov, že nové akcelerátory Ascend môžu mať staršiu pamäť, hoci na rok 2027 plánuje vyše 2 milióny kusov."
cover: "/images/library/lib-ai-gpu/cover.webp"
coverAlt: "Grafický procesor na grafickej karte"
coverCredit: "Foto: Marco123456789~enwiki / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_G94_GPU_9600_GT.jpg"
tags: [it-správy, hardvér, huawei, ai čipy]
date: 2026-12-19 07:22
image: /articles/huawei-ascend-older-hbm/share-sk.jpg
---

Huawei upozornil zákazníkov, že niektoré pripravované akcelerátory umelej inteligencie Ascend môžu prísť so staršou alebo pomalšou pamäťou, napríklad HBM2, HBM2E alebo dokonca LPDDR5, pretože firma nezíska dosť pamäte súčasnej generácie HBM3E. Uvádza to správa agentúry Reuters z 18. decembra 2026, ako ju zhrnul Wccftech. Varovanie prichádza v čase, keď čínska firma podľa správ plánuje v roku 2027 zhruba zdvojnásobiť dodávky čipov Ascend na viac ako 2 milióny kusov. Huawei správu verejne nepotvrdil.

## Cieľ, na ktorý nemusí stačiť pamäť

Podľa správy dostali dodávatelia číslo vyše 2 miliónov akcelerátorov na rok 2027 ako "plánovacie usmernenie, nie pevnú prognózu dodávok". Aj tak ukazuje, aký dopyt Huawei očakáva od čínskych vývojárov AI, ktorí pre americké exportné obmedzenia nemôžu kupovať najpokročilejšie čipy Nvidie.

Úzkym hrdlom je pamäť. Moderné akcelerátory AI sa spoliehajú na pamäť s vysokou priepustnosťou (HBM), teda vrstvenú DRAM umiestnenú vedľa procesora, ktorá dodáva dáta dosť rýchlo na trénovanie a prevádzku veľkých modelov. Americké pravidlá zakazujú dvom popredným výrobcom HBM, firmám SK Hynix a Samsung, predávať HBM do Číny. Huawei je preto odkázaný najmä na domácich dodávateľov.

Wccftech cituje odhady Morgan Stanley, podľa ktorých čínsky výrobca pamätí CXMT začal vyrábať HBM, no jeho výťažnosť pri HBM3E je od novembra 2026 okolo 40 percent. Na tejto úrovni by produkcia CXMT v roku 2027 stačila zhruba na 800 000 akcelerátorov, teda výrazne menej ako 2 milióny.

Druhým obmedzením je výroba čipov. SMIC, ktorý vyrába procesory AI pre Huawei, je obmedzený na proces triedy 7 nm na starších litografických zariadeniach DUV. Pri čipoch AI s plochou približne 400 štvorcových milimetrov údajne dosahuje výťažnosť nad 40 percent.

## Čo by znamenala staršia pamäť

Návrat k HBM2 alebo HBM2E by znamenal nižšiu priepustnosť na jeden stack ako pri HBM3E. LPDDR5, pamäť zo smartfónov a notebookov, je oveľa lacnejšia a ľahšie dostupná, ale výrazne pomalšia ako ktorákoľvek generácia HBM. Podľa Wccftech LPDDR5 zvládne inferenciu AI, teda prevádzku natrénovaného modelu, no na trénovanie veľkých jazykových modelov sa príliš nehodí.

## Skoršie signály nedostatku

Nedostatok pamäte nie je nový. V novembri The Information, ako zhrnul The Next Web, informoval, že Huawei niektorým zákazníkom oznámil, že Ascend 960DT bude bežať prevažne na HBM od Samsungu a SK Hynix, a niektorých požiadal, aby si pamäť zaobstarali sami. Rovnaká správa opisovala pašovanie HBM do Číny v maskovaných serverových balíkoch a uvádzala, že cena jednej jednotky HBM3E na šedom trhu vzrástla približne na 4 000 dolárov. SK Hynix uvádza, že Huawei nedodáva od roku 2020, a obe kórejské firmy tvrdia, že dodržiavajú exportné pravidlá. TNW upozorňuje, že tieto tvrdenia nedokázal nezávisle overiť.

Ascend 960DT sa očakáva v prvom štvrťroku 2027, údajne s 288 GB HBM a priepustnosťou 9,6 TB/s, ako konkurent čipu Nvidia B200.

## Dopad na zákazníkov

Nedostatok môže zasiahnuť najväčších odberateľov Huawei. Podľa Wccftech DeepSeek plánuje 160 000 akcelerátorov Ascend pre výpočtové zariadenie s výkonom na úrovni gigawattu, čo pri obmedzenej ponuke nemusí byť v samotnom roku 2027 realizovateľné.

## Čo to znamená pre vašu firmu

Pre firmy, ktoré stavajú služby AI na čínskom hardvéri, správa naznačuje, že dostupná kapacita v roku 2027 môže byť nižšia alebo pomalšia, ako sa ohlasuje. Kupujúci by si mali presne overiť, akú pamäťovú konfiguráciu dostávajú, pretože karta Ascend s LPDDR5 bude mať úplne iný výkon ako karta s HBM3E. Pre širší trh prípad ukazuje, že pri hardvéri pre AI je dnes limitujúcim faktorom skôr pamäť ako procesor, a tento tlak zvyšuje ceny DRAM aj pre všetkých ostatných.

Zdroj: [Wccftech](https://wccftech.com/huawei-ascend-ai-accelerator-rollout-lpddr5-hbm2-supply-crunch/), [The Next Web](https://thenextweb.com/news/huawei-hbm-smuggling-samsung-sk-hynix-ascend-960dt)
