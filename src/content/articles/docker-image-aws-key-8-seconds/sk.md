---
title: "Boty zneužili uniknutý kľúč AWS z Docker obrazu za menej než 8 sekúnd"
description: "Výskumníci zo Stony Brook umiestnili na verejné registre 300 návnad."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Sieťové káble zapojené do prepínača"
coverCredit: "Foto: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-správy, bezpečnosť, DevOps]
date: 2026-11-25 13:45
---

Boty začali používať kľúč AWS, ktorý unikol vo verejnom obraze Docker, len 7,86 sekundy po jeho zverejnení, uvádza štúdia výskumníkov zo Stony Brook University. Štúdiu zhrnul web Help Net Security 25. novembra 2026 v článku s podpisom Sinisa Markovic.

## Experiment

Billy Tsouvalas a Nick Nikiforakis počas štyroch mesiacov zverejnili 300 kópií oficiálneho obrazu nginx v ôsmich registroch kontajnerov vrátane Docker Hub, Amazon ECR a Red Hat Quay. Každá kópia obsahovala návnadové kľúče pre AWS, OpenAI a Anthropic. Obrazy nikde neboli propagované. V druhom kole bolo 200 obrazov s rôznymi názvami, niektoré nenápadné, iné naznačujúce citlivú infraštruktúru.

## Ako rýchlo boli kľúče použité

Kľúče AWS dostali viac ako 140 000 volaní API z viac ako 5 000 IP adries. V prvom kole na Docker Hub bola viac ako polovica kľúčov AWS použitá do minúty, 93 percent do piatich minút a všetky do 15 minút. Medián času do prvého volania bol 51 sekúnd. Podľa výskumníkov sú zverejnenie a kompromitácia prakticky tá istá udalosť.

Skryté spätné volania ukázali, že obrazy takmer nikto nespustil. Výskumníci sa domnievajú, že boty sa pýtajú katalógového rozhrania Docker Hub na nové obrazy, stiahnu len vrstvy, ktoré pravdepodobne obsahujú prihlasovacie údaje, a hľadajú v nich reťazce podobné kľúčom, všetko v priebehu sekúnd. Počítadlo stiahnutí na Docker Hub mešká päť až šesť minút, takže majiteľ, ktorý by ho sledoval, by zareagoval neskoro.

## Overiť, počkať, zneužiť

Takmer každý bot najprv overil kľúč AWS volaním typu "kto som" a asi polovica sa tým zastavila. Kľúče OpenAI a Claude mali iný priebeh: niekoľko testovacích volaní a potom týždne ticha. Asi mesiac po poslednom nahraní dostal jeden kľúč OpenAI za menej ako 24 hodín 143 požiadaviek, spotreboval viac ako 18 miliónov vstupných tokenov a vyprázdnil účet. Výskumníci predpokladajú, že overené kľúče sa ďalej predávajú a čakajú, kým ich kupec nepoužije. Kľúče s obmedzenými oprávneniami zostali nedotknuté, žiadny nedostal volanie, ktoré by spotrebovalo tokeny.

## Čo by sa malo zmeniť

Výskumníci navrhujú, aby registre pri nahrávaní hľadali v obrazoch známe formáty kľúčov a upozornili autora. Podľa nich to problém nevyrieši, ale uzavrie najčastejší prípad náhodného úniku. Spochybňujú aj to, či je potrebný verejný zoznam najnovších obrazov bez overenia. Docker hlásenie potvrdil a preveroval ho. Pre vývojárov je ponaučenie jednoduché: nikdy nedávať tajomstvá do obrazov a používať kľúče s čo najužšími oprávneniami.

Písali o tom aj [výskumná štúdia (ACM)](https://dl.acm.org/doi/epdf/10.1145/3830454.3846791).

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/11/25/docker-aws-key-exposure-bots/), 25. novembra 2026
