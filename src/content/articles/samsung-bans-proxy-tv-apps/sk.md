---
title: "Samsung zakázal TV aplikácie, ktoré zdieľajú pripojenie používateľov s cudzími"
description: "Krok nasleduje po výskume rezidenčných proxy sietí."
cover: "/images/library/lib-security-cctv/cover.webp"
coverAlt: "Bezpečnostná kamera na stĺpe"
coverCredit: "Foto: Holzklöppel / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Surveillance_camera_in_K%C3%B6nigsdorf.jpg"
tags: [it-správy, bezpečnosť, súkromie, siete]
date: 2026-08-03 15:15
---

Samsung zakazuje aplikácie pre smart televízory, ktoré zdieľajú internetové pripojenie domácnosti s cudzími ľuďmi. Firma 3. augusta 2026 pre TechCrunch uviedla, že nové aplikácie s takouto funkciou sa už na jej platforme Smart TV nedajú zaregistrovať a že pracuje na vyhľadaní a odstránení existujúcich. Krok nasledoval po výskume nórskej bezpečnostnej firmy Mnemonic, ktorý vyšiel v ten istý deň.

## Čo povedal Samsung

Samsung v e-maile pre TechCrunch napísal, že už obmedzil registráciu nových aplikácií s takouto proxy funkciou. Podľa firmy zároveň zavádza prísne pravidlá pre vývojárov na celej platforme, ktoré výslovne zakazujú SDK pre rezidenčné proxy. Samsung neuviedol, dokedy všetky takéto aplikácie zmiznú, a nepomenoval konkrétne aplikácie ani vývojárske súpravy.

## Ako sa z televízora stane proxy

Rezidenčné proxy siete predávajú prístup k bežným domácim internetovým pripojeniam. Zákazníci cez ne posielajú svoju prevádzku, takže vyzerá, akoby pochádzala z obyčajnej domácnosti. Tvorcovia aplikácií dostávajú peniaze za to, že do nich vložia proxy kód, takzvané SDK.

V rámci výskumu firmy Mnemonic bol rootnutý televízor Samsung, aby sa dala skúmať jeho sieťová prevádzka. Za výskumom stojí Harrison Sand z tímu ofenzívnej bezpečnosti. Podľa výskumu môže kód z televízora urobiť neustále aktívny výstupný uzol, aj keď je aplikácia zatvorená. Spí, kým používateľ neodsúhlasí obrazovku so súhlasom, a potom beží až do odstránenia aplikácie. Jedným príkladom bola hra Pac-Man, ktorú Samsung odporúčal v kategórii „Editor's Choice“. Obsahovala proxy kód firmy Bright Data, izraelskej spoločnosti, ktorá prevádzkuje proxy siete a predáva zozbierané dátové súbory. Veľká časť sledovanej prevádzky podľa Sanda naznačovala hromadné sťahovanie profilov z LinkedInu a dát na trénovanie umelej inteligencie.

## Prečo je to riziko

Proxy prevádzka vyzerá ako bežná domáca prevádzka a zvyčajne je šifrovaná, takže sa ťažko odhaľuje. Mnohé takéto aplikácie sú len prázdne obaly, ktoré obsah načítavajú zo servera, a preto to, čo Samsung skontroloval, nemusí byť to, čo neskôr beží. Podľa Sanda by jednoduchá zmena kódu na webovom serveri mohla stovky miliónov televízorov zapojiť do potenciálne škodlivého botnetu.

Rezidenčné proxy samy osebe nie sú nelegálne a môžu pomôcť obísť cenzúru. Bezpečnostné firmy ich však spájajú s hackerskými útokmi a únikmi dát.

## Bright Data a LG

Podľa Yanaya Selu (vedenie marketingu Bright Data) firma dodržiava najvyššie štandardy v oblasti súladu s predpismi, bezpečnosti a etiky a overuje totožnosť zákazníkov. Koľko zákazníkov firma pozastavila, neuviedla, išlo vraj len o malý zlomok.

Samsung je druhým veľkým výrobcom televízorov, ktorý zasiahol. LG v júli 2026 oznámilo zákaz takýchto aplikácií po tom, čo uviedlo, že asi 42 percent aplikácií v jeho obchode zapájalo televízory do proxy sietí. Rovnaký kód sa objavuje aj v mobilných aplikáciách, digitálnych fotorámikoch a streamovacích boxoch s Androidom.

Písali o tom aj [TechSpot](https://www.techspot.com/news/113342-samsung-removing-smart-tv-apps-secretly-turn-users.html).

Zdroj: [TechCrunch](https://techcrunch.com/2026/08/03/samsung-bans-smart-tv-apps-that-share-users-internet-connections-with-strangers/), 3. augusta 2026
