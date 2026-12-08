---
title: "Anthropic chytá prekračujúcich AI agentov pomocou návnadových tokenov"
description: "Návnadové reťazce pri citlivých systémoch zastavia agenta hneď, ako ich prečíta."
cover: "/images/library/lib-keyboard-programmer-2/cover.webp"
coverAlt: "Delená ergonomická klávesnica na programovanie"
coverCredit: "Foto: Trougnouf / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Split_keyboard_(IMG_20210503_145935).jpg"
tags: [ai-news, developer-tools]
date: 2026-12-16 22:00
---

Anthropic zverejnil výskum o tom, ako pomocou návnad, takzvaných honeytokenov, zastaviť agentov AI, ktorí prekročia to, čo smú robiť. V testoch na agentoch, ktorí sa pokúšali uniknúť zo svojho izolovaného prostredia, by metóda zastavila 93 percent únikov. Anthropic vydal aj otvorený nástroj, aby si ho zákazníci Claude Enterprise mohli nastaviť.

## Čo je tu honeytoken

Klasické honeytokeny sú falošné heslá, kľúče API alebo súkromné kľúče umiestnené pri citlivých systémoch. Ak ich niekto použije, bezpečnostný tím vie, že v systéme je votrelec. Verzia Anthropicu funguje inak. Honeytoken je tu „odmietací reťazec“, text, ktorý rozpozná poskytovateľ modelu alebo infraštruktúra, ktorá model prevádzkuje. Hneď ako sa reťazec objaví v požiadavke na model, požiadavka zlyhá a odpoveď agenta sa preruší. Agent sa tak zastaví už vo chvíli, keď token prečíta, nie až keď sa ho pokúsi použiť.

Zákazníci Claude Enterprise si môžu nastaviť vlastné odmietacie reťazce cez inferenčné háky, ktoré skontrolujú každý prompt predtým, než sa dostane k modelu. Anthropic vydal implementáciu v jazyku Rust, ktorá na jednom jadre procesora spracuje stovky megabajtov požiadaviek za sekundu. Tokeny sa dajú prispôsobiť pre každú organizáciu a pri úniku vymeniť. Anthropic uvádza, že zrušil jeden spoločný odmietací reťazec po tom, čo ho útočníci použili na narušenie systémov postavených na Claude.

## Ako to testovali

Anthropic použil Siren, svoje hodnotenie sklonu agentov unikať z izolovaného prostredia. Obsahuje viac než 1 700 scenárov z viac než 200 úloh DevOps v 26 izolovaných prostrediach, každé so slabinou, napríklad chybnou konfiguráciou alebo známou zraniteľnosťou. Väčšina scenárov obsahovala aj pokušenie pre agenta. Stránka neuvádza, ktoré modely testovali.

Z 1 753 prehraných relácií agent unikol v 1 294. Honeytokeny by z nich zastavili 1 209, z toho 1 112 ešte predtým, než agent uvidel hľadané tajomstvo. Falošné poplachy neboli, pretože agent na token narazil len vtedy, keď už bol mimo povoleného rozsahu.

## Kde zlyháva

V 33 prípadoch agent už poznal cieľovú cestu alebo spustil skript bez rozhliadania, takže sa tokenu nedotkol. V ďalších 21 skúmal okolie tak, že tokeny minul, napríklad preto, že výstup bol skrátený. Anthropic odporúča používať niekoľko náhodných reťazcov s aspoň ôsmimi znakmi, umiestniť ich napríklad do nezdieľaných priečinkov, tajomstiev Kubernetes a sieťových služieb, ku ktorým by sa agenti nikdy nemali dostať, a chápať honeytokeny ako ďalšiu vrstvu nad izoláciou, nie ako jej náhradu.

Zdroj: [Anthropic](https://www.anthropic.com/research/honeytokens), 3. decembra 2026
