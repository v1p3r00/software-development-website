---
title: "DeepSeek V4.1 Flash beží na štyroch kartách Nvidia z roku 2017, autor hlási až 284 tokenov za sekundu"
description: "Nástroj Dyalith je napísaný v jazyku Rust a nepotrebuje knižnice CUDA. Rýchlosti nameral sám projekt a jeho licencia nie je open source."
cover: "/images/library/lib-ai-gpu-2/cover.webp"
coverAlt: "Klaster výpočtových uzlov s GPU prepojených káblami"
coverCredit: "Foto: ChrisDag / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Tesla_NVIDIA_GPU_cluster_(3707257190).jpg"
tags: [it-správy, ai, programming]
date: 2027-01-02 07:24
image: /articles/dyalith-deepseek-volta-gpus/share-sk.jpg
---

Nový nástroj na spúšťanie modelov AI s názvom Dyalith dokáže podľa svojho autora prevádzkovať jazykový model DeepSeek V4.1 Flash na štyroch grafických kartách Nvidia z generácie Volta z roku 2017. Najlepší uvedený výsledok je 284,1 tokenu za sekundu. O projekte písal 1. januára 2027 web Wccftech a kód je na GitHube.

Všetky údaje o rýchlosti pochádzajú od autora projektu. Nezávislý test, ktorý by ich potvrdil, sme nenašli.

## Aký počítač je za výsledkom

Karty sú staré, zvyšok zostavy však malý nie je:

- štyri karty Volta, každá s 32 GB pamäte, spolu 128 GB
- dva serverové procesory Intel Xeon Gold 6240R
- 640 GB systémovej pamäte
- prepojenie kariet cez PCIe 3.0 bez rýchlejšieho NVLink od Nvidie

Systémová pamäť je nevyhnutná. Úplná verzia modelu zaberá 476 GiB, teda takmer štyrikrát viac, než sa zmestí na všetky karty. DeepSeek V4.1 Flash je model typu mixture-of-experts, takže na každé slovo potrebuje iba niektoré svoje časti. Dyalith drží často používané časti na kartách a ostatné v pamäti počítača.

## Čo hovoria čísla

Najvyšší údaj potrebuje vysvetlenie. Rýchlosť 284,1 tokenu za sekundu dosiahla silno komprimovaná verzia modelu vo formáte IQ2_XXS pri programátorskej úlohe. Takáto kompresia šetrí pamäť, no zvyčajne zhoršuje kvalitu odpovedí.

Väčšia verzia vo formáte MXFP4 dosiahla podľa Wccftechu najviac 142,3 tokenu za sekundu. Stránka projektu na GitHube uvádza 45 až 82,6 tokenu za sekundu pri studenom štarte, keď potrebné dáta ešte nie sú pripravené na kartách.

Dyalith sľubuje aj kontext približne 10,5 milióna tokenov, čo umožňuje kompresia pracovnej pamäte modelu. Wccftech upozorňuje, že najvyššie rýchlosti neboli namerané s takto zaplneným kontextom. Pri 829 000 tokenoch dosiahol komprimovaný model 102,2 tokenu za sekundu.

## V čom je iný

Väčšina softvéru AI pre karty Nvidia stojí na CUDA, programovacej platforme tejto firmy. Dyalith jej knižnice obchádza. Je napísaný v jazyku Rust, komunikuje priamo s ovládačom Nvidie pre Linux a na čipoch spúšťa vlastný nízkoúrovňový kód. Ovládač jadra od Nvidie je však stále potrebný, takže úplne bez softvéru výrobcu sa nezaobíde.

Program funguje na dvoch rodinách čipov. Prvou je Volta, kam patria V100 a Titan V, druhou súčasný Blackwell, napríklad RTX 5080 a 5090. Generácie medzi nimi sú zatiaľ iba v pláne. K dispozícii je webové rozhranie aj rozhranie kompatibilné s OpenAI, takže sa naň môžu pripojiť existujúce programy.

## Licencia má výnimku

Kód si môže prečítať každý, no v bežnom zmysle nejde o open source. Samotný projekt používa označenie „source-available“, teda softvér s dostupným zdrojovým kódom. Podmienky sa podobajú licencii MIT, ale vylučujú dve firmy, Anthropic a OpenAI. Bežné definície open source takéto vylúčenie nepripúšťajú.

Projekt je navyše veľmi mladý. Keď sme si pozreli jeho stránku na GitHube, obsahovala 13 commitov a nemala žiadnu hviezdičku.

## Čo to znamená pre vašu firmu

Použité serverové karty môžu vyzerať ako lacná cesta k súkromnej AI na vlastnom hardvéri. Projekt naznačuje, že staré karty môžu byť užitočné, ak sa im softvér presne prispôsobí. Pred nákupom zvážte tieto body:

- **Pamäť rozhoduje.** Počítač so 640 GB pamäte je server a samotná pamäť môže stáť viac než staré karty.
- **Prevádzka niečo stojí.** Štyri karty pre dátové centrá potrebujú veľa elektriny a chladenia.
- **Podpora je neistá.** Nový projekt s jedným autorom je pri každodennej prevádzke riziko.
- **Urobte si vlastný test.** Zmerajte rýchlosť a kvalitu odpovedí na svojich dokumentoch s tou verziou modelu, ktorú chcete používať.

Pre firmu je Dyalith zatiaľ zaujímavý experiment. Na ostrú prevádzku sú bezpečnejšou voľbou zavedené nástroje s väčšou komunitou.

Zdroj: [Wccftech](https://wccftech.com/four-nvidia-gpus-from-2017-run-deepseek-v4-1-flash-at-up-to-284-tokens-per-second-without-cuda-support-10-5-million-token-context/), [Dyalith na GitHube](https://github.com/dyalith/dyalith)
