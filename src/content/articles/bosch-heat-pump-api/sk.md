---
title: "Bosch otvára tepelné čerpadlá inteligentnej domácnosti cez oficiálne API"
description: "Bosch ponúka majiteľom tepelných čerpadiel dve oficiálne API. Lokálne údaje len číta, webové vie aj ovládať a dostupné má byť začiatkom roka 2027."
cover: "/images/library/lib-energy-solar/cover.webp"
coverAlt: "Solárne panely na zemi"
coverCredit: "Foto: Grendelkhan / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Ground_mounted_solar_panels.gk.jpg"
tags: [it-správy, smart-home, energy]
date: 2026-12-24 07:04
image: /articles/bosch-heat-pump-api/share-sk.jpg
---

Bosch Home Comfort dáva majiteľom tepelných čerpadiel oficiálny spôsob, ako systém prepojiť s vlastným softvérom. Portál pre vývojárov uvádza dve programové rozhrania pre súkromných používateľov, Open Local API a Open Web API. Lokálne rozhranie údaje iba číta. Webové môže nastavenia aj meniť a podľa prehľadu Boschu má byť dostupné začiatkom roka 2027.

## Dve rozhrania pre majiteľov

**Open Local API.** Číta údaje systému v domácej sieti a funguje aj bez internetu. Bosch ho uvádza pri zdrojoch tepla s bránou K40 RF alebo K21, prípadne s regulátorom EasyControl CT200. Nemá priebežné náklady a dokumentácia je na GitHube.

**Open Web API.** Funguje cez internet ako REST API a umožňuje čítanie aj zápis. Ako príklad použitia Bosch spomína Home Assistant. Je určené pre tepelné čerpadlá Bosch s bránou K40 RF a pre koncových používateľov je bezplatné.

Webovú verziu portál obmedzuje na nekomerčné použitie a 1 000 volaní denne. Pri nepretržitej prevádzke to vychádza približne na jedno volanie každú minútu a pol. Na prehľadový panel alebo časované ovládanie to stačí, na meranie každých pár sekúnd nie.

Podpora k webovému API prebieha v komunitných diskusiách na GitHube, klasickú zákaznícku linku teda nečakajte.

## Ďalšie možnosti

V ponuke pre koncových zákazníkov je aj EEBus. Tento protokol na riadenie energie dokáže obmedziť príkon čerpadla, sledovať jeho spotrebu a lepšie využiť elektrinu z vlastnej fotovoltiky. Obmedzenie výkonu viaže prehľad na nemecké pravidlá v paragrafe 14a energetického zákona.

Podpora štandardu Matter je užšia, než by sa zdalo. V prehľade sú tri čističky vzduchu a klimatizácia Climate 7000i, tepelné čerpadlo žiadne.

## Verzie pre odborníkov

Montážne firmy a prevádzkovatelia platforiem majú samostatné rozhrania:

- **Partner Web API** na vzdialenú správu čerpadiel a kotlov zákazníkov, s priebežnými nákladmi a ročnými poplatkami
- **Partner Local API** na riadenie energie bez verejného internetu, bez priebežných nákladov
- **KNX** na automatizáciu budov, od septembra 2026, s prídavným modulom
- **Modbus RTU** na prepojenie s fotovoltikou a dynamickými tarifami, plánované od apríla 2027, tiež s modulom

## Prečo je to dôležité

Používatelia Home Assistantu si už vytvorili vlastné integrácie pre kúrenie Bosch a Buderus a o viacerých sa diskutuje na komunitnom fóre projektu. Oficiálne rozhranie má dokumentáciu a jasne určený rozsah, takže majiteľ je menej odkázaný na neoficiálne riešenia.

Má to však jasné obmedzenie. Lokálne rozhranie, ktoré funguje bez internetu, nedokáže nič ovládať. Kto chce cez otvorené API meniť nastavenia, potrebuje webovú verziu, a teda aj funkčné pripojenie a servery Boschu.

## Čo to znamená pre vás

Ak máte tepelné čerpadlo Bosch, najprv zistite, akú má bránu. Najviac možností dáva K40 RF. Potom si v zozname kompatibility na portáli overte presný model.

Ak chcete iba sledovať teploty a spotrebu, jednoduchšou voľbou je lokálne API. Ak chcete presunúť kúrenie do lacnejších hodín alebo do času, keď svieti slnko, počkajte na webové API a majte pripravené bezpečné základné nastavenie pre výpadok internetu.

Ak čerpadlo práve kupujete, vypýtajte si písomne typ brány a zoznam podporovaných rozhraní.

Zdroje: [Portál pre vývojárov Bosch Home Comfort](https://developer.bosch-homecomfortgroup.com/), [Rozhrania Bosch Home Comfort](https://www.bosch-homecomfort.com/global/en/interfaces/)
