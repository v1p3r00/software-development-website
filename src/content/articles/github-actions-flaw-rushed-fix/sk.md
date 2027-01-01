---
title: "GitHub narýchlo opravil chybu, ktorá mohla ohroziť procesy v službe Actions"
description: "Núdzová oprava 30. decembra na niekoľko hodín spomalila automatické úlohy. Používatelia podľa GitHubu nemusia nič robiť, podrobnosti chýbajú."
cover: "/images/library/lib-code-screen/cover.webp"
coverAlt: "Programový kód na monitore počítača"
coverCredit: "Foto: Markus Spiske markusspiske / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg"
tags: [it-správy, security, programming]
date: 2027-01-01 07:45
image: /articles/github-actions-flaw-rushed-fix/share-sk.jpg
---

GitHub 30. decembra 2026 oznámil, že urýchlene opravil bezpečnostný problém, ktorý mohol útočníkom umožniť ovládnuť niektoré procesy v GitHub Actions. Oprava znížila dostupnosť služby a automatické úlohy sa niekoľko hodín spúšťali s oneskorením. Podľa firmy je oprava hotová a služba opäť funguje normálne.

GitHub nevysvetlil, o akú chybu išlo. Uvádza, že zákazníci nemusia nič robiť.

[Vyjadrenie technologického riaditeľa GitHubu Vladimira Fedorova na X](https://x.com/Vlad_GitHub/status/2138433630821396500)

## Čo GitHub oznámil

Technologický riaditeľ Vladimir Fedorov opísal udalosti v príspevku na X. GitHub sa podľa neho o probléme dozvedel predchádzajúcu noc a okamžite začal chrániť zákazníkov. Chyba bola v riadiacej vrstve, teda v časti systému, ktorá úlohy organizuje a prideľuje.

Fedorov sa za obmedzenia ospravedlnil. Za najbezpečnejší postup v takom prípade považuje okamžite problém izolovať a nasadiť opravu, aj keď to spôsobí výpadky.

Firma sľubuje podrobnú správu, termín však neurčila. Ak sa práca predĺži, môže najskôr zverejniť čiastočné informácie.

## Niekoľko hodín oneskorení

Stavová stránka GitHubu uvádza za 30. december dva incidenty. Dlhší sa týkal oneskoreného spúšťania úloh Actions. Časy sú v UTC, slovenský čas je o hodinu viac:

- **20:05:** GitHub oznamuje, že preveruje znížený výkon.
- **20:53:** po vlastných a väčších spúšťačoch (runneroch) meškajú aj štandardné. Príčinou sú nahromadené udalosti o aktualizácii spúšťačov.
- **21:27:** príčina je známa a začína sa nasadzovať zmiernenie.
- **23:38:** rad sa skracuje a úlohy sa spúšťajú rýchlejšie.
- **00:19 dňa 31. decembra:** incident je označený za vyriešený.

Podľa stavovej stránky zvýšilo počet udalostí skoršie zmierňujúce opatrenie a systém ich nestíhal spracovať. Zdroj nadbytočných udalostí vypli o 19:36. Stránka sľubuje aj analýzu pôvodnej príčiny.

## Prečo je Actions citlivý cieľ

GitHub Actions automaticky spúšťa úlohy, keď sa v úložisku kódu niečo stane. Dokáže otestovať zmenu, zostaviť aplikáciu a zverejniť ju na serveri. Procesy preto často obsahujú prístupové kľúče ku cloudovým účtom, registrom balíkov a ostrým systémom.

Pre útočníkov je to lákavé. Kto proces ovládne, môže kľúče ukradnúť alebo vložiť kód do softvéru, ktorý si neskôr nainštalujú iní. Odborníci to nazývajú útok na dodávateľský reťazec.

## Čo ešte nie je známe

Viaceré dôležité podrobnosti chýbajú. GitHub neuviedol:

- či niekto chybu pred opravou zneužil
- koľkých procesov alebo zákazníkov sa mohla týkať
- kto problém našiel
- aký typ procesov bol ohrozený

V zverejnených správach nie je ani číslo CVE, ani hodnotenie závažnosti. Do vydania úplnej správy sú tvrdenia o príčine iba dohadmi.

## Čo to znamená pre vašu firmu

Ak vám web alebo aplikáciu vytvára vývojár či agentúra, je dosť pravdepodobné, že používajú GitHub Actions alebo podobnú službu. GitHub od vás nič nežiada, udalosť je však dobrým dôvodom na krátku kontrolu.

- **Pozrite si úlohy z 30. decembra.** Overte, či niektoré nasadenie nezlyhalo alebo sa vôbec nespustilo, a podľa potreby ho zopakujte.
- **Skontrolujte tajné kľúče.** Vymažte tie, ktoré žiadny proces nepoužíva. Dlhodobé kľúče nahraďte krátkodobými, ak to váš cloud podporuje.
- **Obmedzte oprávnenia.** Proces, ktorý iba testuje, nepotrebuje právo zapisovať do úložiska.
- **Ukotvite verzie cudzích akcií.** Odkazujte na presný commit, aby nikto nemohol nepozorovane zmeniť ich obsah.
- **Majte aj ručný postup.** Zapíšte si, ako zverejniť naliehavú opravu, keď automatizácia nefunguje.

Sledujte aj správu GitHubu. Ak pomenuje konkrétne procesy alebo rizikové obdobie, porovnajte ich s vlastnými záznamami a vymeňte kľúče, ktoré mohli uniknúť.

Zdroj: [The Hacker News](https://thehackernews.com/2026/12/github-rushes-to-fix-flaw-that-could.html), [GitHub Status](https://www.githubstatus.com/incidents/7tc25rmr251l)
