---
title: "Bezplatný open source nástroj RePixel spúšťa AI model so 4 miliardami parametrov na 8 GB grafike"
description: "RePixel 0.3.0 ponúka lokálne AI zväčšovanie a obnovu fotografií bez účtu a predplatného. Režim Fine detail beží s Kandinsky ImageSR 2.0 na RTX 3070."
cover: "/images/library/lib-creative-drawing-tablet/cover.webp"
coverAlt: "Ilustrátor kreslí na perovom displeji"
coverCredit: "Foto: David Revoy / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Penciling_on_Wacom_Cintiq_13HD_by_David_Revoy.jpg"
tags: [it-správy, kreatívne nástroje, umelá inteligencia, open source]
date: 2026-12-13 07:07
image: /articles/repixel-ai-upscaler/share-sk.jpg
---

Nezávislý vývojár vydal verziu 0.3.0 aplikácie RePixel, bezplatného open source programu na zväčšovanie a obnovu obrázkov pomocou umelej inteligencie, ktorý beží celý na počítači používateľa. Aktualizácia z piatka 11. decembra umožňuje spustiť generatívny model so 4 miliardami parametrov na grafickej karte s iba 8 GB videopamäte, informoval v sobotu portál Wccftech.

RePixel nevyžaduje účet ani predplatné, nemá limity používania a obrázky neposiela do cloudu.

## Veľký model na bežnom hardvéri

Najpokročilejší režim RePixelu sa volá Fine detail. Používa kvantovanú verziu modelu Kandinsky ImageSR 2.0 od Kandinsky Lab, generatívneho modelu na zvyšovanie rozlíšenia so štyrmi miliardami parametrov, ktorý dokáže obrázok zväčšiť až štvornásobne. Podľa Wccftech vývojár tvrdí, že model beží bez ďalšej kompresie a bez odstránenia akýchkoľvek parametrov.

Režim bol testovaný na grafike Nvidia GeForce RTX 3070 s 8 GB VRAM. Každá časť výstupu s rozmermi 1024 × 1024 pixelov trvá približne 45 sekúnd, prvá približne dve minúty. Podpora grafík so 4 GB pamäte je údajne vo vývoji.

Stránka projektu na GitHube uvádza pre Fine detail ďalšie požiadavky: aspoň 16 GB operačnej pamäte, stiahnutie modelu s veľkosťou 8,1 GB a počas inštalácie približne 13 GB voľného miesta na disku, z ktorých potom zostane 4,2 GB.

## Napísaný v Ruste, nie v Pythone

Väčšina lokálnych AI nástrojov na úpravu obrázkov stavia na Pythone a PyTorchi. RePixel ide inou cestou. Je napísaný v Ruste, modely sú implementované priamo v aplikácii, aby zostala ľahká, a pri behu nepotrebuje Python ani JavaScript. Kód je k dispozícii pod duálnou licenciou MIT alebo Apache-2.0. Váhy modelov v repozitári nie sú, majú vlastné licencie a sťahujú sa od ich vydavateľov priamo v aplikácii.

Podľa Wccftech ponúka RePixel šesť modelov na zväčšovanie zameraných na fotografie, grafiku, snímky obrazovky a silno komprimované webové obrázky. K ďalším funkciám patrí obnova tvárí, odšumovanie, zostrovanie, odstraňovanie kompresných artefaktov a dávkové spracovanie. Stránka na GitHube opisuje aj porovnávacie zobrazenie vedľa seba a rozdelené zobrazenie, export do PNG alebo JPEG bez prepísania originálov, vlastné výstupné rozmery a nástroj pre príkazový riadok repixel-cli.

Aplikácia podľa Wccftech beží na Windows, macOS a Linuxe. Podpora Linuxu je zatiaľ predbežná a najnáročnejší model je momentálne dostupný len na Windows a počítačoch Mac s Apple Silicon.

Wccftech pridáva aj upozornenie platné pre všetky generatívne nástroje na zväčšovanie: detaily, ktoré dopočítajú, nemusia presne zodpovedať pôvodnej fotografii.

## Čo to znamená pre vašu firmu

Pre malé štúdiá, marketingové tímy a každého, kto pracuje s produktovými fotkami, je RePixel bezplatnou alternatívou k predplatiteľským službám na zväčšovanie obrázkov a obrázky zostávajú na vlastných počítačoch. To je dôležité pri ešte neohlásených produktoch alebo klientskych materiáloch, ktoré sa nesmú nahrávať na cudzie servery.

- Pred nasadením ho vyskúšajte na niekoľkých typických obrázkoch a výsledky porovnajte so súčasným nástrojom.
- Nepoužívajte generatívne zväčšovanie tam, kde záleží na presnosti, napríklad pri dokumentácii, dôkazoch alebo technických snímkach, pretože vymyslené detaily môžu pôsobiť presvedčivo.
- Pred komerčným použitím skontrolujte licenciu každého stiahnutého modelu, keďže váhy majú inú licenciu ako aplikácia.
- Na grafikách strednej triedy počítajte s pomalým spracovaním a pri väčších zákazkách využite dávkový režim.

Zdroj: [Wccftech](https://wccftech.com/free-ai-image-upscaler-repixel-runs-a-powerful-4-billion-parameter-ai-model-on-just-8-gb-of-vram-no-subscriptions-required/), [RePixel na GitHube](https://github.com/juansebsol/re-pixel)
