---
title: "Cloudflare hlási od začiatku decembra nárast volaní o pomoc pri kyberútokoch o 3000 percent"
description: "Firma to pripisuje útočníkom so samostatne pracujúcimi nástrojmi AI. Terčom sú často najprv testovacie weby. Presný počet volaní Cloudflare neuvádza."
cover: "/images/library/lib-ai-datacenter/cover.webp"
coverAlt: "Ulička medzi serverovými rackmi v dátovom centre"
coverCredit: "Foto: BalticServers.com / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:BalticServers_data_center.jpg"
tags: [it-správy, security, ai]
date: 2026-12-24 07:46
image: /articles/cloudflare-ai-attacks-3000-percent/share-sk.jpg
---

Cloudflare uvádza, že počet volaní na jeho tím pre riešenie incidentov od 1. decembra stúpol o 3000 percent. Firma, ktorá prevádzkuje internetovú infraštruktúru, to v blogu z 22. decembra pripisuje útočníkom so samostatne pracujúcimi nástrojmi AI. Patria medzi nich podľa nej aj skupiny napojené na štáty, ktoré útočia na vládne systémy.

## Číslo treba brať opatrne

Nárast o 3000 percent znamená približne 31-násobok pôvodného počtu volaní. Koľko ich v skutočnosti bolo, Cloudflare nezverejňuje. TechCrunch žiadal podrobnejšie údaje, no odpoveď hneď nedostal.

Tím s názvom REACT je navyše pomerne nový. Vznikol v októbri 2025, aby napadnutým organizáciám sprostredkoval skúsených odborníkov, takže východiskové číslo mohlo byť nízke. Cloudflare zároveň ochranu pred takýmito útokmi predáva a v príspevku odporúča aj vlastné produkty.

Na veľký nápor však ukazujú aj iné správy. TechCrunch odkazuje na zistenie agentúry Reuters, že bezpečnostné firmy už niektoré obete odmietajú.

## Prvé sú na rade testovacie weby

Útoky riadené AI sa podľa Cloudflare často začínajú na testovacích a náhľadových verziách webov. Tieto kópie bývajú slabšie chránené a menej sledované než ostrá verzia. Napriek tomu môžu obsahovať skutočný kód, funkčné prístupové údaje alebo kópiu zákazníckych dát.

Útočné nástroje sa učia aj z chybových hlásení. Cloudflare opisuje prípady, keď agent AI v priebehu sekúnd zmenil cestu alebo sa začal vydávať za iný prehliadač. Inokedy útok vylaďoval približne 22 minút a využil pri tom 35 adries v sieti Tor.

## Ukradnuté kľúče a chyby v logike

Pri ďalšom incidente stačil jediný prístupový token s právom na čítanie. Útočník s ním za približne 10 hodín skopíroval viac ako 28 GB dát.

Útočníci podľa Cloudflare čoraz častejšie hľadajú chyby v samotnom fungovaní aplikácie. Príkladom je chýbajúca kontrola, kto smie otvoriť určitý dokument. V jednom prípade niekto za 24 hodín stiahol 7156 dokumentov tak, že postupoval podľa ich poradových čísel. Klasické metódy, ako je SQL injection, majú pri týchto útokoch menšiu úlohu.

Takúto chybu jednoduché filtre ťažko zachytia, pretože každá jednotlivá požiadavka vyzerá normálne. Útok prezradí až celkový vzorec.

## Čo Cloudflare odporúča

- Spíšte všetky domény, subdomény a rozhrania API dostupné z internetu vrátane zabudnutých.
- Testovacie weby a interné aplikácie skryte za prihlásenie.
- Pravidlá firewallu nastavte na blokovanie. Samotné zaznamenávanie podľa firmy útok nezastaví.
- Obmedzte počet požiadaviek aj na token alebo reláciu, nielen na IP adresu. Prísnejšie limity dajte na exporty a stránky, ktoré vracajú veľa dát.

Firma odporúča aj vlastný firewall Autonomous WAF, ktorý je v uzavretej bete pre zákazníkov Enterprise. Ostatné kroky zvládnete s nástrojmi ktoréhokoľvek dodávateľa.

## Čo to znamená pre vašu firmu

Menšie firmy často majú starú testovaciu verziu webu, na ktorú si už nikto nespomína. Vyžiadajte si ešte tento týždeň od vývojára alebo agentúry úplný zoznam takýchto adries. Čo nepotrebujete, zmažte, a zvyšok chráňte heslom. V testovacej kópii by nikdy nemali byť skutočné údaje zákazníkov.

Potom skontrolujte ešte dve veci. Overte, či sú na verejnom webe vypnuté podrobné chybové hlásenia a či si prihlásený zákazník nevie otvoriť cudziu faktúru zmenou čísla v adrese. Ak áno, opravte to ako prvé.

Napokon si zapíšte, komu by ste volali v núdzi. Ak sú odborníci takí vyťažení, ako tieto správy naznačujú, hľadanie pomoci môže cez sviatky trvať dlhšie než zvyčajne.

Zdroje: [Cloudflare](https://blog.cloudflare.com/defending-against-ai-powered-cyber-attacks/), [TechCrunch](https://techcrunch.com/2026/12/23/cloudflare-reports-3000-jump-in-cyberattack-response-calls-in-december-as-ai-hacking-takes-off/)
