---
title: "Unsloth zmenšil model AI Qwen4-35B od Alibaby tak, aby bežal na počítači so 16 GB pamäte"
description: "Verzia s veľkosťou 15,7 GB dosahuje podľa meraní samotnej firmy asi 95 percent výsledkov originálu. Súbory sú na stiahnutie zadarmo."
cover: "/images/library/lib-ai-gpu-2/cover.webp"
coverAlt: "Klaster výpočtových uzlov s GPU prepojených káblami"
coverCredit: "Foto: ChrisDag / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Tesla_NVIDIA_GPU_cluster_(3707257190).jpg"
tags: [it-správy, ai, open-source]
date: 2026-12-30 07:04
image: /articles/unsloth-qwen4-35b-16-gb/share-sk.jpg
---

Unsloth vydal zmenšené verzie modelu AI Qwen4-35B-A3B od čínskej spoločnosti Alibaba. Tie menšie majú bežať na počítačoch so 16 GB pamäte. Súbory ohlásil 28. decembra 2026 a web Wccftech o nich písal o deň neskôr. Všetky údaje o výkone v tomto článku pochádzajú od Unslothu a nikto ich zatiaľ nezávisle nepotvrdil.

## Ako sa model zmenší

Model AI tvoria miliardy čísel. V oficiálnej verzii s označením FP8 zaberá každé z nich 8 bitov. Kvantizácia ukladá čísla menej presne, takže súbor je menší a potrebuje menej pamäte. Zvyčajne sa za to platí určitou stratou kvality.

Unsloth neskracuje všetky časti rovnako. Meria, ktoré majú na výsledok najväčší vplyv, a tie necháva presnejšie. Pre toto vydanie meranie zopakoval na programátorských úlohách, logickom uvažovaní, rozhovoroch vo viacerých jazykoch a štruktúrovaných dátach. Súbory majú formát GGUF, ktorý sa bežne používa na spúšťanie modelov AI na vlastnom počítači.

## Čísla

Unsloth porovnal svoje verzie s oficiálnou v piatich testoch programovania a práce s nástrojmi. Uvádza tieto výsledky:

- **12,5 GB:** 93,35 percenta výkonu originálu
- **15,7 GB:** 95,06 percenta
- **17,9 GB:** 96,08 percenta
- **24,5 GB:** 97,08 percenta
- **39,9 GB:** 98,45 percenta

V teste DeepSWE v1.1 vyriešila verzia s 15,7 GB 64,60 percenta úloh a originál 65,49 percenta. Unsloth tiež tvrdí, že jeho verzie potrebujú o 10 až 20 percent menej tokenov na uvažovanie než konkurenčné, teda k odpovedi prídu s kratším medzitextom.

S grafickou kartou GeForce RTX 5090 firma pri verzii s 24,5 GB udáva rýchlosť až 450 tokenov za sekundu. Token je krátky úsek textu, často časť slova.

## Drobným písmom o 16 GB

Uvedené veľkosti nezahŕňajú časť modelu s názvom Engram, veľkú vyhľadávaciu tabuľku. Môže zostať na disku SSD, takže sa nemusí zmestiť do pamäte, na disku však miesto zaberie.

Pri súbore s 15,7 GB navyše na počítači so 16 GB nezostane takmer nič voľné, hoci pamäť potrebuje aj operačný systém a ďalšie programy. Dlhšie rozhovory a dokumenty si vyžiadajú ešte viac. Na takom stroji je reálnejšie začať s verziou s 12,5 GB, viac priestoru dáva 24 alebo 32 GB pamäte.

Súbory sú zadarmo na Hugging Face, stránke na zdieľanie modelov AI. Fungujú v programe Unsloth Desktop alebo v kompatibilných verziách llama.cpp, obľúbeného nástroja s otvoreným kódom.

## Čo to znamená pre vašu firmu

Model na vlastnom počítači dokáže pracovať bez toho, aby ste dokumenty posielali externej službe. Hodí sa to pri zmluvách, listoch zákazníkom alebo zdrojovom kóde, ktorý nesmie opustiť firmu. Neplatíte ani za jednotlivé otázky, zaplatíte však hardvér a elektrinu.

Skôr než sa naň spoľahnete, otestujte ho. Vyberte 20 skutočných úloh zo svojej práce, spustite ich na malej verzii aj v službe, ktorú používate teraz, a odpovede porovnajte. Skúste aj slovenčinu, pretože zverejnené testy sa sústreďujú na programovanie. Pred komerčným použitím si overte licenciu modelu a všetko, čo ide k zákazníkovi, nechajte skontrolovať človekom.

Zdroj: [Wccftech](https://wccftech.com/unsloth-squeezes-alibabas-qwen4-35b-ai-into-just-16-gb-of-ram-delivering-near-fp8-performance-with-its-new-ggufs/)
