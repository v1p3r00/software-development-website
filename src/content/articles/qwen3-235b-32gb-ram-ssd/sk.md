---
title: "Výskumník spustil 235-miliardový model Qwen3 od Alibaby na PC s 32 GB RAM bez GPU vďaka streamovaniu z NVMe SSD"
description: "Štúdia na arXiv ukazuje Qwen3-235B-A22B bežiaci len na CPU na Windows PC s 32 GB RAM rýchlosťou do 0,38 tokenu za sekundu, váhy expertov sa načítavajú z SSD."
cover: "/images/library/lib-hw-ssd-2/cover.webp"
coverAlt: "Disk SSD NVMe"
coverCredit: "Foto: Jacek Halicki / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:2017_Dysk_SSD_Plextor_M8Pe(Y)_256GB.jpg"
tags: [it-správy, ai, qwen, alibaba]
date: 2026-12-12 07:22
image: /articles/qwen3-235b-32gb-ram-ssd/share-sk.jpg
---

Nezávislý výskumník ukázal, že model Qwen3-235B-A22B od Alibaby s 235 miliardami parametrov dokáže bežať na obyčajnom stolnom počítači s 32 GB RAM bez akcelerácie grafickou kartou, ak väčšinu modelu streamuje z NVMe SSD. Shriniwas Ramesh Suram opisuje riešenie v štúdii na arXiv s názvom „Capacity-Law Serving of a 235B Mixture-of-Experts Model on 32 GB Host Memory: Routing Traces and Union Demand on a Consumer SSD“. Portál Wccftech o práci informoval v piatok 11. decembra.

Výsledok je skôr dôkazom konceptu než praktickým spôsobom, ako sa rozprávať s modelom takejto veľkosti. V najlepšom prípade zostava vygenerovala 0,38 tokenu za sekundu.

## Hardvér a problém

Podľa Wccftech bol testovacím strojom počítač s Windows 11, procesorom Intel Core i9-12900, 32 GB systémovej pamäte a NVMe SSD. Mal aj grafickú kartu Nvidia GeForce RTX 3070 s 8 GB pamäte, tá však zostala nečinná. Podľa štúdie inferencia bežala len na CPU pomocou llama.cpp vo WSL2.

Qwen3-235B-A22B je model typu mixture-of-experts (MoE). Má spolu 235 miliárd parametrov, no pre každý token aktivuje len približne 22 miliárd, pretože každý token smeruje do malej skupiny špecializovaných podsietí, takzvaných expertov. Aj po kompresii na 4-bitovú presnosť vo formáte GGUF má model asi 133 GB, teda zhruba štvornásobok pamäte počítača.

Priamočiary prístup zlyhá. Ako uvádza štúdia: „Plné CPU mmap padne pri alokácii 105 GB buffera CPU_REPACK“ (Full CPU mmap dies allocating a 105 GB CPU_REPACK buffer).

## Streamovanie expertov z SSD

Suramov prístup drží často potrebné dáta v RAM a váhy expertov načítava z SSD podľa potreby, s pevným počtom slotov vo vyrovnávacej pamäti expertov. S 8 slotmi model generoval 0,29 tokenu za sekundu, s 12 slotmi dosiahol 0,38 tokenu za sekundu. Maximálna spotreba pamäte procesu bola 16,70 GiB, v rámci 21 GiB RAM dostupných pre WSL.

SSD zvládal náhodné priame čítanie rýchlosťou približne 2,34 až 2,37 GB za sekundu. Úzkym hrdlom je, že experti, ktorých model potrebuje, sa počas generovania textu neustále menia. Podľa meraní model v okne štyroch tokenov použil v priemere 18,98 rôznych expertov, teda viac, než by sa zmestilo do vyrovnávacej pamäte so 16 slotmi. Preto je ťažké predpovedať, čo načítať vopred, a priepustnosť SSD je ďaleko za RAM aj VRAM.

Wccftech odhaduje, že pri tejto rýchlosti by odpoveď s 500 slovami trvala zhruba pol hodiny, bez času na spracovanie zadania. Na porovnanie portál uvádza, že Microsoft predviedol rovnaký model Qwen3 na niekoľkých prepojených počítačoch s Windows rýchlosťou približne 18,5 tokenu za sekundu. Kód je spolu so štúdiou zverejnený na GitHube.

## Čo to znamená pre vašu firmu

Málokto bude chcieť čakať na odpoveď pol hodiny a samotná štúdia je predovšetkým meraním toho, ako sa smerovanie v MoE modeloch správa pri nedostatku pamäte. Jej hodnota je v číslach. Ukazuje, že spúšťanie veľkých MoE modelov na lacnom hardvéri obmedzuje kapacita pamäte, nie výpočtový výkon, a že streamovanie z SSD ich dokáže vôbec rozbehnúť.

Pre firmy, ktoré zvažujú lokálnu AI z dôvodu ochrany údajov alebo nákladov, je praktickým ponaučením prispôsobiť veľkosť modelu hardvéru. Menšie MoE modely s niekoľkými miliardami aktívnych parametrov bežia na pracovných staniciach použiteľnou rýchlosťou, modely v triede 200 miliárd parametrov však stále potrebujú veľa RAM, pamäte GPU alebo viacero strojov. Takáto práca zároveň pomáha nástrojom ako llama.cpp, takže inteligentnejšie ukladanie expertov do vyrovnávacej pamäte na bežnom hardvéri sa časom môže zlepšiť.

Zdroj: [arXiv](https://arxiv.org/abs/2612.15529), [Wccftech](https://wccftech.com/researcher-runs-alibabas-massive-235b-ai-model-on-a-pc-with-just-32-gb-of-ram-and-no-gpu-acceleration-using-an-ordinary-ssd/)
