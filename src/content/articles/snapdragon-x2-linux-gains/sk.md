---
title: "Pripravované linuxové záplaty zrýchľujú Snapdragon X2 Elite Extreme v testoch Phoronixu o 27 percent"
description: "Phoronix testoval jadro Linux-Next s komunitnými záplatami na ASUS Zenbook A16 a nameral priemerné zrýchlenie o 27 percent oproti Linuxu 7.3."
cover: "/images/library/lib-hw-cpu/cover.webp"
coverAlt: "Zbierka historických procesorov"
coverCredit: "Foto: Martijn Boer / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Collection_of_historical_CPUs.jpg"
tags: [it-správy, linux, hardvér, qualcomm]
date: 2026-12-20 07:22
image: /articles/snapdragon-x2-linux-gains/share-sk.jpg
---

Najrýchlejší notebookový čip Qualcommu je v Linuxe citeľne rýchlejší ešte predtým, než sa kód dostane do hlavného jadra. Phoronix 18. decembra zverejnil testy notebooku ASUS Zenbook A16 so Snapdragonom X2 Elite Extreme na jadre Linux-Next s komunitnými záplatami. V celej sade testov stúpol geometrický priemer výkonu o 27 percent v porovnaní s jadrom Linux 7.3 z predchádzajúcich meraní.

## Testovacia zostava

Predchádzajúce merania bežali na Ubuntu 26.10 s Linuxom 7.3 a jadrom, ktoré Canonical pripravuje pre hardvér Qualcomm Snapdragon. Pri novom kole Michael Larabel z Phoronixu používa snímku Linux-Next z 27. novembra doplnenú o záplaty projektu zenbook-a16-linux na GitHube v stave zo 14. decembra. V grafoch je toto jadro označené ako „Linux 7.4-Next“. Notebooky s procesormi Intel a AMD prešli novým meraním na rovnakom softvéri, aby porovnanie zostalo férové.

Testy pokryli široké spektrum úloh vrátane prehliadača a grafiky, kompilácie kódu, kódovania videa, databáz, HPC úloh, kompresie Zstd a Coremarku.

## Čo ukazujú čísla

Hlavným údajom je zlepšenie geometrického priemeru o 27 percent. S novým jadrom je Snapdragon X2 Elite Extreme podľa Phoronixu „jasne pred testovanými notebookmi Intel Core Ultra Series 3 (Panther Lake)“ a „tesne pred populárnym notebookovým procesorom AMD Ryzen AI 9 HX 370“.

Čip však nevyhráva všade. AMD Ryzen AI Max+ PRO 395 viedol v niekoľkých testoch kompresie Zstd aj v Coremarku, zatiaľ čo Snapdragon X2 Elite Extreme zvíťazil vo väčšine testov dekompresie Zstd.

Už na prvej strane recenzie Phoronix uvádza, že pre Snapdragon X2 v Linuxe prichádzajú výrazné nárasty výkonu.

## Pomalá cesta do hlavného jadra

Podpora Linuxu na notebookoch so Snapdragonom dlho zaostávala za Windowsom. Qualcomm na tom pracuje. V septembri 2026 ohlásil skorú vývojársku verziu Linuxu pre sériu Snapdragon X2 a Phoronix odvtedy priebežne informuje o ďalších záplatách. Patrí medzi ne podpora troch notebookov so Snapdragonom X2 Elite, ktorá smeruje do Linuxu 7.4, aj vlastné záplaty Qualcommu práve pre Zenbook A16 s X2 Elite Extreme.

Záplaty použité v teste zatiaľ nie sú začlenené. Larabel v článku vyjadruje nádej, že sa všetky dostanú do Linuxu 7.5 alebo 7.6. Dovtedy si zrýchlenie vyžaduje vlastnoručne zostavené jadro z Linux-Next a komunitnej sady záplat.

Podľa Phoronixu by sa Snapdragon X2 v Linuxe mohol v roku 2027 stať veľmi zaujímavou voľbou, ak bude tento trend pokračovať.

## Čo to znamená pre vás

Ak máte notebook so Snapdragonom X2 a používate Linux, súčasné distribučné jadro necháva veľa výkonu nevyužitého. Nadšenci môžu záplaty zenbook-a16-linux vyskúšať už teraz, s obvyklými rizikami vývojového jadra. Ostatní sa môžu tešiť na výrazné zrýchlenie, keď sa kód dostane do stabilného vydania a prevezme ho ich distribúcia. Pre tých, ktorí pre Linux vyberajú medzi notebookom s Arm a x86, výsledky naznačujú, že rozdiel v softvérovej podpore sa zmenšuje, no certifikované notebooky so Snapdragonom pripravené na Linux bez úprav sú stále témou roku 2027.

Zdroj: [Phoronix](https://www.phoronix.com/review/snapdragon-x2-linux-next), [Phoronix (záver)](https://www.phoronix.com/review/snapdragon-x2-linux-next/7)
