---
title: "Uber skúša 2 000-krát mesačne na živej prevádzke, či jeho služby prežijú výpadok regiónu"
description: "Platforma Muttloader napodobní záťaž pri výpadku regiónu na skutočných požiadavkách. Koncom roka 2025 našla 39 kritických služieb bez dostatočnej kapacity."
cover: "/images/library/lib-ai-datacenter/cover.webp"
coverAlt: "Ulička medzi serverovými rackmi v dátovom centre"
coverCredit: "Foto: BalticServers.com / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:BalticServers_data_center.jpg"
tags: [it-správy, cloud, devops]
date: 2026-12-30 07:32
image: /articles/uber-failover-testing/share-sk.jpg
---

Uber opísal, ako priebežne overuje, či by jeho služby prežili výpadok celého regiónu dátových centier. Testy používajú skutočnú prevádzku zákazníkov a bežia bez stáleho dohľadu človeka. Technický článok firmy zhrnul 28. decembra 2026 portál InfoQ.

Presmerovanie prevádzky do iného regiónu pri poruche sa volá failover. Funguje len vtedy, ak zvyšný región unesie záťaž navyše.

## Výpadok, z ktorého projekt vznikol

V októbri 2020 zlyhal v jednom regióne databázový klaster, ktorý sledoval doručovanie objednávok Uber Eats. Inžinieri presmerovali prevádzku do iného regiónu, tamojšia infraštruktúra však nápor nezvládla. Záchrana spôsobila druhý výpadok a približne polovica objednávok nemala celé hodiny prideleného kuriéra.

Uber už vtedy organizoval celofiremné havarijné cvičenia. Boli drahé na prípravu a rizikové, v špičke sa nedali vždy uskutočniť a zablokovať ich mohla jediná poddimenzovaná služba. Nestačili ani testovacie prostredia, lebo nedokázali napodobniť skutočnú prevádzku tisícok meniacich sa služieb.

## Ako funguje Muttloader

Interná platforma sa volá Muttloader. Nevypína celý región. Živé požiadavky jednej služby posiela na menší počet jej zdravých inštancií, takže každá dostane takú záťaž, akú by mala pri skutočnom výpadku.

- **Kontrola pred spustením.** Systém preverí kapacitu, stabilitu prevádzky a to, či sa služba škáluje predvídateľne.
- **Postupné zvyšovanie.** Regulátor zvyšuje záťaž k cieľu, zvyčajne k určitému vyťaženiu procesora, a potom ju nastavený čas udržiava.
- **Stále sledovanie.** Systém sleduje stovky signálov vrátane pamäte, času odozvy a čakajúcich požiadaviek.
- **Automatické zastavenie.** Ak sa služba nečakane zhorší, test sa skončí.

Poistky má aj samotný Muttloader. Nové verzie sa nasadzujú po etapách a systém odhalí presmerovania, ktoré sa neskončili načas.

## Výsledky podľa Uberu

Firma uvádza desaťtisíce testov za päť rokov. Dnes ich je asi 2 000 mesačne na takmer 500 službách.

Koncom roka 2025 testy odhalili 39 kritických služieb, ktoré by v rušnom sviatočnom období nezvládli očakávanú záťaž pri výpadku. Tímy ich opravili vopred. Pri veľkom výpadku v roku 2026 podľa Uberu žiadna služba pokrytá Muttloaderom nemala problém s preťažením kapacity.

Merania ukazujú aj to, kde je rezerva príliš veľká. Uber uvádza, že od roku 2025 uvoľnil viac ako 125 000 procesorových jadier. Tejto a súvisiacim optimalizáciám pripisuje úspory v desiatkach miliónov dolárov.

## Obmedzenia

Metóda sa hodí na bezstavové služby, kde na ktorúkoľvek požiadavku môže odpovedať ktorákoľvek inštancia. Pri systémoch, ktoré ukladajú dáta, sa prevádzka takto presúvať vždy nedá. Testovanie sťažujú aj falošné poplachy, rozdielny hardvér a závislosti medzi službami.

## Čo to znamená pre vašu firmu

Poučenie platí aj pre firmy oveľa menšie než Uber. Záloha, ktorá nikdy neniesla skutočnú záťaž, je iba predpoklad.

- Spíšte, čo musí fungovať aj pri výpadku hlavného servera alebo cloudového regiónu.
- Vyskúšajte prepnutie v pokojnom a vopred oznámenom čase a určte, kedy sa má test zastaviť.
- Overte, či záloha unesie aj špičku, nielen priemernú záťaž.
- Test zopakujte po väčších zmenách a pred svojou najrušnejšou sezónou.

Zdroj: [InfoQ](https://www.infoq.com/news/2026/12/uber-failover-testing/)
