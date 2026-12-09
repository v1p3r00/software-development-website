---
title: "GTX 970 za 30 dolárov rozšírená na 8 GB pomocou žehličky a skrytého profilu vo VBIOS"
description: "Na starej GeForce GTX 970 boli vymenené všetky pamäťové čipy. Ukázalo sa, že Nvidia nechala vo firmvéri karty nevyužitý 8 GB profil."
cover: "/images/library/lib-hw-gpu-card/cover.webp"
coverAlt: "Grafická karta pre stolový počítač"
coverCredit: "Foto: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Sapphire-Radeon-HD-5570-Video-Card.jpg"
tags: [it-správy, maker, gpu, hardvérové úpravy]
date: 2026-12-09 07:13
---

Podľa príspevku na Reddite bola 12 rokov stará grafická karta Nvidia GeForce GTX 970 rozšírená zo 4 na 8 GB videopamäte. Stačila na to použitá karta za 30 dolárov, asi 5 dolárov za každý pamäťový čip a obyčajná žehlička na predhrievanie dosky. Firmvér karty nebolo treba prepisovať, pretože Nvidia vo VBIOS karty GTX 970 už nechala nevyužitý 8 GB pamäťový profil. O projekte informoval Notebookcheck 7. decembra a Tom's Hardware 8. decembra.

## Ako to prebiehalo

Základom bola karta Asus Strix GTX 970. Všetky pôvodné pamäťové čipy GDDR5 boli odspájkované a nahradené 1 GB modulmi Samsung, ktoré stáli v miestnom obchode asi 5 dolárov za kus.

Výbava na spájkovanie bola jednoduchá. Žehlička pod doskou ju držala na približne 120 °C ako predhrev. Pôvodné čipy sa odstránili teplovzdušnou stanicou Lukey 702 nastavenou na 400 °C a nové čipy sa pripájali olovnatou spájkou pri 360 °C.

Kľúčom je jediný konfiguračný (strap) rezistor. Grafické karty ním firmvéru oznamujú, aká konfigurácia pamäte je osadená. VBIOS karty GTX 970 už obsahuje 8 GB profil na pozícii 7 a na jeho výber treba rezistor 45 kΩ. Namiesto neho boli zapojené dva 22 kΩ rezistory za sebou. Podľa Notebookchecku nebolo treba prepisovať VBIOS, „because Nvidia already did everything required“, teda Nvidia už všetko potrebné urobila.

## Funguje to?

Karta teraz hlási všetkých 8 GB, prechádza pamäťovými testami Nvidia MODS/MATS a hry na nej bežia. Merania výkonu zatiaľ nie sú, no výsledky budú podľa príspevku zverejnené, ak bude záujem. Ďalší projekt je už pripravený: GTX 980 Ti rozšírená na 12 GB, čipy sú už objednané.

Jedna zvláštnosť GTX 970 zostala. Karta bola známa tým, že svoje 4 GB delila na 3,5 GB rýchlej a 0,5 GB pomalšej pamäte. V roku 2015 to vyvolalo rozruch a skončilo hromadnou žalobou, po ktorej Nvidia vyplatila americkým kupcom 30 dolárov za kartu. Pri 8 GB je rozdelenie 7 GB rýchlej a 1 GB pomalej pamäte.

## Nie je to prvýkrát

Príspevok pripisuje zásluhy brazílskemu tímu, ktorý urobil podobnú úpravu, a podľa Notebookchecku uvádza, že zdvojnásobenie VRAM „is not new at all“, teda vôbec nie je novinkou. V marci 2025 brazílski modderi rozšírili GTX 970 na 8 GB a v niektorých hrách namerali výkon blízky GTX 1060. Nové sú teraz nízke náklady, jednoduché nástroje a potvrdenie, že 8 GB profil bol v továrenskom VBIOS celý čas.

## Čo to znamená pre vás

Je to projekt pre tých, ktorí už spájkovali súčiastky s jemnými vývodmi. Notebookcheck varuje, že „one mistake while soldering the chips can kill the card for good“, teda jediná chyba pri spájkovaní môže kartu natrvalo zničiť. Pre väčšinu majiteľov starých kariet je praktický prínos malý. Nadšencom však ukazuje, že vo firmvéri starého hardvéru býva viac možností, než naznačujú oficiálne parametre, a že rozšírenie pamäte starších GPU je dostupné aj so skromným vybavením.

Zdroj: [Notebookcheck](https://notebookcheck.net/Nvidia-left-an-8-GB-memory-profile-in-the-GTX-970-s-VBIOS-and-a-modder-just-used-it.1470772.0.html), [Tom's Hardware](https://www.tomshardware.com/video-games/retro-gaming/redditor-doubles-a-usd30-geforce-gtx-970-to-8gb-of-vram-with-a-philips-clothes-iron-soldering-a-single-resistor-unlocks-nvidias-built-in-vbios-profile), [Wccftech](https://wccftech.com/modder-upgrades-nvidia-gtx-970-to-8gb-vram-using-clothes-iron/)
