---
title: "Otvorený model Qwen4-35B-A3B od Alibaby vedie rebríček Hugging Face"
description: "Model s licenciou Apache 2.0 má asi 35 miliárd parametrov, z toho 3,8 miliardy aktívnych na token."
cover: "/images/library/lib-ai-gpu-2/cover.webp"
coverAlt: "Klaster výpočtových uzlov s GPU prepojených káblami"
coverCredit: "Foto: ChrisDag / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Tesla_NVIDIA_GPU_cluster_(3707257190).jpg"
tags: [ai-news, ai-models]
date: 2026-12-16 08:00
---

Tím Qwen z Alibaby vydal 4. decembra model Qwen4-35B-A3B a otvorený model sa rýchlo dostal na vrchol rebríčka trendov na Hugging Face. Vyšiel pod licenciou Apache 2.0, ktorá umožňuje komerčné použitie, a je ďalšou generáciou po predbežnej verzii Qwen3.8-Flash-Next.

## Malá aktívna veľkosť, dlhý kontext

Model má asi 35 miliárd hlavných parametrov, no pre každý token je aktívnych len približne 3,8 miliardy. Je to návrh so zmesou expertov s 256 expertmi, z ktorých na každom tokene pracuje 8 a jeden spoločný expert. Navyše má asi 20,5 miliardy parametrov v novej tabuľke n-gramových vnorení pre každú vrstvu, spolu teda približne 56 miliárd.

Textový dekodér kombinuje dva druhy vrstiev. Po troch vrstvách Gated DeltaNet, lacnejšej forme pozornosti, nasleduje jedna vrstva Qwen Sparse Attention a tento vzor sa opakuje desaťkrát. Pomáha to modelu zvládnuť natívny kontext jedného milióna tokenov. Prijíma text, obrázky a video a píše text. Používatelia si môžu zvoliť úroveň uvažovania od vypnutej po „xhigh“.

## Rýchly na jednom GPU

Podľa Hugging Face dosahuje model na jednom GPU Nvidia H200 s vLLM asi 330 tokenov za sekundu pri jednej požiadavke a spolu asi 2 660 pri 64 súbežných požiadavkách. Kvantované verzie GGUF fungujú v llama.cpp, kde zabudovaný návrhový model zrýchlil generovanie na čipe Apple M5 asi o 22 percent. Model mal od prvého dňa podporu v transformers, llama.cpp, vLLM, SGLang a MLX a ponúka sa na AWS, Google Cloud a v lokálnej ponuke Dellu.

## Aký je dobrý

Tím Qwen uvádza, že je porovnateľný s oveľa väčším Qwen3.8-Flash-Next a v niektorých úlohách lepší. Výsledky testov zverejnil len ako graf. Blog ukazuje aj malý pokus s posilňovaným učením na triedenie bezpečnostných upozornení, kde doladený adaptér zvýšil počet úspešne vyriešených z 12 odložených úloh zo 4 na 6.

## Popularita

Za pár dní ukazovala hlavná stránka modelu asi 103 000 stiahnutí a takmer 6 000 páči sa mi a repozitár GGUF prekročil 1,1 milióna stiahnutí. Malé modely so zmesou expertov sú medzi vývojármi obľúbené, pretože bežia na jednom GPU alebo výkonnom notebooku a v mnohých úlohách sa vyrovnajú oveľa väčším modelom.

Zdroj: [Hugging Face](https://huggingface.co/blog/qwen4), 3. decembra 2026
