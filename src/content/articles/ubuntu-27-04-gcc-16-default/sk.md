---
title: "Ubuntu 27.04 prechádza na GCC 16 ako predvolený kompilátor, verzia 26.10 zostala pri GCC 15"
description: "Balík gcc-defaults vo vývojovom archíve Ubuntu 27.04 už ukazuje na GCC 16, niekoľko mesiacov po vydaní GCC 16.1 v apríli 2026."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Obrazovka notebooku s terminálom, v ktorom beží aktualizácia Linuxu"
coverCredit: "Foto: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-správy, linux, open source, ubuntu]
date: 2026-12-20 07:23
image: /articles/ubuntu-27-04-gcc-16-default/share-sk.jpg
---

Ubuntu 27.04, ktoré má vyjsť koncom apríla 2027, bude softvér kompilovať pomocou GCC 16 ako predvoleného kompilátora pre C a C++. Zmenu zaznamenáva správa Canonicalu o práci na distribúcii za 50. a 51. týždeň roka 2026 a 18. decembra o nej informoval web Phoronix. Končí sa tým nezvyčajná pauza: Ubuntu 26.10, vydané v októbri, si ponechalo ako predvolený GCC 15, hoci GCC 16 bol dostupný od jari.

## Čo sa zmenilo

Podľa správy balík gcc-defaults, ktorý vyberá predvolený kompilátor, teraz ukazuje na GCC 16. Balík sa dostal do vetvy vydania 27.04, teda do vývojového archívu, z ktorého vznikajú denné zostavy a testovacie obrazy. Jeho záznam zmien uvádza prechod na verziu GCC 16.2.

Balík gcc-defaults určuje, ktorú verziu kompilátora používajú všeobecné príkazy gcc a g++ a metabalík build-essential. Prepnutie od tejto chvíle ovplyvňuje kompiláciu všetkých balíkov v archíve, preto zmena na začiatku cyklu dáva správcom približne štyri mesiace na opravu chýb pri zostavovaní pred vydaním.

## Prečo bola verzia 26.10 výnimkou

Ubuntu zvyčajne preberá novú sériu GCC daného roka vo svojom jesennom vydaní. GCC 14 sa stal predvoleným v Ubuntu 24.10 a GCC 15 v Ubuntu 25.10. Phoronix v októbri 2026 upozorňuje, že Ubuntu 26.10 tento vzorec porušilo a pre build-essential a súvisiace balíky zostalo pri GCC 15. Balík gcc-16 bol v 26.10 dostupný pre každého, kto oň mal záujem, no nebol predvolený a Phoronix nenašiel žiadne verejné vysvetlenie.

S verziou 27.04 Ubuntu dobieha zameškané. Kompilátor bude v čase vydania asi rok starý a vo verzii 16.2 už bude obsahovať opravy chýb nazbierané od prvého stabilného vydania.

## Čo prináša GCC 16

GCC 16.1 vyšiel v apríli 2026. Medzi novinky patrí podpora procesorov AMD Zen 6 cez voľbu znver6, podpora Arm AGI CPU, lepšie chybové hlásenia a novšie funkcie jazykov C a C++. Pre používateľov Ubuntu je hlavným prínosom, že balíky v archíve sa zostavujú s optimalizáciami novšieho kompilátora a vývojári dostanú aktuálnu podporu jazykov v predvolenom nástrojovom reťazci bez inštalácie ďalších verzií.

Novšie verzie GCC sú zvyčajne prísnejšie voči staršiemu kódu, preto distribúcie po zmene predvoleného kompilátora obvykle riešia vlnu chýb pri zostavovaní. Tieto opravy sa často posielajú späť pôvodným projektom, čo pomáha aj iným distribúciám.

## Čo bude ďalej

GCC 17 sa očakáva okolo apríla 2027, blízko vydania Ubuntu 27.04, takže sa do tejto verzie nedostane. Phoronix predpokladá, že GCC 17 by sa mohol stať predvoleným v Ubuntu 27.10, alebo že Canonical počká až na Ubuntu 28.04, ďalšie vydanie s dlhodobou podporou. Canonical zatiaľ rozhodnutie neoznámil.

## Čo to znamená pre vašu firmu

Firmy, ktoré vyvíjajú softvér na Ubuntu alebo preň dodávajú binárne súbory, by mali začať testovať svoj kód s GCC 16 už teraz, či už na denných zostavách 27.04, alebo s balíkom gcc-16 na súčasných vydaniach. Najčastejším problémom je, že niektoré varovania sa v novej verzii kompilátora menia na chyby. Tímov na vydaniach s dlhodobou podporou sa to do aktualizácie netýka, no vedieť, aký kompilátor použijú ďalšie vydania, pomáha naplánovať prechod zostavovacích procesov a obrazov kontajnerov.

Zdroj: [Phoronix](https://www.phoronix.com/news/Ubuntu-27.04-Default-GCC-16), [Phoronix (Ubuntu 26.10)](https://phoronix.com/news/Ubuntu-26.10-GCC-15-Default)
