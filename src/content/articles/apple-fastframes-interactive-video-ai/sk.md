---
title: "Výskum Apple FastFrames skracuje odozvu AI videa pod 50 milisekúnd"
description: "Výskumníci z Apple a Cornellu predstavili videomodely FastFrames, ktoré reagujú na klávesnicu takmer okamžite. Kód aj váhy modelov sú verejné."
cover: "/images/library/lib-ai-gpu/cover.webp"
coverAlt: "Grafický procesor na grafickej karte"
coverCredit: "Foto: Marco123456789~enwiki / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_G94_GPU_9600_GT.jpg"
tags: [it-správy, umelá inteligencia, apple]
date: 2026-12-10 07:20
---

Výskumný tím Apple zverejnil FastFrames, rodinu modelov na generovanie videa pomocou AI, ktoré reagujú na vstup používateľa dosť rýchlo na interaktívne použitie, napríklad na pohyb vygenerovaným virtuálnym svetom pomocou klávesnice. Autori štúdie „FastFrames: Video Generation at Interactive Latency“ pochádzajú z Apple a Cornellovej univerzity. 9to5Mac o nej informoval v utorok 8. decembra a Apple sprístupnil kód na GitHube a váhy modelov na Hugging Face.

K dispozícii sú dva varianty. FastFrames-S má 1,3 miliardy parametrov a FastFrames-L 14 miliárd. Oba generujú video v rozlíšení 480p. Podľa abstraktu štúdie menší model „runs at 36 ms per frame, or 28 responses per second (RPS), on a single B200 GPU“, teda na jednom GPU B200 zvládne snímku za 36 milisekúnd a 28 odoziev za sekundu. Väčší model dosahuje na uzle s ôsmimi GPU 45 milisekúnd na snímku, čiže 22 odoziev za sekundu.

## Prečo je oneskorenie najťažšie

Interaktívne videomodely vytvárajú každú novú snímku ako reakciu na to, čo používateľ robí. Ak je oneskorenie medzi stlačením klávesu a zmenou na obrazovke príliš dlhé, zážitok sa rozpadá. Výskumníci si stanovili cieľ najviac 50 milisekúnd s odvolaním na výskum, podľa ktorého ľudia začínajú oneskorenie vnímať približne pri 50 až 60 milisekundách.

Aby ukázali efekt, aplikovali svoje optimalizácie na existujúci interaktívny model LingBot. Oneskorenie medzi stlačením klávesu a pohybom kamery kleslo z 827 na 52 milisekúnd. Na jednom GPU Nvidia B200 dosiahol FastFrames-S 36 milisekúnd, FastFrames-L však 158 milisekúnd, takže cieľ nesplnil. Na ôsmich GPU B200 sa FastFrames-L dostal na 45 milisekúnd a FastFrames-S na 14. V porovnaní s inými aktuálnymi videomodelmi podobnej veľkosti tím uvádza porovnateľnú alebo mierne lepšiu kvalitu obrazu a až 10,6-krát nižšiu odozvu na rovnakom hardvéri.

## Ako to dosiahli

Podľa štúdie tvoria časti potrubia okolo hlavného modelu viac ako polovicu celkového oneskorenia. Tím ich preto nahradil. Namiesto bežného dekodéra VAE, ktorý mení vnútornú reprezentáciu modelu na pixely, používa FastFrames ľahký pixelový dekodér. Na B200 beží približne 1 milisekundu, kým Wan VAE potrebuje 147 milisekúnd. Malá sieť na spresnenie KV cache nahrádza ďalší prechod hlavného difúzneho transformera a trvá približne 2 milisekundy pri modeli s 1,3 miliardy parametrov a 6 milisekúnd pri 14-miliardovom modeli.

K tomu pribudli systémové úpravy: trvalé vyrovnávacie pamäte, zlúčené operácie, paralelné spracovanie attention cache, CUDA grafy a pri viacerých GPU paralelizmus kontextu cez NVLink. Na jednom B200 skrátili hlavný krok menšieho modelu zo 41,6 na 16,4 milisekundy a s paralelizmom kontextu na 5,8 milisekundy. Oba modely stavajú na otvorených videomodeloch Wan 2.1.

## Čo hovoria testeri

V slepom teste sa účastníci pohybovali virtuálnym prostredím s pôvodným LingBotom aj s verziou FastFrames. 72 percent považovalo FastFrames za pohotovejší, pôvodnú verziu len 9 percent. 47 percent ho hodnotilo ako lepšie ovládateľný a 49 percent ako vhodnejší na hranie. Vo fotorealizme rýchlejšia verzia nezvíťazila: uprednostnilo ju 19 percent, pôvodnú 27 percent a 54 percent nevidelo rozdiel.

Výskumníci uvádzajú aj otvorené problémy: zvýšiť rozlíšenie bez straty odozvy, udržať konzistentnosť generovaného prostredia počas dlhšieho času a spúšťať interaktívne videomodely priamo v zariadení. 9to5Mac prácu porovnáva s projektom Google Project Genie, ktorý generuje preskúmateľné svety podľa akcií používateľa.

## Čo to znamená pre vašu firmu

FastFrames je výskum, nie produkt, a beží na GPU pre dátové centrá, ktoré sú oveľa drahšie než akékoľvek spotrebiteľské zariadenie. Ukazuje však, kde sú úzke miesta interaktívneho generatívneho videa, a keďže Apple zverejnil kód aj váhy, vývojári si prístup môžu vyskúšať sami. Tímy, ktoré pracujú na prototypoch hier, tréningových simuláciách alebo interaktívnych ukážkach produktov, si podľa neho môžu urobiť obraz o tom, ako blízko je generované video v reálnom čase k praktickému použitiu a akú kapacitu GPU by dnes vyžadovalo.

Zdroj: [9to5Mac](https://9to5mac.com/2026/12/08/apples-experimental-ai-model-lets-users-interact-with-video-as-it-is-generated/), [štúdia na arXiv](https://arxiv.org/pdf/2611.23226), [projektová stránka FastFrames](https://apple-aiml-research.github.io/ml-fastframes/)
