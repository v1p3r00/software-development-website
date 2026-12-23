---
title: "Claude sa už vie na iPhone a Macu prihlásiť na weby pomocou uložených údajov"
description: "Beta funkcia od Anthropicu je pre platiacich používateľov v USA. V predvolenom nastavení každé prihlásenie schvaľujete prístupovým kľúčom."
cover: "/images/library/lib-keyboard-programmer-2/cover.webp"
coverAlt: "Delená ergonomická klávesnica na programovanie"
coverCredit: "Foto: Trougnouf / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Split_keyboard_(IMG_20210503_145935).jpg"
tags: [it-správy, ai, software]
date: 2026-12-23 07:28
image: /articles/claude-saved-logins-websites/share-sk.jpg
---

Claude sa dokáže prihlásiť na webové stránky uloženými údajmi, ak to úloha vyžaduje. Web 9to5Mac 22. decembra napísal, že novinka spoločnosti Anthropic funguje v aplikáciách Claude a Claude Duet na iPhone a Macu. Ide o beta verziu, ktorú postupne dostávajú predplatitelia plánov Pro, Max a Ultra v Spojených štátoch.

## Ako to funguje

Požiadate Claude o niečo, na čo treba účet. Keď sa dostane na prihlasovaciu stránku, zobrazí sa karta, do ktorej zadáte meno a heslo. Ak zaškrtnete uloženie, Claude môže údaje použiť aj nabudúce. Pre každý web sa dá uložiť jedno prihlásenie.

Podľa pomocníka Anthropicu funguje novinka aj vo webovej verzii Claude a aplikácia pre Mac vyžaduje aspoň macOS 15. V Claude pre Android, Claude pre Windows ani v Claude in Chrome zatiaľ dostupná nie je.

## Dve úrovne povolenia

Pri každom webe si vyberáte z dvoch režimov:

- **Pýtať sa vždy** je predvolené nastavenie. Každé prihlásenie schválite prístupovým kľúčom (passkey), teda tvárou, odtlačkom prsta alebo zámkom obrazovky.
- **Vždy povoliť** znamená, že sa Claude prihlási bez opýtania. Naplánované úlohy tak môžu bežať bez vás, každú však musíte prvýkrát schváliť.

Na uloženie prístupového kľúča Anthropic odporúča 1Password, prípadne aplikáciu Heslá od Apple, ak používate iba zariadenia tejto značky.

## Kto môže vidieť heslo

Režimy sa líšia aj šifrovaním. Ak schvaľujete každé prihlásenie, heslo je zamknuté kľúčom, ktorý odomkne váš passkey a ktorý Anthropic nemá. Pri trvalom povolení drží kľúč Anthropic.

Heslo podľa firmy putuje na prihlasovaciu stránku webu a do konverzácie sa nedostane. Polia s heslom Claude nevidí, heslo však môže zbadať, ak ho zobrazí samotný web. Pri použití cloudového prehliadača sa heslo v oboch režimoch zadáva na serveroch Anthropicu. Firma vidí aj to, pre ktorý web a aké používateľské meno ste si uložili.

Pomocník uvádza, že uložené heslá sa nepoužívajú na trénovanie modelov. Po 90 dňoch ich platnosť vyprší a z databázy sa vymažú. V šifrovaných zálohách môžu zostať ešte približne tri týždne.

## Čo môže Claude po prihlásení

Po prihlásení Claude vidí obsah účtu a môže s ním pracovať. Pri trvalom povolení môže konať vo vašom mene bez predchádzajúcej otázky. Anthropic ho odporúča len na weboch, kde vám takáto miera samostatnosti neprekáža.

V cloudovom prehliadači môže Claude zostať prihlásený najviac sedem dní od posledného použitia. Odstránenie uložených údajov už otvorenú reláciu neukončí.

Funkciu si nemýľte s možnosťou „Sign in with Claude“, ktorá prišla o týždeň skôr a funguje opačne. Pri nej sa účtom Claude prihlasujete do iných aplikácií. Kedy sa uložené prihlásenia dostanú do ďalších krajín, zatiaľ známe nie je.

## Čo to znamená pre vašu firmu

Asistent s prístupom k účtom môže sťahovať faktúry z portálov dodávateľov alebo kontrolovať stav objednávok. Ak váš tím funkciu dostane, začnite účtami s malým množstvom citlivých údajov a ponechajte schvaľovanie každého prihlásenia. Kde sa to dá, vytvorte pre Claude samostatného používateľa s obmedzenými právami, aby sa jeho kroky dali ľahšie sledovať a zastaviť. Bankové, mzdové a administrátorské účty do testu nezaraďujte. Správcu hesiel táto funkcia nenahrádza, pretože uložené heslo si nemôžete pozrieť ani exportovať.

Zdroje: [9to5Mac](https://9to5mac.com/2026/12/22/claude-saved-logins-iphone-mac/), [Claude Help Center](https://support.claude.com/en/articles/19073289)
