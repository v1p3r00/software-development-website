---
title: "Anthropic: Claude Code našiel logické chyby lepšie než fuzzing"
description: "Claude bez nápovedy našiel 11 z 21 opravených logických chýb. Fuzzing nenašiel žiadnu."
cover: "/images/library/lib-keyboard-programmer/cover.webp"
coverAlt: "Klasická mechanická klávesnica IBM Model M"
coverCredit: "Foto: Wilfredo Rodríguez (Wilfredor) / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:IBM_Model_M_Spanish_layout_Keyboard.jpg"
tags: [ai-news, developer-tools]
date: 2026-12-18 04:00
---

Výskumníci Anthropicu vyskúšali štyri spôsoby, ako pomocou modelov AI hľadať logické chyby v softvéri, a najlepšie fungoval ten najjednoduchší. Podľa štúdie zverejnenej 2. decembra našlo agentné preskúmanie kódu modelom Claude oveľa viac chýb než kombinácie s fuzzingom alebo symbolickým vykonávaním.

## Test

Logické chyby sú chyby, keď program nespadne, ale dá nesprávny výsledok. Klasický fuzzing, ktorý do programu posiela náhodné vstupy, dobre nachádza pády, no tieto chyby často prehliadne. Tím zostavil test z 21 skutočných logických chýb, všetky už opravené, zo SQLite (9), zstd (3), brotli (1) a z knižnice image-png pre Rust (8), zverejnených v rokoch 2016 až 2026. Model videl len kód pred opravou a pre každú chybu mal vytvoriť vstup, ktorý ju vyvolá. Každá metóda bežala na každej chybe trikrát.

Každú metódu testovali v dvoch režimoch. V informovanom režime sa model dozvedel, aké pravidlo chyba porušuje. V slepom režime nedostal žiadnu nápovedu.

## Výsledky

S modelom Claude Mythos 5 našlo hodnotenie výstupov fuzzingu pomocou AI v informovanom režime 1 chybu a v slepom žiadnu, hoci fuzzing bežal 8 hodín. Symbolické vykonávanie riadené modelom našlo 13 chýb v informovanom režime a žiadnu v slepom. Agentné preskúmanie kódu našlo 20 a 11 chýb. Keď mal model písať neformálne dôkazy správnosti, v informovanom režime našiel všetkých 21 a v slepom 8.

Podľa zhrnutia autorov priniesli najlepšie výsledky jednoduchšie techniky, napríklad agentné preskúmanie kódu jazykovými modelmi. Novšie modely si viedli lepšie. V slepom preskúmaní našiel Sonnet 4.5 jednu z 21 chýb a Mythos 5.2 pätnásť. Keďže staršie chyby môžu byť v trénovacích dátach, tím osobitne skúmal, čo si modely pamätajú. Na 9 chybách, ktoré si nepamätal žiadny model, našiel Mythos 5.2 aj tak päť.

## Nové chyby

Behy odhalili aj 316 ďalších chýb. Z nich 189 už bolo opravených alebo známych a 127 sa práve nahlasuje. Tím opisuje nové zraniteľnosti vo firmvéri hardvérového koreňa dôvery Caliptra (CVE-2026-11835), v pomocnom programe macOS, cez ktorý mohol ktorýkoľvek lokálny používateľ získať root shell (CVE-2026-43783), viac než 100 chýb správnosti v overovači eBPF v Linuxe a niekoľko desiatok chýb typovej bezpečnosti v kompilátore Rustu.

## Obmedzenia

Autori uvádzajú, že slepé výsledky sú oveľa slabšie než informované, takže najťažšie je stále zistiť, ktoré pravidlo treba kontrolovať. Štúdia neuvádza údaje o nákladoch ani o výpočtovom čase.

Zdroj: [Anthropic](https://www.anthropic.com/research/finding-logic-bugs), 2. decembra 2026
