---
title: "Útočníci maskujú hľadanie prihlasovacích údajov ako prevádzku AI crawlerov"
description: "Podľa GreyNoise sa skeny vydávajú za crawlery OpenAI, Anthropic, Google a Perplexity."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Sieťové káble zapojené do prepínača"
coverCredit: "Foto: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-správy, bezpečnosť, web]
date: 2026-08-31 19:15
---

Útočníci maskujú vyhľadávanie odhalených hesiel a kľúčov ako prevádzku AI crawlerov, ukazuje nový výskum firmy GreyNoise zameranej na spravodajstvo o hrozbách. Skenery používajú mená crawlerov od OpenAI, Anthropic, Google, Perplexity a ďalších a pritom hľadajú konfiguračné súbory s prístupovými údajmi. Server Help Net Security o zisteniach informoval 31. augusta 2026.

## Čo GreyNoise zistil

Od 28. júla do 23. augusta 2026 zaznamenal GreyNoise šesť mien crawlerov od štyroch AI firiem prichádzajúcich z jedného odtlačku HTTP klienta. Za predchádzajúcich 90 dní ten istý odtlačok použil viac ako 1 500 rôznych reťazcov user agent. Šesť mien AI crawlerov prišlo z 824 IP adries a žiadna z nich nepatrila do zverejnených rozsahov Anthropic, OpenAI, Google, Perplexity ani Amazonu.

Prevádzka prichádzala z 795 samostatných sietí /24, takže blokovanie podľa rozsahu siete nie je praktické. Žiadna požiadavka nežiadala súbor /robots.txt, z ktorého skutočné crawlery zisťujú, ktoré stránky smú navštíviť. Pre porovnanie, skutočný crawler Anthropic použil /robots.txt v 12 percentách svojej prevádzky a nežiadal súbory s prístupovými údajmi. Falošné verzie dvoch mien crawlerov Amazonu sa objavovali ešte častejšie, s reťazcami user agent, ktoré Amazon nedokumentuje.

## Čo skenery hľadajú

Požiadavky cielili na súbory, ktoré často obsahujú tajomstvá: /.env, /.env.production, /.env.bak a /.aws/credentials, ako aj súkromné kľúče a úložiská hesiel. Webový server, ktorý omylom poskytne takýto súbor, môže prezradiť heslá k databázam, kľúče API alebo prístup do cloudu.

## Prečo trik funguje

Mnohé weby dnes s AI crawlermi zaobchádzajú osobitne a podľa mena ich povoľujú alebo blokujú. User agent je však len hlavička, ktorú si volí klient. Podľa výskumníkov nič v samotnej požiadavke nedokazuje, že by z toho niečo bola pravda. Upozornili aj, že takmer každá relácia nesie rovnaké označenie webového crawlera ako skutočná prevádzka crawlerov, čo skenom pomáha splynúť s bežnými záznamami.

GreyNoise nevie povedať, či niektorá požiadavka vrátila súbor alebo či bola poškodená nejaká organizácia, a nemenuje ani to, kto za aktivitou stojí.

## Čo môžu urobiť prevádzkovatelia webov

GreyNoise zverejnil 824 IP adries, cieľové cesty a oficiálne zoznamy IP adries AI firiem, aby si správcovia mohli skontrolovať vlastné záznamy. Hlavným ponaučením je overovať crawlery podľa ich zverejnených rozsahov IP adries, nie podľa mena v hlavičke user agent. Okrem toho by konfiguračné súbory ako .env nikdy nemali byť dostupné z webu a všetky tajomstvá, ktoré niekedy unikli, treba vymeniť.

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/08/31/ai-crawlers-scan-exposed-credentials/), 31. augusta 2026
