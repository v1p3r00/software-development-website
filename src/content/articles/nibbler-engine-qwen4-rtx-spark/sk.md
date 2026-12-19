---
title: "8 MB engine Nibbler zvláda na notebookoch s RTX Spark model Qwen4-35B rýchlosťou až 1 249 tokenov za sekundu"
description: "Nibbler 0.4.2 dosahuje pri programovaní s Qwen4-35B-A3B priemerne 411 tokenov/s na notebookoch s Windows on Arm a čipom NVIDIA RTX Spark."
cover: "/images/library/lib-co-nvidia/cover.webp"
coverAlt: "Sídlo spoločnosti Nvidia v kalifornskej Santa Clare"
coverCredit: "Foto: Coolcaesar / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_Headquarters.jpg"
tags: [it-správy, ai, llm, nvidia]
date: 2026-12-19 07:04
image: /articles/nibbler-engine-qwen4-rtx-spark/share-sk.jpg
---

Nezávislý projekt prináša malý inferenčný engine, ktorý lokálne spúšťa jazykový model Qwen4-35B od Alibaby na notebookoch s Windows on Arm podstatne rýchlejšie než populárny llama.cpp. Za projektom stojí Helge Keck. Nibbler 0.4.2 je 8 MB engine napísaný v C++ a CUDA, ktorý v priemere 15 programátorských testov dosahuje 411 tokenov za sekundu a pri prepisovaní súboru až 1 249 tokenov za sekundu, informuje Wccftech z 18. decembra 2026. Engine je určený pre notebooky s procesorom NVIDIA RTX Spark (N1X) a je k dispozícii ako open source pod licenciou MIT.

## Model a hardvér

Nibbler spúšťa Qwen4-35B-A3B, hybridný model typu Mixture-of-Experts. Podľa Wccftech má celkovo 57 miliárd parametrov s textovým jadrom s 35 miliardami, na každý token je však aktívnych len 3 miliardy parametrov. Model obsahuje aj tabuľku n-gramových embeddingov s približne 20 miliardami parametrov, modul Multi-Token Prediction (MTP) s 2 miliardami parametrov a kontextové okno s miliónom tokenov.

Engine používa vlastnú 4-bitovú verziu NVFP4 od NVIDIE (nvidia/Qwen4-35B-A3B-NVFP4) bez opätovnej kvantizácie váh a bez kroku dekvantizácie. Merania prebehli na notebooku Surface Laptop Ultra so 128 GB zjednotenej pamäte, z ktorej malo GPU pridelených aspoň 32 GB. Nibbler potrebuje Windows 11 on Arm, čip RTX Spark a ovládač NVIDIA 616.41 alebo novší. Na počítačoch x86 ani na samostatných grafických kartách GeForce RTX nebeží. Model má na stiahnutie približne 45 GB.

## Čísla

Stránka projektu na GitHube porovnáva Nibbler s ďalším enginom Basalt 0.8.0 a so zostavou llama.cpp b13358 na úlohách v C++, C# a JavaScripte, merania sú zo 17. decembra. Vybrané výsledky v tokenoch za sekundu:

- Písanie nového kódu: Nibbler 224 až 257, Basalt 149 až 166, llama.cpp 57 až 58
- Prepis celého súboru: Nibbler 563 až 1 249, Basalt 291 až 358, llama.cpp 74 až 81
- Úprava súboru: Nibbler 543 až 575, Basalt 284 až 314, llama.cpp 77 až 81
- Bežný text: Nibbler 128 až 160, Basalt 77 až 91, llama.cpp 40 až 48
- Spracovanie promptu s 32K tokenmi: Nibbler 7 867, Basalt 7 198, llama.cpp 2 547
- Spracovanie promptu s miliónom tokenov: Nibbler 5 093, Basalt 4 051, llama.cpp nemal dosť pamäte GPU
- Osem požiadaviek naraz: Nibbler 572, Basalt 481, llama.cpp 134

Tvrdenie „až 15-krát rýchlejší“ z titulku Wccftech zodpovedá najlepšiemu prípadu, prepisu súboru, kde 1 249 tokenov za sekundu stojí proti 74 až 81 pri llama.cpp. Pri bežnejších úlohách, napríklad pri písaní nového kódu alebo textu, je rozdiel približne trojnásobný až štvornásobný.

## Odkiaľ pochádza rýchlosť a aké sú obmedzenia

Veľká časť výkonu závisí od modulu MTP, ktorý vopred navrhuje niekoľko tokenov a hlavný model ich prijme alebo odmietne. Podľa Wccftech je miera prijatia pri prepisovaní a refaktoringu 73 až 76 percent, pri pôvodnom texte však len 34 až 45 percent. Preto je prepis súboru oveľa rýchlejší ako písanie niečoho nového. Web upozorňuje, že rýchlosť 1 249 tokenov za sekundu netreba čakať pri každom prompte.

Projekt zverejňuje aj údaje o presnosti. V porovnaní s pôvodným modelom BF16 od Qwenu má Nibbler 0.4.2 priemernú KL divergenciu 0,064 pri texte a 0,027 pri kóde a rovnaký najpravdepodobnejší token volí v 89,8 a 95,7 percentách prípadov. llama.cpp s rovnakými váhami od NVIDIE dosahuje 0,076 a 0,030, resp. 88,8 a 95,7 percenta. Podľa týchto meraní teda zrýchlenie neprináša viditeľnú stratu kvality.

## Ako sa používa

Sprievodná desktopová aplikácia Nibbler App 0.3.0 inštaluje server, načítava a uvoľňuje model a zobrazuje aktuálnu rýchlosť. Server sprístupňuje model lokálne pod názvom qwen4-35b-a3b-nibbler, takže sa k nemu môžu pripojiť programátorské nástroje. Aplikácia nepoužíva cloudovú službu ani účet a na internet sa pripája len pri sťahovaní servera a modelu a pri kontrole aktualizácií.

## Čo to znamená pre vašu firmu

Lokálne spustenie schopného modelu na programovanie odstraňuje poplatky za tokeny cez API a zdrojový kód zostáva na počítači vývojového tímu, čo je dôležité pre firmy s prísnymi pravidlami pre dáta. Nibbler ukazuje, že nové notebooky s Arm čipom RTX Spark dokážu takýto model obsluhovať rýchlosťou, ktorá pôsobí interaktívne. Nevýhodou je úzka podpora hardvéru a to, že ide o projekt jedného človeka, preto by ho tímy mali pred nasadením v ostrej práci dôkladne otestovať.

Zdroj: [Wccftech](https://wccftech.com/custom-c-cuda-engine-nibbler-pushes-qwen4-35b-to-1249-tokens-per-second-on-nvidias-rtx-spark-windows-on-arm-laptops-up-to-15x-faster-than-llama-cpp/), [GitHub: Nibbler App](https://github.com/HelgeMagnusKeck/Nibbler-App)
