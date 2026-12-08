---
title: "Volania Gemini 2.5 API sú presmerované, Gemini 4 Carbon a Argon zdraželi dvojnásobne"
description: "Staré názvy modelov Gemini 2.5 ukazujú na novšie modely a niektoré zmeny parametrov môžu pokaziť existujúci kód."
cover: "/images/library/lib-code-screen/cover.webp"
coverAlt: "Programový kód na monitore počítača"
coverCredit: "Foto: Markus Spiske markusspiske / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg"
tags: [ai-news, developer-tools]
date: 2026-12-22 00:00
---

Google vyradil z vývojárskeho API dva staršie modely Gemini a zdražil najnovšie modely. Od 1. decembra 2026 sa požiadavky na gemini-2.5-pro presmerúvajú na gemini-3.8-flash a požiadavky na gemini-2.5-flash na gemini-3.5-flash-lite. Presmerované požiadavky sa účtujú podľa ceny modelu, ktorý ich nakoniec spracuje. Google poslal oznámenie o vyradení 2. novembra.

Presmerovanie môže pokaziť existujúci kód. Podľa príručky Googlu na migráciu bol premenovaný parameter, ktorý riadi uvažovanie, niektoré parametre vzorkovania boli zrušené a volania funkcií sa kontrolujú prísnejšie. Už v júli Google označil pri novších modeloch nastavenia vzorkovania temperature, top_p a top_k za zastarané. Vývojári, ktorí stále volajú názvy 2.5, by mali znova spustiť testy a upraviť požiadavky.

V ten istý deň skončili úvodné ceny modelov Gemini 4 Carbon a Gemini 4 Argon. Oba teraz stoja 4 doláre za milión vstupných tokenov namiesto 2 dolárov, 20 dolárov za milión výstupných tokenov vrátane uvažovania namiesto 10 dolárov a 0,20 dolára za milión vstupných tokenov z vyrovnávacej pamäte namiesto 0,10 dolára. Úloha s 10 miliónmi vstupných a miliónom výstupných tokenov tak stojí približne 60 dolárov namiesto 30. Novší Gemini 4 Neon je na token približne o 25 percent lacnejší než Carbon a Argon. Cena Gemini 3.8 Flash sa má zvýšiť 1. januára 2027.

Zdroj: [Google](https://ai.google.dev/gemini-api/docs/deprecations), 1. decembra 2026
