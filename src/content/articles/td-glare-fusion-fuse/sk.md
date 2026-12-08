---
title: "td_Glare pridáva do Blackmagic Fusion fyzikálne hviezdicové odlesky"
description: "GPU Fuse počíta difrakčné hviezdy z tvaru clony a vzorkuje 16 vlnových dĺžok od 400 do 700 nm."
cover: "/images/library/lib-creative-video-edit/cover.webp"
coverAlt: "Strižňa videa v rozhlasovej stanici"
coverCredit: "Foto: Joe Mabel / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:KEXP_studio_03_-_video_editing_room.jpg"
tags: [it-správy, kreatívne nástroje, video, VFX]
date: 2026-12-05 00:45
---

td_Glare je nový GPU Fuse pre kompozitný softvér Fusion od Blackmagic Design, ktorý vytvára difrakčné žiary a hviezdicové lúče z tvaru clony virtuálneho objektívu. Za nástrojom stojí tida. Digital Production ho predstavil v rubrike Fridays for Fusion 4. decembra 2026 v článku s podpisom Manuel Kotulla ako Fuse, ktorý z geometrie clony počíta difrakčné hviezdy na GPU priamo vo Fusione.

## Fyzika namiesto kreslených odleskov

Skutočné objektívy vytvárajú okolo jasných svetiel hviezdicové lúče, pretože svetlo sa ohýba na okrajoch lamiel clony. Počet lúčov závisí od počtu lamiel. Podľa príkladu v článku tri lamely dajú šesť lúčov a štyri dajú štyri. td_Glare tento proces simuluje namiesto ručného kreslenia lúčov.

Používateľ nastaví počet lamiel, pričom nula znamená kruhovú clonu, ďalej otočenie lamiel, ich zaoblenie a veľkosť clony. Na clonu možno pridať prach a škrabance pre realistickejší, menej dokonalý vzor. Žiara sa počíta v 16 vlnových dĺžkach viditeľného svetla od 400 do 700 nanometrov a kombinuje sa so štandardnými funkciami zhody farieb, takže hviezdy majú jemné farebné lemovanie ako pri skutočných objektívoch. Ovládač disperzie tento efekt zosilní alebo zoslabí.

## Ovládanie a výstupy

Prah určuje, ktoré svetlá vytvárajú žiaru, a zosilnenie s intenzitou nastavujú jej silu. Predvolené zosilnenie je vysoké a článok pri HDR alebo scene-linear materiáli odporúča oveľa nižšie hodnoty. Potlačenie jadra bráni prepáleniu stredu jasných zdrojov. Voliteľný anamorfný pruh, predvolene vypnutý, pridáva vodorovné modré pruhy typické pre anamorfné objektívy. Táto časť podľa článku uvádza ako zdroj KinoStreak od Keijira Takahashiho. Pre jemnejší opar sú k dispozícii aj nastavenia rozptylu.

Fuse dokáže na výstup poslať hotový obraz, samotnú žiaru, difrakčný vzor, tvar clony, rozptyl alebo pruh, čo pomáha pri skladaní kompozície po vrstvách.

## Rýchlosť

Na Macu s čipom Apple M trval HD snímok v polovičnom rozlíšení 0,14 sekundy a v plnom 0,20 sekundy vrátane načítania a uloženia. Pri UHD to bolo 0,50 a 1,50 sekundy. Výpočet pruhu pridal približne 5 milisekúnd na HD snímok. Článok s nadhľadom poznamenáva, že GPU berie nočnú zmenu a maľuje všetky tie malé lúče.

## Kde ho získať

td_Glare je dostupný cez fórum We Suck Less, hlavnú komunitu nástrojov pre Fusion, kde sa treba prihlásiť. Súbor sa vloží do priečinka Fuses vo Fusione. Digital Production cenu ani licenciu neuviedol. Pre grafikov, ktorí chcú žiaru správajúcu sa ako skutočný objektív, ponúka alternatívu k všeobecným efektom žiarenia.

Zdroj: [Digital Production](https://digitalproduction.com/2026/12/04/fridays-for-fusion-td-glare/), 4. decembra 2026
