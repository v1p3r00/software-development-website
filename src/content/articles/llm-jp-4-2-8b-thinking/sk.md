---
title: "Japonsko vydalo otvorený AI model LLM-jp-4.2 8B Thinking, zmestí sa do 5,5 GB"
description: "Model s 8,6 miliardy parametrov získal vo vlastných testoch tvorcov 67,14 bodu, viac než predchádzajúca verzia s 33 miliardami. Licencia je Apache 2.0."
cover: "/images/library/lib-hw-laptop-2/cover.webp"
coverAlt: "Notebook otvorený na servis"
coverCredit: "Foto: Solutionservice21 / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Laptop_open_servicing.jpg"
tags: [it-správy, ai, japan]
date: 2026-12-28 07:23
image: /articles/llm-jp-4-2-8b-thinking/share-sk.jpg
---

Japonský Národný inštitút informatiky (NII) vydal 25. decembra otvorený AI model, ktorý sa zmestí aj na domáci počítač. LLM-jp-4.2 8B Thinking má približne 8,6 miliardy parametrov a jeho najmenšia zverejnená verzia má 5,5 GB. Vo vlastných testoch inštitútu prekonal predchádzajúci model s 33 miliardami parametrov.

Zameriava sa na japončinu, podporuje však aj angličtinu. Notebookcheck uvádza licenciu Apache 2.0, ktorá dovoľuje komerčné použitie, úpravy aj ďalšie šírenie.

## Čísla

NII zverejňuje jedno celkové skóre. Je to priemer piatich rovnako dôležitých oblastí: znalosti, uvažovanie, programovanie, plnenie pokynov a agentné úlohy, pri ktorých model používa nástroje a pracuje vo viacerých krokoch.

- LLM-jp-4.2 8B Thinking: 67,14
- Qwen3.5-9B, čínsky model podobnej veľkosti: 67,02
- LLM-jp-4.1 33B, predchádzajúci veľký model: 65,16
- LLM-jp-4.1 8B, priamy predchodca zo septembra: 55,45

Náskok pred Qwen3.5-9B je 0,12 bodu, teda prakticky remíza. Notebookcheck dopĺňa, že v uvažovaní japonský model za Qwenom zaostáva. Všetky hodnoty pochádzajú od tvorcov a nezávislé testy zatiaľ chýbajú.

## Čo sa od septembra zmenilo

Nový model vznikol ďalším trénovaním LLM-jp-4.1 8B. NII použil viac materiálu a pridal úlohy, pri ktorých sa dá výsledok overiť.

- Na učenie pokynov sa použilo asi 35 miliárd tokenov, zhruba trojnásobok oproti minulosti.
- Počet dvojíc odpovedí, na ktorých sa model učí rozoznať lepšiu z nich, vzrástol približne na 530-tisíc. To je asi 1,7-násobok.
- Učenie posilňovaním stálo na matematických a programátorských úlohách. Zo zbierky Aizu Online Judge, ktorú poskytla Univerzita Aizu, vzniklo asi 20-tisíc nových programátorských úloh.

Model trénoval aj v prostredí, kde bolo treba nájsť chybu v softvéri, opraviť ju a výsledok otestovať. Podľa NII vďaka tomu lepšie zvláda úlohu agenta. Časť tréningových dát je verejná na Hugging Face, ak to dovoľuje ich licencia.

## Čo potrebujete na spustenie

Na výber je viac verzií. Súbor s plnou presnosťou vo formáte GGUF, ktorý používajú obľúbené programy pre lokálnu AI, má 17,2 GB. Verzia zmenšená na 4 bity má 5,5 GB. Zmenšenie šetrí pamäť a zvyčajne uberie z presnosti. O koľko, to zo zverejneného skóre nezistíte.

Kontextové okno má 65 536 tokenov. Toľko textu dokáže model spracovať naraz a stačí to aj na dlhé dokumenty. Dlhý kontext si však okrem veľkosti súboru vyžiada ďalšiu pamäť.

## Čo bude ďalej

NII chystá v rade 4.2 dva väčšie modely s označením 32B-A3B a 33B. Notebookcheck ich čaká budúci rok. Samotný inštitút uvádza len to, že vyjdú, keď budú hotové.

## Čo to znamená pre vašu firmu

Takto veľký model môže bežať na vašom vlastnom počítači, takže dokumenty nemusia opustiť firmu. To sa hodí pri zmluvách, údajoch zákazníkov a interných poznámkach.

Pre slovenské texty to nie je prirodzená voľba, pretože model vznikol pre japončinu a angličtinu. Zaujímavý je skôr pre firmy, ktoré majú japonských partnerov alebo prekladajú japonské dokumenty.

Notebookcheck ho opisuje ako výskumné vydanie, nie hotový produkt. Pred ostrým nasadením ho vyskúšajte na vlastných príkladoch a odpovede nechajte skontrolovať človekom.

Zdroje: [NII LLMC](https://llmc.nii.ac.jp/topics/llm-jp-4-2-8b/), [Notebookcheck](https://www.notebookcheck.net/Japan-s-new-8B-AI-model-fits-into-a-5-5-GB-download.1488763.0.html), [Hugging Face](https://huggingface.co/llm-jp/llm-jp-4.2-8b-thinking)
