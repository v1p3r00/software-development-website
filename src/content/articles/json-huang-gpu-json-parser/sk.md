---
title: "JSON Huang ukazuje, ako spracovať JSON celý na grafickej karte"
description: "Prvá časť série opisuje, ako rozdeliť čítanie JSON na kroky, ktoré GPU zvládne naraz. Cieľom je prekonať simdjson, merania však zatiaľ chýbajú."
cover: "/images/library/lib-ai-gpu/cover.webp"
coverAlt: "Grafický procesor na grafickej karte"
coverCredit: "Foto: Marco123456789~enwiki / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_G94_GPU_9600_GT.jpg"
tags: [it-správy, programming, rust, gpu]
date: 2026-12-29 07:12
image: /articles/json-huang-gpu-json-parser/share-sk.jpg
---

Na blogu chunkofcoal.com vyšiel opis algoritmu, ktorý spracuje súbory JSON celé na grafickom čipe. Prvý článok série "JSON Huang" má dátum 27. december 2026 a je podpísaný menom friendlymatthew. Kód je súčasťou knižnice `pleasant` v jazyku Rust. Cieľom je predbehnúť simdjson, najznámejší rýchly parser JSON, v rýchlosti aj v spotrebe energie.

## Prečo sa JSON ťažko delí

JSON je textový formát, v ktorom si väčšina webových služieb vymieňa dáta. Bežný parser ho číta zľava doprava, znak po znaku. Grafický čip je však rýchly vtedy, keď vedľa seba bežia tisíce malých výpočtov a žiadny nečaká na iný.

Tieto dva prístupy sa k sebe nehodia. Vezmite si čiarku uprostred súboru. Môže oddeľovať dve hodnoty, ale môže byť aj súčasťou textu, napríklad "Bratislava, Hlavná ulica". Na rozlíšenie treba vedieť, či sa predtým otvorili úvodzovky. V princípe teda záleží na všetkom, čo je pred ňou.

## Trik s tromi stavmi

Prvú prekážku rieši článok malým stavovým automatom. Čítanie je v každom bode v jednom z troch stavov: mimo reťazca, vnútri reťazca alebo hneď za znakom escape.

Algoritmus sa nepýta, ktorý stav platí. Pri každom bajte si zaznamená, ako by zmenil každý z troch stavov. Dva takéto záznamy sa dajú spojiť do jedného, a ak sa zachová poradie, nezáleží na tom, ktorou dvojicou sa začne. V matematike sa takáto štruktúra volá monoid.

Vďaka tomu sa dá použiť prefix scan, štandardná metóda na grafických čipoch. Najprv spojí susedov do dvojíc, potom dvojice medzi sebou a tak ďalej. Článok používa variant pomenovaný podľa Brenta a Kunga. Na konci je známy stav každého bajtu bez toho, aby sa súbor čítal postupne od začiatku.

## Šesť krokov od textu k štruktúre

Celý plán má šesť častí:

1. Zistiť pri každom bajte, či leží vnútri reťazca.
2. Nájsť hranice tokenov.
3. Vypočítať hĺbku vnorenia.
4. Nájsť ku každému tokenu zátvorku, ktorá ho obklopuje.
5. Uložiť tokeny do jedného plochého zoznamu, takzvanej pásky.
6. Overiť výsledok podľa štandardu JSON, RFC 8259.

Zverejnená časť sa venuje najmä prvému kroku. Ďalšia má pokračovať hranicami tokenov.

## Čísla zatiaľ chýbajú

Výsledky sú podľa článku veľmi sľubné, merania v ňom však nie sú a neuvádza ani použitý hardvér. Profilovanie a porovnanie so simdjson majú prísť v ďalších častiach.

Latka je vysoko. Geoff Langdale a Daniel Lemire opisujú vo svojej práci o simdjson parser, ktorý na jedinom jadre procesora spracuje gigabajty dát za sekundu. Pomáhajú mu inštrukcie SIMD, ktoré pracujú s viacerými bajtmi naraz.

Metóda má aj hranice. Článok pripomína, že náklady rastú s počtom stavov. Tri sú v tomto prípade dobrý kompromis, zložitejší formát by ich potreboval viac.

Otvorená je ešte jedna vec, ktorú pridávame my: súbory sú zvyčajne v hlavnej pamäti a ich kopírovanie na grafickú kartu trvá. Pri malých webových požiadavkách môže už tento krok zmazať celý zisk.

## Čo to znamená pre vašu firmu

Vo svojom softvéri nemusíte nič meniť. Bežnej webovej službe spracovanie JSON na procesore stačí. Nápad môže byť zaujímavý pre firmy, ktoré prechádzajú veľmi veľké logy alebo exporty dát, najmä ak dáta potom aj tak spracúva grafická karta. Kým do toho investujete čas vývojárov, počkajte na merania.

Zdroje: [chunkofcoal.com](http://chunkofcoal.com/posts/gpu-json/), [práca o simdjson na arXiv](https://arxiv.org/abs/1902.08318)
