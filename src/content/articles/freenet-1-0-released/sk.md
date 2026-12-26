---
title: "Vyšiel Freenet 1.0, web bez serverov, ktorý nesľubuje anonymitu"
description: "V novej sieti Freenet ukladajú a prevádzkujú aplikácie počítače používateľov. Verzia 1.0 sľubuje stabilné rozhrania, projekt je však stále experimentálny."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Sieťové káble zapojené do prepínača"
coverCredit: "Foto: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-správy, open-source, privacy]
date: 2026-12-26 07:30
image: /articles/freenet-1-0-released/share-sk.jpg
---

Projekt Freenet oznámil 25. decembra verziu 1.0 svojej siete typu peer-to-peer. Zakladateľ Ian Clarke ju opisuje ako decentralizovanú náhradu webu, na ktorej môžu vývojári tvoriť aplikácie fungujúce v reálnom čase bez serverov.

Číslo verzie je hlavne sľubom pre vývojárov: aplikácie, ktoré už v sieti bežia, majú fungovať aj po ďalšom vývoji Freenetu. Oznámenie zároveň uvádza, že Freenet je v mnohých ohľadoch stále experimentálny.

## Ako funguje

Každý zapojený počítač, teda uzol, poskytuje sieti časť pripojenia, úložiska a výpočtového výkonu. Uzly spoločne uchovávajú a poskytujú dáta aplikácií. Kapacita podľa projektu rastie s dopytom, lebo aplikácia s väčším počtom používateľov má aj viac počítačov, ktoré držia jej dáta.

Technicky je Freenet celosvetové úložisko kľúčov a hodnôt. Kľúče sú malé programy WebAssembly, ktoré projekt nazýva kontrakty, a hodnoty sú stavom týchto kontraktov. K aplikáciám sa zvyčajne dostanete v bežnom prehliadači cez malú službu, ktorá beží na vašom počítači. Sieť môžu používať aj natívne aplikácie.

## Čo sa na nej dá robiť

Katalóg projektu s názvom Atlas obsahuje viac než 180 aplikácií. Oznámenie spomína napríklad:

- River, skupinový čet
- Fora, fóra a obrázkové nástenky
- Freebird, krátke príspevky
- FreeHole, šifrované posielanie súborov
- FreeChess, šach
- clover-search, vyhľadávanie

Pribudli aj desiatky blogov. Sieť beží približne rok a tím počas neho opravoval chyby, zlepšoval výkon a sledoval, ako sa správa v praxi.

## Nie je to starý Freenet

Názov môže zmiasť. Pôvodný Freenet napísaný v Jave sa v marci 2023 oddelil ako samostatný projekt a dnes sa volá Hyphanet. Nová sieť vznikala pod názvom Locutus, je napísaná v jazyku Rust a má inú architektúru.

Rozdiel je dôležitý pre súkromie. Podľa stránky s častými otázkami Freenet netvrdí, že je systémom na zabezpečenie anonymity, a nemali by ste sa naň v tomto spoliehať. Anonymitu možno doplniť ako službu nad sieťou, samotná sieť ju neposkytuje.

## Otvorené otázky

Oznámenie priznáva nevyriešené problémy a určite aj množstvo zatiaľ neobjavených chýb. Otvorenou oblasťou je napríklad škodlivý obsah. Riešiť ho má decentralizovaný systém reputácie, projekt ho však opisuje iba ako plán.

Za Freenetom stojí americká nezisková organizácia založená v roku 2001, ktorá prijíma dary.

## Čo to znamená pre vašu firmu

Pre firmu je Freenet 1.0 vhodný na pokusy, nie na presun služby pre zákazníkov. Ak vyvíjate softvér, sľub kompatibility je dobrým dôvodom vyskúšať malú testovaciu aplikáciu. Projekt k tomu ponúka návod aj príručku.

Pred ostrým použitím si ujasnite tri veci: kto zodpovedá za dáta, ako by ste na požiadanie odstránili osobné údaje a čo sa stane pri poruche siete. Nepoužívajte ho tam, kde bezpečnosť človeka závisí od jeho anonymity.

Zdroje: [Oznámenie Freenet 1.0](https://freenet.org/about/news/freenet-1-0/), [Časté otázky o Freenete](https://freenet.org/about/faq/)
