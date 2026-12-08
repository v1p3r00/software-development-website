---
title: "Google: na prelomenie kryptografie eliptických kriviek môže stačiť menej"
description: "Kryptoprojekty môžu mať menej času pripraviť sa na kvantové útoky."
cover: "/images/library/lib-security-cctv-2/cover.webp"
coverAlt: "Kamery CCTV na okraji strechy"
coverCredit: "Foto: Fourhazzy / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Closed-circuit_television_(CCTV)_cameras.jpg"
tags: [it-správy, bezpečnosť, kryptografia, krypto]
date: 2026-04-01 02:15
---

Budúci kvantový počítač by mohol prelomiť kryptografiu, ktorá chráni Bitcoin, Ethereum a väčšinu ďalších blockchainov, s menšími prostriedkami, než sa doteraz predpokladalo. Vyplýva to zo štúdie výskumného tímu Google Quantum AI, o ktorej 31. marca 2026 informoval web Help Net Security. V najznepokojivejšom scenári by sa súkromný kľúč dal získať približne za deväť minút, teda v čase potrebnom na potvrdenie transakcie.

## Čo výskum zistil

Väčšina blockchainov chráni peňaženky kryptografiou na báze eliptických kriviek. Jej sila stojí na probléme diskrétneho logaritmu na eliptickej krivke, ktorý by veľký kvantový počítač so Shorovým algoritmom dokázal vyriešiť. Podľa štúdie by prelomenie bežne používaných parametrov mohlo vyžadovať približne 1200 až 1450 logických qubitov a desiatky miliónov operácií s kvantovými hradlami. To je menej než pri skorších odhadoch.

S takýmto strojom by podľa výskumného tímu odvodenie súkromného kľúča trvalo menej ako pol hodiny, v niektorých scenároch len deväť minút. Kvantový počítač takej veľkosti dnes neexistuje. Logické qubity sú jednotky s korekciou chýb a každý z nich potrebuje veľa fyzických qubitov.

## Tri spôsoby útoku

Štúdia opisuje tri typy útokov:

- Pri platbe: keď používateľ odošle transakciu, verejný kľúč sa stane viditeľným. Útočník pred potvrdením odvodí súkromný kľúč a podá konkurenčnú transakciu.
- V pokoji: útočník sa zameria na verejné kľúče, ktoré sú viditeľné dlho, napríklad pri opakovane použitých adresách alebo nečinných peňaženkách.
- Pri nastavení: slabé parametre protokolu sa zneužijú na vytvorenie opakovane použiteľných zadných vrátok.

Rýchly hardvér, napríklad supravodivé alebo fotonické stroje, by mohol útok pri platbe vykonať počas živej transakcie. Pomalšie stroje by sa skôr zamerali na kľúče, ktoré sú vystavené dlho.

## Zodpovedné zverejnenie

Tím uvádza, že zistenia konzultoval s vládou USA. Namiesto zverejnenia postupu krok za krokom použil dôkaz s nulovou znalosťou (zero-knowledge proof), ktorý potvrdzuje, že zraniteľnosti sú skutočné, bez toho, aby útočníkom poskytol návod.

## Čo by sa malo stať teraz

Výskumný tím vyzýva kryptokomunitu, aby konala skôr, než bude útok možný, a to aj prechodom blockchainov na postkvantovú kryptografiu (PQC), ktorá odoláva kvantovým útokom. Help Net Security poznamenáva, že prechod je technicky možný, ale zložitý a pomalý, najmä v decentralizovaných sieťach, kde zmeny potrebujú širokú zhodu. Google si sám stanovil cieľ prejsť na postkvantovú kryptografiu do roku 2029.

## Prečo na tom záleží

Mince na starých alebo opakovane použitých adresách sa nedajú dodatočne ochrániť, ak sú ich verejné kľúče už viditeľné. Čím kratšia je odhadovaná cesta k funkčnému útoku, tým menej času majú blockchainy na dohodu o nových podpisových schémach a ich zavedenie.

Súvisiace: [príspevok na blogu Google Research](https://research.google/blog/safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly/) a [štúdia (PDF)](https://quantumai.google/static/site-assets/downloads/cryptocurrency-whitepaper.pdf).

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/03/31/quantum-computers-cryptocurrency-risks-google-research/), 31. marca 2026
