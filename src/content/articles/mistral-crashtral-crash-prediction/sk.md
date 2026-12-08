---
title: "Model Crashtral od Mistralu predpovie škody pri náraze auta za pár sekúnd"
description: "Fyzikálny základný model je v predbežnej verzii. Otvorené váhy prídu v januári 2027."
cover: "/images/library/lib-ai-datacenter/cover.webp"
coverAlt: "Ulička medzi serverovými rackmi v dátovom centre"
coverCredit: "Foto: BalticServers.com / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:BalticServers_data_center.jpg"
tags: [ai-news, ai-models]
date: 2026-12-18 20:00
---

Mistral AI vydal Mistral Crash Dynamics s prezývkou Crashtral, svoj prvý základný model pre fyziku. Predpovedá, ako sa vozidlo deformuje pri čelnom náraze, s presnosťou na milimetre, a výsledky dáva za niekoľko sekúnd. Francúzska firma ho predstavuje ako súčasť rodiny modelov Forged.

## Sekundy namiesto hodín

Výrobcovia áut zvyčajne testujú správanie pri náraze metódou konečných prvkov (FEA), teda počítačovými simuláciami, ktoré auto rozdelia na milióny malých častí. Jeden beh môže trvať hodiny a najpodrobnejšie až 24 hodín. Crashtral bol predtrénovaný na 40 000 simuláciách nárazov celých vozidiel pre osem typov vozidiel. Je v troch veľkostiach s 29 miliónmi, 358 miliónmi a 1,5 miliardy parametrov a najväčší je najpresnejší.

Model je transformer, ktorý zhustí sieť vozidla s miliónmi bodov do niekoľkých tisíc tokenov, so špeciálnymi tokenmi pre zvary a spoje. Vypočíta, ako sa pohne každý bod, a napätie a plastickú deformáciu v každej deformovateľnej časti, každých 5 milisekúnd. Zvládne siete sériových áut s viac než 20 miliónmi bodov a na doladenie na sieti s 30 miliónmi bodov stačí jediný čip Nvidia H200.

## Výsledky

Na nákladnom aute, ktoré nikdy predtým nevidel, potreboval Crashtral na dosiahnutie cieľovej presnosti 44 simulácií oproti 108 pri najlepšom modeli trénovanom na jednom vozidle. Na sieti päťkrát jemnejšej než jeho trénovacie dáta potreboval aspoň 18-krát menej simulácií než pri trénovaní od nuly. Verzia s 1,5 miliardy parametrov prekonala osem špecializovaných modelov trénovaných vždy na jednom vozidle o 2,7 percenta pri posunoch a o 4,8 percenta pri plastickej deformácii. Pri ukazovateľoch toho, čo zažijú ľudia vo vozidle, boli jeho chyby o 14 až 23 percent nižšie než pri najlepšom porovnávacom modeli.

## Partneri a dostupnosť

Stellantis testuje model na vlastných dátach z nárazov a indická IT firma TCS skúma spoluprácu. „Dôvera v umelú inteligenciu sa buduje dôsledným overovaním inžiniermi,“ povedal Guglielmo Caviasso, viceprezident Stellantisu. Crashtral je v ranej ukážke. Mistral plánuje zverejniť otvorené váhy na Hugging Face v januári 2027 a štúdia je na arXive pod číslom 2612.04257.

Zdroj: [Mistral AI](https://mistral.ai/news/mistral-crash-dynamics), 3. decembra 2026
