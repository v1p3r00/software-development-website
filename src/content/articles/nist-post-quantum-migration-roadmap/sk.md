---
title: "NIST zverejnil plán na vyradenie šifrovania zraniteľného kvantovými počítačmi"
description: "Správa NIST IR 8547 určuje pre niektoré citlivé federálne systémy skoršie termíny."
cover: "/images/library/lib-security-hacker-conf/cover.webp"
coverAlt: "Tímy na hackerskej súťaži capture-the-flag na DEF CON"
coverCredit: "Foto: Tony Webster / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:DARPA_Cyber_Grand_Challenge_CTF_(Capture_the_Flag)_at_DEF_CON_24.jpg"
tags: [it-správy, bezpečnosť, verejný sektor]
date: 2026-10-28 07:45
---

Americký Národný inštitút pre normy a technológie (NIST) zverejnil plán prechodu na postkvantovú kryptografiu. Dokument NIST IR 8547 s názvom Transition to Post-Quantum Cryptography Standards určuje, ktoré metódy s verejným kľúčom sa prestanú používať a kedy. Help Net Security o ňom informoval 28. októbra 2026.

## Prečo je prechod potrebný

Väčšina šifrovania na internete dnes stojí na metódach s verejným kľúčom, ako sú RSA a kryptografia eliptických kriviek. Dostatočne veľký kvantový počítač by ich dokázal prelomiť. Taký stroj zatiaľ neexistuje, no útočníci už dnes môžu ukladať šifrovanú komunikáciu a dešifrovať ju neskôr. NIST vydal prvé postkvantové šifrovacie normy v auguste 2024 a nový plán vysvetľuje, ako sa k nim dostať od dnešných algoritmov.

## Hlavné termíny

NIST plánuje po roku 2030 označiť kryptografiu s verejným kľúčom zraniteľnú kvantovými počítačmi za zastaranú a po roku 2035 ju zakázať. Zastarané metódy sa po roku 2030 ešte môžu používať, ale na riziko vlastníka dát. Plán pripomína, že predchádzajúce kryptografické prechody trvali 10 až 20 rokov, a preto NIST chce, aby sa práca začala už teraz.

Pre americké federálne úrady platia aj ďalšie termíny:

- Memorandum o národnej bezpečnosti č. 10 stanovuje rok 2035 ako cieľ dokončenia federálneho prechodu
- podľa výkonného nariadenia 14412 a memoranda OMB M-26-15 musia prioritné systémy používať kvantovo odolnú výmenu kľúčov do 31. decembra 2030 a kvantovo odolné digitálne podpisy do 31. decembra 2031
- úrady musia podporovať TLS 1.3 do 2. januára 2030

## Čo majú organizácie robiť

Plán žiada organizácie, aby zistili, kde používajú kryptografiu, naplánovali zmeny a začali nasadzovať produkty s podporou postkvantových algoritmov. Prednosť majú systémy chrániace dáta, ktoré musia zostať dôverné dlho. Systémy, ktoré nové algoritmy nepodporujú, treba naplánovať na výmenu alebo vyradenie. Národné centrum excelentnosti pre kybernetickú bezpečnosť pri NIST pripravuje praktické návody na prechod.

Podľa Dustina Moodyho (matematika, vedenie projektu postkvantovej štandardizácie v NIST) dokument opisuje, ako sa niektoré dnes používané šifrovacie algoritmy postupne vyradia. Zároveň upozorňuje, že neexistuje jedna stratégia vhodná pre všetky prípady.

## Čo to znamená

Pre firmy mimo štátnej správy termíny NIST nie sú právne záväzné, no dodávatelia americkej vlády a mnohé normalizačné orgány sa nimi riadia. Celý dokument je dostupný na [stránke NIST](https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf).

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/10/28/nist-post-quantum-cryptography-migration-roadmap/), 28. októbra 2026
