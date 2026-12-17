---
title: "Zmrazovanie Debianu 14 „Forky“ sa začne 15. marca 2027"
description: "Tím vydaní Debianu určil termíny zmrazenia pre Forky: prechody a toolchain 15. marca, soft 15. apríla, hard 15. mája. Vydanie sa čaká koncom roka 2027."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Nálepky a odznaky o Linuxe a slobodnom softvéri na stole"
coverCredit: "Foto: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-správy, linux, distribúcie]
date: 2026-12-17 07:20
image: /articles/debian-14-freeze-dates/share-sk.jpg
---

Tím vydaní Debianu zverejnil harmonogram zmrazovania pre Debian 14 s kódovým označením „Forky“. Prvé zmrazenie, ktoré sa týka prechodov a toolchainu, sa začne 15. marca 2027. Termíny v mene tímu vydaní oznámil Emilio Pozuelo Monfort v [konferencii debian-devel-announce](https://lists.debian.org/debian-devel-announce/2026/12/msg00005.html), [Phoronix](https://www.phoronix.com/news/Debian-14-Freeze-Dates) o nich informoval v utorok 15. decembra.

## Harmonogram

Zmrazenie je fáza vývojového cyklu Debianu, keď testovacia vetva prestáva prijímať väčšinu zmien, aby sa dala stabilizovať na stabilné vydanie. Kroky sa postupne sprísňujú:

- **15. marca 2027:** zmrazenie prechodov a toolchainu. Končia veľké prechody knižníc a menia sa už ani prekladače a nástroje na zostavovanie.
- **15. apríla 2027:** soft freeze. Nové balíky a veľké zmeny sa dostanú dnu oveľa ťažšie.
- **15. mája 2027:** hard freeze pre kľúčové balíky a balíky bez pokrytia testami autopkgtest.
- **Úplné zmrazenie:** termín zatiaľ nie je určený.

Tím vydaní dátum vydania neuvádza. Ten závisí od počtu kritických chýb, ktoré zostanú počas zmrazenia. Podľa Phoronixu by mal Debian 14.0 vyjsť niekedy v druhej polovici roka 2027.

## Rovnaký postup ako pri trixie

Tím sa inšpiruje predchádzajúcim vydaním: „We're going to follow trixie's schedule a bit, and hope that this time we can release sooner.“ Chce teda zhruba nasledovať harmonogram trixie a dúfa, že tentoraz systém vydá skôr. Debian 13 „trixie“ v roku 2025 prešiel rovnakými krokmi zmrazenia v polovici marca, apríla a mája a vyšiel 9. augusta 2025. Rýchlejšie vydanie by znamenalo kratší čas medzi hard freeze a stabilným vydaním.

Debian zvyčajne vydáva novú stabilnú verziu približne každé dva roky. Forky je testovacou vetvou odvtedy, ako sa trixie stal stabilným. Informácie o vydaní zhromažďuje [stránka Debianu o Forky](https://www.debian.org/releases/forky/).

## Čo sa mení pre vývojárov a používateľov

Pre správcov balíkov Debianu sú tieto dátumy praktickým termínom. Prechody knižníc, ktoré sa nedokončia do 15. marca, budú potrebovať osobitné schválenie alebo počkajú na ďalší cyklus. Nové upstream verzie, ktoré majú byť vo Forky, sa musia dostať dnu výrazne pred aprílovým soft freeze. Na balíky bez automatických testov sa od mája vzťahujú prísnejšie pravidlá, preto sa oplatí pridať im testy autopkgtest už teraz.

Používatelia testovacej vetvy Debianu uvidia od jari 2027 menej veľkých aktualizácií a viac opráv chýb.

## Čo to znamená pre vašu firmu

- Ak prevádzkujete servery s Debianom 13, máte čas. Debian 13 je naďalej podporovaný, no na druhú polovicu roka 2027 si naplánujte testovacie prostredie s Forky.
- Výrobcovia softvéru, ktorí dodávajú balíky pre Debian, by mali testovať na Forky pred aprílovým soft freeze, aby sa problémy dali ešte opraviť v distribúcii.
- Zmrazenie toolchainu od marca zafixuje verzie prekladačov a nástrojov na zostavovanie a ďalšie zmrazenia aj väčšinu ostatných balíkov, takže čoskoro bude jasné, s akými verziami Debian 14 príde.

Zdroj: [Phoronix](https://www.phoronix.com/news/Debian-14-Freeze-Dates), [Debian konferencia](https://lists.debian.org/debian-devel-announce/2026/12/msg00005.html), [Debian](https://www.debian.org/releases/forky/)
