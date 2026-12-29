---
title: "Anthropic po kritike odstránil z Claude Desktop neohlásenú kontrolu zariadenia"
description: "Súčasť dokázala prečítať až 136 údajov o počítači. Anthropic hovorí o teste proti podvodom, kritici ju označujú za spyvér."
cover: "/images/library/lib-security-cctv/cover.webp"
coverAlt: "Bezpečnostná kamera na stĺpe"
coverCredit: "Foto: Holzklöppel / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Surveillance_camera_in_K%C3%B6nigsdorf.jpg"
tags: [it-správy, security, privacy, ai]
date: 2026-12-29 07:48
image: /articles/claude-desktop-device-check/share-sk.jpg
---

Spoločnosť Anthropic odstránila z aplikácie Claude Desktop kontrolu zariadenia, ktorú našli a opísali externí vývojári. Firma ju verejne neohlásila. Podľa názvu súboru sa súčasť označuje ako Umber Finch. Verzie 20.3155.2 a 19.39161.8 z 28. decembra 2026 ju podľa The Next Web a Sulat už neobsahujú.

Existenciu kontroly potvrdzuje príspevok na X z 27. decembra, ktorého autorom je Addy Osmani z Anthropicu. Išlo podľa neho o test na niektorých účtoch Claude Desktop, ktorý mal pomôcť odhaliť farmy účtov a ľudí predávajúcich prístup ku Claude. Sulat našiel aj krátku poznámku priamo v aplikácii, ktorá súbor opisuje ako kód Anthropicu proti podvodom.

## Čo vedela kontrola prečítať

Súbor preskúmali vývojári neoficiálneho projektu doplnkov LiteLoaderCC. V aplikácii bol zašifrovaný a kľúč aj zoznam kontrolovaných vecí posielal server Anthropicu.

Keď ho spustili vo Windowse bez pripojenia, vytvoril správu so 136 poľami. Boli medzi nimi:

- identifikátor počítača s Windowsom a kľúče bezpečnostného čipu
- mená používateľov, časové pásmo a jazykové nastavenia
- stav antivírusu, šifrovanie disku a znaky virtuálneho počítača
- adresy v miestnej sieti, nastavenia proxy a otvorené porty
- údaj o tom, či počítač patrí do firemnej siete

Päť sekúnd počítala aj stlačenia klávesov a udalosti myši. Ktoré klávesy to boli, nezaznamenávala.

Úplný zoznam ukazuje, čo súčasť dokázala zistiť. Neukazuje, čo sa odoslalo. V jedinej zaznamenanej živej relácii si server vyžiadal 26 kontrol. Časť odpovede bola zašifrovaná, takže ju vývojári nevedeli prečítať celú. Sulat nenašiel dôkaz, že by sa niekedy odoslalo všetkých 136 polí.

## Obsah rozhovorov sa v správach nenašiel

Kontrola podľa príspevku z Anthropicu nečítala rozhovory a test je už vypnutý. Externá analýza tomu zodpovedá, vývojári nenašli žiadnu požiadavku na obsah rozhovorov. Dodávajú však, že nie všetky príkazy sa im podarilo rozlúštiť.

Nenašli ani nastavenie, ktorým by sa kontrola dala vypnúť. Sulat s odkazom na tú istú analýzu píše, že ju nezastavilo ani vypnutie analytiky.

## Čo hovoria kritici

Nadim Kobeissi z vedenia Symbolic Software označuje súčasť za spyvér a odporúča Claude odinštalovať. Rovnaké slovo používa Gergely Orosz z The Pragmatic Engineer, podľa ktorého firma prekročila hranicu, a hlási aj odinštalovanie aplikácie. Verejná poznámka na X uvádza, že zber údajov o zariadení bez súhlasu zodpovedá bežnej definícii spyvéru.

LiteLoaderCC je zdržanlivejší a zdôrazňuje, že svojou správou nechce šíriť paniku.

Slovo spyvér je hodnotenie kritikov. Potvrdené je, že kontrola existovala, bežala na niektorých účtoch a nebola verejne ohlásená. Zariadenia preveruje kvôli podvodom mnoho online služieb. Spor sa vedie o to, koľko toho táto kontrola dokázala prečítať a prečo zostala skrytá.

## Čo Anthropic nevysvetlil

- koľko účtov bolo súčasťou testu
- ktoré údaje sa naozaj zbierali a ako dlho sa uchovávajú
- či pre ňu niekto prišiel o účet
- či ju nahradila iná kontrola

Zásady ochrany súkromia spomínajú pri prevencii podvodov typ zariadenia, operačný systém a identifikátory. Antivírus, klávesnicu ani myš v nich podľa The Next Web nenájdete.

Návrat kontroly zostáva otvorený. Viac o jej fungovaní chce firma podľa Osmaniho príspevku zverejniť, ak sa rozhodne zaradiť ju medzi opatrenia proti zneužívaniu. V neskoršej odpovedi Addy Osmani píše, že na zmene nemá podiel a že do budúcnosti žiada prísnejšie merítko.

Tento rok ide o druhý podobný prípad. V júli Anthropic odstránil z Claude Code skrytý kód, ktorý hľadal znaky toho, že používateľ je v Číne.

## Čo urobiť

Súbor sa prvýkrát objavil v linuxovom vydaní z 15. decembra. Verzia 20.3155.1 z 24. decembra ho ešte obsahuje na Windowse, Macu aj Linuxe. Pozrite si verziu aplikácie a prejdite aspoň na 20.3155.2. V rade 19 potrebujete 19.39161.8. Test je podľa Anthropicu už vypnutý, aktualizácia však odstráni aj samotný súbor.

## Čo to znamená pre vašu firmu

Mnohé firmy majú pravidlá o tom, čo smie softvér zbierať z pracovných počítačov. Ak váš tím používa Claude Desktop, skontrolujte nainštalované verzie a prípad si zapíšte do evidencie softvéru. Ak potrebujete vedieť, či boli vaše počítače súčasťou testu, opýtajte sa písomne podpory Anthropicu, lebo tento údaj nie je verejný. Rovnaké otázky sa oplatí položiť každému dodávateľovi, ktorého program beží na firemných počítačoch.

Zdroje: [The Next Web](https://thenextweb.com/news/claude-desktop-hidden-device-check-umber-finch-anthropic), [Sulat](https://news.sulat.com/2026/12/28/claude-desktop-device-check/)
