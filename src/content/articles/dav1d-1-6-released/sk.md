---
title: "Vyšiel dav1d 1.6, video AV1 dekóduje na 64 vláknach asi o 40 % rýchlejšie"
description: "Nová verzia bezplatného dekodéra AV1 skracuje čakanie medzi vláknami a potrebuje až o 17 % menej pamäte. Najviac získajú procesory s mnohými jadrami."
cover: "/images/library/lib-creative-cinema-camera-2/cover.webp"
coverAlt: "Vreckvá filmová kamera pripravená na natáčanie"
coverCredit: "Foto: Dennis Dudda / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Blackmagic_Design_Pocket_Cinema_Camera_4K_(49140283266).jpg"
tags: [it-správy, open-source, video]
date: 2026-12-28 07:06
image: /articles/dav1d-1-6-released/share-sk.jpg
---

Projekt VideoLAN vydal dav1d 1.6.0, novú verziu bezplatnej knižnice, ktorá dekóduje video AV1 na procesore. Oznamuje to Jean-Baptiste Kempf na svojom blogu a Phoronix o nej píše 27. decembra. Testovacie video v rozlíšení 1080p teraz na 64 vláknach beží rýchlosťou približne 2 120 snímok za sekundu, predtým to bolo okolo 1 500.

AV1 je formát videa bez licenčných poplatkov, ktorý potrebuje menej dát ako staršie formáty. Mnohé novšie grafické čipy ho dekódujú hardvérovo. Kde táto podpora chýba, musí prácu urobiť softvér, a na to slúži dav1d.

## Vlákna na seba menej čakajú

Vydanie nesie názov „Concorde“. Obsahuje 137 zmien od ôsmich prispievateľov a viac ako 100 z nich pochádza od Henrika Gramnera. Väčšina práce sa týka kódu v jazyku C, ktorý rozdeľuje dekódovanie medzi vlákna procesora.

Plánovač, ktorý prideľuje úlohy, teraz funguje prevažne bez zámkov. Vlákna nemusia tak často čakať na spoločný zámok a zobudia sa len vtedy, keď majú čo robiť. Podľa Kempfa klesol pri 64 vláknach počet prepnutí kontextu asi na dvadsatinu.

Zisk závisí od počtu vlákien:

- 64 vlákien: približne o 40 % rýchlejšie.
- 32 vlákien: približne o 12 % rýchlejšie.
- 4 alebo 8 vlákien: o 2-3 % rýchlejšie.

Phoronix dodáva, že zmena má najväčší význam na čipoch AMD EPYC a Threadripper a na ďalších procesoroch s veľkým počtom jadier, ak video nedekóduje grafická karta.

## Menej pamäte a rýchlejšie čipy ARM

Klesla aj spotreba pamäte, pretože jedna z vnútorných vyrovnávacích pamätí je štvornásobne menšia. Maximum je nižšie o 6-17 % pri 1080p, o 4-13 % pri 4K a o 2,5-11 % pri 8K.

Malé procesory ARM získajú viac než stolové počítače s podobným počtom vlákien. Pri 10-bitovom videu a štyroch vláknach ušetrí Cortex-A53 podľa prípadu asi 11-24 % a Cortex-A55 asi 20-31 %. Ide o úsporné jadrá, ktoré nájdete v lacných telefónoch, tabletoch a TV boxoch. Zlepšenie prináša najmä skoršie načítanie dát do vyrovnávacej pamäte procesora.

Na procesoroch x86 je prepísaný kód AVX2, ktorý pridáva filmové zrno. Tieto funkcie bežia dva- až trikrát rýchlejšie. Údaj platí len pre tento jeden krok, celé video sa trikrát rýchlejšie nedekóduje.

## Opravy chýb

Verzia 1.6.0 opravuje aj pád na 32-bitových systémoch x86, viaceré prístupy mimo vyhradenej pamäte, spracovanie priveľkých snímok a výstup vrstveného videa. Chyby v práci s pamäťou sú v dekodéri vážne, lebo spracúva súbory od cudzích ľudí. Už to je dôvod na aktualizáciu.

## Čo bude ďalej

Kempf píše, že väčšina práce teraz smeruje do dav2d, dekodéra pre novší formát AV2. Údržba dav1d pokračuje, takže pri AV1 sa naň môžete spoliehať aj ďalej.

## Čo to znamená pre vašu firmu

Ak videá iba pozeráte, nemusíte robiť nič. Programy, ktoré knižnicu používajú, dostanú novú verziu s vlastnými aktualizáciami a na bežnom notebooku bude rozdiel malý.

Ak však váš server prevádza alebo analyzuje video AV1 na procesore, oplatí sa test. Merajte s vlastnými súbormi a vlastným počtom vlákien. Kde beží veľa malých úloh po štyroch vláknach, tam čakajte 2-3 %. Kde jedno video spracúva 64 vlákien, tam asi 40 %. Overte aj to, ktorú verziu obsahujú vaše mediálne nástroje a kontajnery, pretože aktualizácia systému nenahradí kópiu zabudovanú v inom programe.

Zdroje: [Jean-Baptiste Kempf](https://jbkempf.com/blog/2026/dav1d-1.6.0/), [Phoronix](https://www.phoronix.com/news/dav1d-1.6-Released)
