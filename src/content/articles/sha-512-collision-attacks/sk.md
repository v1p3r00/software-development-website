---
title: "Kolízie v SHA-512 sa posunuli na 38 z 80 krokov, úplná funkcia zostáva neprelomená"
description: "Výskum z Univerzity Čching-chua priniesol skutočné kolízie pre skrátené verzie SHA-512. Verzie používanej v praxi sa to netýka."
cover: "/images/library/lib-security-locks/cover.webp"
coverAlt: "Súprava nástrojov na otváranie zámkov"
coverCredit: "Foto: Lukkojaska / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Rake_Lock_Picks.png"
tags: [it-správy, security, cryptography]
date: 2026-12-28 07:33
image: /articles/sha-512-collision-attacks/share-sk.jpg
---

Sitong Yuan a Hongbo Yu z čínskej Univerzity Čching-chua zverejňujú prakticky dosiahnuteľné kolízie pre SHA-512 skrátenú na 37 a 38 krokov. Úplná funkcia má 80 krokov a prelomená nie je. Štúdia s názvom New Collision Attacks on SHA-512 vyšla tento mesiac na serveri IACR ePrint pod číslom 2026/3595.

Doterajší praktický rekord bol 36 krokov. K obom novým výsledkom štúdia prikladá konkrétne dvojice správ, z ktorých vznikne rovnaký hash.

## Čo je kolízia

Hašovacia funkcia vytvorí z ľubovoľného súboru alebo správy krátky odtlačok. Pri SHA-512 má dĺžku 512 bitov. Používa sa na kontrolu stiahnutých súborov, na podpisovanie dokumentov a certifikátov a v mnohých bezpečnostných protokoloch.

Kolízia znamená, že dva rôzne vstupy majú rovnaký odtlačok. Kto by vedel vytvárať takéto dvojice pre úplnú funkciu, mohol by si dať podpísať jeden dokument a potom ho vymeniť za iný.

Kryptografi preverujú hašovacie funkcie tak, že útočia na verzie s menším počtom krokov. Vzdialenosť medzi najdlhšou verziou, na ktorú sa dá zaútočiť, a úplnou funkciou ukazuje, aká bezpečnostná rezerva zostáva.

## Výsledky v číslach

- 37 krokov: približne 2^52,39 výpočtu a 99,29 MiB pamäte. Predchádzajúci útok existoval len na papieri a vyžadoval 2^75,2.
- 38 krokov: približne 2^53,58 výpočtu a 7,06 GiB pamäte. Predchádzajúca teoretická hodnota bola 2^99.
- 39 krokov: približne 2^93,01 výpočtu namiesto asi 2^101. Tento útok zostáva teoretický, pretože toľko práce nikto nedokáže vykonať.

Jeden výpočet tu znamená jedno spustenie jadra funkcie. Pri 38 krokoch ide asi o 13 biliárd spustení, čo je veľa, ale s dostatkom hardvéru sa to dá. Pri 39 krokoch je to približne 700 miliárd ráz viac.

Metóda pre 39 krokov bola overená na ľahšom variante. Pri ňom si útočník môže sám zvoliť počiatočné hodnoty, čo skutočné použitie nedovoľuje.

## Je SHA-512 stále bezpečná

Podľa dnešných poznatkov áno. Nový útok sa dostal na 38 z 80 krokov, takže viac ako polovica funkcie zostáva nedotknutá. Skok medzi 38 a 39 krokmi tiež ukazuje, aký drahý môže byť každý ďalší krok.

Výsledky pre skrátené verzie sa nedajú jednoducho preniesť na úplnú. Sú však užitočné ako včasný signál, pretože ukazujú smer a rýchlosť výskumu.

Pri starších funkciách je situácia iná. Pre úplné MD5 a SHA-1 existujú skutočné kolízie a na podpisy sa nemá používať ani jedna z nich.

## Aké isté sú tieto informácie

Štúdia je predbežná, teda vyšla pred riadnym odborným posúdením. Samotnú štúdiu sa nám pri písaní článku nepodarilo otvoriť. Čísla pochádzajú z dvoch zverejnených zhrnutí, ktoré sa navzájom zhodujú. Zverejnené dvojice správ sa dajú ľahko overiť, preto by sa chyba v praktických výsledkoch rýchlo ukázala.

## Čo to znamená pre vašu firmu

Pre túto štúdiu nemusíte vo svojich systémoch meniť SHA-512 ani SHA-256. Certifikáty, podpísané aktualizácie a kontroly súborov, ktoré ich používajú, zostávajú platné.

Je to však dobrá príležitosť vyhľadať staršie funkcie. Prezrite kód, zálohovacie skripty a prepojenia s partnermi a zistite, kde sa ešte používa MD5 alebo SHA-1. Nahraďte ich všade, kde majú chrániť pred úmyselnou zmenou.

Heslá sú samostatná téma. Obyčajný hash SHA-512 sa na ich ukladanie nehodí, pretože sa počíta príliš rýchlo a to pomáha útočníkovi pri hádaní. Použite funkciu určenú pre heslá, napríklad Argon2 alebo bcrypt.

Zdroje: [IACR ePrint 2026/3595](https://eprint.iacr.org/2026/3595), [MLQ.ai](https://mlq.ai/news/tsinghua-researchers-achieve-first-practical-37-and-38-step-collision-attacks-on-sha-512/), [Newzino](https://newzino.com/story/new-collision-attacks-on-sha-512-37-and-38-step-practical-collisions-2c0b33)
