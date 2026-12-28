---
title: "Google zablokuje používanie Gemini na prelamovanie rozšírených šifier"
description: "Google mení pravidlá pre Gemini a do modelov Carbon a Neon pridáva osobitné filtre. Bezpečnostné kontroly a prechod na postkvantové šifrovanie zostávajú povolené."
cover: "/images/library/lib-keyboard-programmer-2/cover.webp"
coverAlt: "Delená ergonomická klávesnica na programovanie"
coverCredit: "Foto: Trougnouf / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Split_keyboard_(IMG_20210503_145935).jpg"
tags: [it-správy, ai, cryptography]
date: 2026-12-28 07:42
image: /articles/gemini-cryptography-safeguards/share-sk.jpg
---

Google pridáva do najnovších modelov Gemini osobitné ochrany, aby sa nedali použiť na prelamovanie široko používaných šifier. Google DeepMind to oznámil 27. decembra. Firma zároveň mení pravidlá zakázaného používania generatívnej AI. Po novom v nich bude uvedené, že modely sa nesmú používať na oslabovanie bezpečnosti rozšírenej kryptografie.

Filtre pribúdajú v najnovších modeloch Carbon a Neon.

## Čo bude Gemini odmietať

Podľa oznámenia sa ochrany zameriavajú na tri druhy požiadaviek:

- Prelamovanie šifrovacích schém, ktoré sa bežne používajú.
- Oslabovanie matematických predpokladov, na ktorých stoja. Ide o úlohy, ktoré by nikto nemal vedieť vyriešiť v rozumnom čase.
- Prácu v teórii zložitosti, ktorá by zmenšila rozdiel medzi triedami úloh spôsobom ovplyvňujúcim kryptografiu.

TechCrunch píše, že podľa Googlu sa to má týkať len malého počtu veľmi konkrétnych požiadaviek. Firma pripúšťa aj zbytočné odmietnutia a systém chce ďalej ladiť, aby bolo falošných poplachov menej.

## Čo zostáva povolené

Bežná bezpečnostná práca obmedzená nie je. Google uvádza prevod kódu na postkvantové algoritmy, používanie kryptografických knižníc, bezpečnostné kontroly a obranné činnosti. V poriadku je aj štúdium kryptografie a známych metód analýzy, ako aj tvorba a overovanie matematických dôkazov. Ako príklad spomína formálne overenie protokolu Signal pomocou systému AlphaProof Code.

## Druhé takéto pravidlo za mesiac

Google nasleduje Anthropic. Ten 8. decembra zakázal používať Claude na vývoj nových alebo lepších metód prelamovania rozšírenej kryptografie a pridal vlastné filtre, o čom sme vtedy písali. Účel oboch pravidiel je podobný. Obe dovoľujú bežný vývoj a obe firmy počítajú s tým, že občas zablokujú aj oprávnenú požiadavku.

Spoločné je aj pozadie. Americké úrady NSA a CISA a úrad národného riaditeľa pre kybernetickú bezpečnosť vyzvali 2. decembra na rýchlejší prechod na postkvantové šifrovanie. O pár dní neskôr OpenAI a Anthropic oznámili, že ich výskum odhalil slabiny v časti kryptografie, ktorá chráni internet, ale bezprostrednou hrozbou pre verejnosť nie sú. Google, Amazon, Apple, Cloudflare, Meta, Microsoft a ďalšie firmy sa spoločne zaviazali prechod urýchliť. TechCrunch pripomína, že obavy vyvolali aj veľký výpredaj bitcoinu a ďalších kryptomien.

Google uvádza, že rozhodnutiu predchádzali rozsiahle rozhovory s obrancami a komunikácia s vládou USA.

## Otvorené otázky

Oznámenie neuvádza, koľkých konverzácií sa filtre dotknú. Zhrnutia, ktoré sme videli, nespomínajú ani možnosť výnimky pre univerzitný výskum. Komentáre na sociálnych sieťach, ktoré cituje TechCrunch, prirovnávajú krok k obmedzeniam Anthropicu, ktoré časť výskumnej obce kritizuje.

Filter v Gemini alebo Claude navyše nezastaví nikoho, kto používa voľne stiahnuteľné modely alebo bežné nástroje. Spomaľuje iba jednu cestu.

## Čo to znamená pre vašu firmu

Ak používate Gemini na písanie alebo kontrolu kódu, zmenu si takmer nevšimnete. Nastavenie TLS, kontrola ukladania hesiel či výmena zastaraných algoritmov sú naďalej povolené. Ak model takú úlohu odmietne, jasne opíšte obranný účel a skúste to znova.

Dôležitejšie je načasovanie. Najväčšie technologické firmy a vláda USA tlačia na postkvantové šifrovanie súčasne. Rozumným prvým krokom je zoznam miest, kde vaša firma šifrovanie používa: web, VPN, zálohy, platobné spojenia a softvér od dodávateľov. Potom sa dodávateľov spýtajte, kedy plánujú postkvantové algoritmy podporovať.

Zdroje: [Google DeepMind](https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/), [TechCrunch](https://techcrunch.com/2026/12/27/google-says-its-adding-guardrails-to-prevent-gemini-from-weakening-cryptography/)
