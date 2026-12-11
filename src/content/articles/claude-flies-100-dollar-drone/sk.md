---
title: "Vývojár pripojil Claude k dronu za 100 dolárov"
description: "Oleksandr Gorpynich požiadal Claude, aby s dronom našiel obraz na stene."
cover: "/images/library/lib-code-screen/cover.webp"
coverAlt: "Programový kód na monitore počítača"
coverCredit: "Foto: Markus Spiske markusspiske / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg"
tags: [ai-news, developer-tools]
date: 2026-12-11 10:00
image: /articles/claude-flies-100-dollar-drone/share-sk.jpg
---

Vývojár pripojil AI model Claude od Anthropicu k lacnému spotrebiteľskému dronu a požiadal ho, aby preletel miestnosťou a našiel obrázok na stene. Oleksandr Gorpynich opísal experiment 5. decembra v blogovom príspevku a nazval ho základným dôkazom konceptu.

## Zostava

Gorpynich použil Ryze Tello, dron za približne 100 dolárov. Má kameru smerujúcu dopredu a senzor výšky zospodu, no žiadne senzory na zisťovanie prekážok.

Claude neposielal príkazy dronu priamo. Namiesto toho volal nástroje cez riadiacu vrstvu, ktorá každý navrhnutý pohyb kontrolovala:

- Model hĺbky Depth Anything V2 premieňal každý záber z kamery na vzdialenosti v metroch.
- Ochrana pred kolíziou odmietla každý pohyb, ktorý by skončil bližšie ako 0,35 metra od viditeľného objektu.
- Porovnávač záberov kontroloval, či je úloha splnená.
- Riadiaca vrstva zaznamenávala každý krok.

Dron prijímal príkazy cez Wi-Fi a posielal video v rozlíšení 960 × 720 pixelov pri 30 snímkach za sekundu.

## Úloha

Claude mal vzlietnuť, rozhliadnuť sa po miestnosti a pohybovať sa, kým referenčný obrázok nebol v strede záberu, potom zostať vo vzduchu a ohlásiť, že ho našiel. Gorpynich napísal, že zadanie bolo zámerne krátke, pretože chcel vidieť, čo Claude dokáže prevažne sám. Claude nevidel prehľad miestnosti.

## Pomalé, ale funkčné

Každý krok trval asi deväť sekúnd. Približne pol sekundy zabralo nasnímanie obrázka, desatinu sekundy model hĺbky a asi 5,6 sekundy odpoveď Clauda. Dron potreboval ďalšie dve až tri sekundy na pohyb. Podľa Gorpynicha väčšinu času tvorí premýšľanie modelu. Na skrátenie oneskorenia navrhol špecializovaný model, rýchlejšieho poskytovateľa alebo lokálne spustený model.

Na blogu zverejnil dve videá z letov. Dospel k záveru, že experiment ukazuje, že dnešné špičkové modely by niečo také pravdepodobne zvládli.

https://www.youtube.com/watch?v=37oPKedHoZQ

## Prečo na tom záleží

Projekt je malý, no ukazuje, ako môžu všeobecné AI modely ovládať fyzické zariadenia, ak je medzi modelom a hardvérom bezpečnostná vrstva. Kľúčová je ochrana pred kolíziou: model navrhuje a jednoduchý, predvídateľný kód rozhoduje, čo je povolené.

Pôvodný opis od Gorpynicha: [blogový príspevok](https://oleksgorpynich.com/blog/claude-drone).

Zdroj: [AI.info](https://ai.info/news/claude-100-dollar-drone-picture-finding-test), 7. decembra 2026
