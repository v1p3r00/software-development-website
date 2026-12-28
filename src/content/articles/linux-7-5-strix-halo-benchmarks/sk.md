---
title: "Prvé testy Linuxu 7.5 na AMD Strix Halo ukazujú mierne zrýchlenie hier a rýchlejšie testy jadra"
description: "Phoronix porovnal rozpracovaný Linux 7.5 s verziou 7.4 na notebooku HP ZBook Ultra G1a. Ľahšie hry získali 2 až 3 percentá, náročná grafika nič."
cover: "/images/library/lib-hw-minipc/cover.webp"
coverAlt: "Mini PC, ktoré sa zmestí do dlane"
coverCredit: "Foto: VIA Gallery from Hsintien, Taiwan / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:ZOTC_ZBOX_mini-PC_-_In_Hand_(5763974959).jpg"
tags: [it-správy, linux, hardware]
date: 2026-12-28 07:08
image: /articles/linux-7-5-strix-halo-benchmarks/share-sk.jpg
---

Prvé merania Linuxu 7.5 ukazujú na platforme AMD Strix Halo mierne zlepšenie oproti Linuxu 7.4. Výsledky zverejnil 27. decembra web Phoronix, ich autorom je Michael Larabel. Obdobie, v ktorom do jadra pribúda nový kód, bolo vtedy len v polovici.

Najviac sa zlepšili testy, ktoré merajú samotné jadro. Ľahšie hry bežali o niečo rýchlejšie a náročné grafické testy zostali na rovnakej úrovni.

## Na čom sa testovalo

Phoronix použil notebook HP ZBook Ultra G1a s procesorom AMD Ryzen AI Max+ PRO 395. Tento čip spája procesor s veľkou integrovanou grafikou a nájdete ho najmä v mobilných pracovných staniciach a kompaktných počítačoch.

Na tom istom notebooku sa porovnávali dve jadrá. Prvým bola súčasná stabilná verzia Linux 7.4, druhým vývojový stav Linuxu 7.5 z 24. decembra.

## Hry: 2 až 3 percentá

Hodnoty z grafov Phoronixu uvádza Wccftech. Obe hry majú otvorený zdrojový kód a bežali v rozlíšení 2880 x 1800.

- Xonotic 0.8.6: 409,10 snímky za sekundu na Linuxe 7.5 a 399,18 na 7.4. To je približne o 2,5 percenta viac.
- Unvanquished 0.56.1: 742,2 snímky za sekundu na Linuxe 7.5 a 721,9 na 7.4. To je asi o 2,8 percenta viac.

Pri takom vysokom počte snímok si rozdiel okom nevšimnete. V ťažších grafických testoch, kde výkon obmedzuje grafická časť čipu, Phoronix výraznú zmenu nenameral.

Napovedá to aj niečo o príčine. Podľa Phoronixu môže zlepšenie pochádzať z úprav plánovača procesora, nie z grafického ovládača AMD. Plánovač je časť jadra, ktorá rozhoduje, na ktorom jadre procesora pobeží ktorá úloha.

## Sieť a testy jadra

Linux 7.5 dopadol lepšie aj v sieťových testoch. Nástroj fireperf so 16 súbežnými spojeniami ukázal zrýchlenie pri odosielaní v úlohe klienta a pri prijímaní v úlohe servera. Test priepustnosti sockperf sa zlepšil mierne.

Najviac vynikli testy Stress-NG. Tie mnohokrát opakujú jednu úzku úlohu jadra, napríklad odovzdávanie správ medzi programami, prácu so semaformi alebo mapovanie pamäte. Larabel tu píše o veľmi peknom zlepšení a na tomto notebooku neuvádza žiadne zhoršenie.

Takéto testy pomáhajú najmä vývojárom jadra, pretože skúmajú jedinú funkciu. O bežnej práci hovoria menej, keďže program trávi pri jednej takejto operácii len malú časť času.

## Akú váhu majú tieto čísla

Ide o jeden notebook, jeden procesor a nedokončené jadro. V čase merania doň stále pribúdal kód a potom nasledujú týždne opravovania chýb. Výsledky sa do vydania môžu posunúť oboma smermi.

Phoronix plánuje kompletné testy Linuxu 7.5 v novom roku. Stabilná verzia sa očakáva do konca februára 2027.

## Čo to znamená pre vás

Ak máte notebook alebo mini PC so Strix Halo, pre 2 až 3 percentá sa neoplatí inštalovať vývojové jadro. Zostaňte pri jadre, ktoré podporuje vaša distribúcia, a počkajte na stabilné vydanie.

Ďalšie merania sa oplatí sledovať najmä vtedy, ak na takomto hardvéri prevádzkujete služby s veľkou sieťovou prevádzkou. Rovnako to platí, ak váš softvér neustále posiela malé správy medzi procesmi. Po februárovom vydaní vám vlastný test povie viac než ktorýkoľvek zverejnený graf.

Zdroje: [Phoronix](https://www.phoronix.com/news/Linux-7.5-Early-Benchmarks), [Wccftech](https://wccftech.com/linux-7-5-boosts-amd-strix-halo-in-gaming-networking-and-cpu-workloads/)
