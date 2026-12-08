---
title: "Anthropic nahradil Git, keď kódovú základňu zaplavil kód od AI"
description: "Za jeden deň pribudlo 30 401 zmien kódu, preto s pomocou Claude postavili náhradu s názvom Scion."
cover: "/images/library/lib-keyboard-programmer-2/cover.webp"
coverAlt: "Delená ergonomická klávesnica na programovanie"
coverCredit: "Foto: Trougnouf / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Split_keyboard_(IMG_20210503_145935).jpg"
tags: [ai-news, developer-tools]
date: 2026-12-12 10:00
---

Anthropic nahradil Git, systém na správu verzií, ktorý používa takmer každý softvérový tím, vlastným systémom s názvom Scion. Dôvodom je obrovské množstvo kódu, ktorý dnes píše jeho AI model Claude. Business Insider o tom informoval 6. decembra na základe technického príspevku, ktorý Anthropic zverejnil v októbri.

## Priveľa zmien pre Git

V máji 2026 Anthropic denne zlučoval v priemere asi 2 500 zmien kódu. V septembri to už bolo viac ako 30 000 denne, s vrcholom 30 401 dňa 9. septembra, podľa Business Insider. Hlavná história kódu narástla takmer na 100 GB, komprimovaná pracovná kópia na viac ako 25 GB a automatické testovacie systémy firmy si kód sťahovali rádovo 25 miliónov krát denne.

Inžinieri skúšali bežné triky, aby Git záťaž zvládol, napríklad čiastočné a plytké kópie repozitára a stovky zrkadlových serverov. Každý pomohol len na čas a zrkadlá napokon prerástli svoje disky.

## Ako Scion funguje

Scion funguje inak ako Git. Namiesto kopírovania celého repozitára na každý počítač zostávajú klienti online a sťahujú len potrebné súbory, ťažkú prácu robia servery. Požiadavky prechádzajú cez lokálneho démona, regionálnu vyrovnávaciu pamäť a centrálny server a podľa Anthropicu má každá vrstva úspešnosť vyrovnávacej pamäte nad 99 percent. Popri Scione tím vytvoril aj nástroj na kontrolu kódu s názvom Antique.

## Postavené s Claudom

Sedemčlenný tím postavil Scion aj Antique a za päť mesiacov úplne presunul kódovú základňu z Gitu. Väčšinu kódu napísal Claude. Inžinieri určovali návrh a kontrolovali zámer každej zmeny. Anthropic píše, že jeho inžinieri dnes hodnotia Clauda ako lepšieho v písaní kódu, než sú oni sami.

## Výsledky

Podľa Anthropicu je infraštruktúra Scionu z hľadiska využitia procesora a pamäte asi 200-krát menšia ako predchádzajúci systém zrkadiel Gitu. Stiahnutie kódu trvá sekundy namiesto minút a testovacie systémy spotrebujú o 25 percent menej procesorového času.

## Nie pre každého

Anthropic zdôrazňuje, že Scion v žiadnom prípade nie je vhodnou náhradou Gitu na bežné použitie. Je postavený pre jednu obrovskú kódovú základňu, ktorú denne menia tisíce AI agentov. Prípad však ukazuje, že AI programovanie vo veľkom začína lámať nástroje, na ktoré sa vývojári spoliehajú už dve desaťročia.

Písali o tom aj [Anthropic Engineering](https://www.anthropic.com/engineering/redesigning-source-control) a [Digital Today](https://www.digitaltoday.co.kr/en/view/135614/anthropic-replaces-git-development-system-after-5-months-as-ai-coding-surges).

Zdroj: [Business Insider](https://www.businessinsider.com/anthropic-claude-ai-coding-git-scion-2026-12), 6. decembra 2026
