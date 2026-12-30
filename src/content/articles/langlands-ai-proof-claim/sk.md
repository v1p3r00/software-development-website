---
title: "Anonymný používateľ GitHubu tvrdí, že s pomocou AI dokázal kľúčovú časť Langlandsovho programu"
description: "Zverejnený kód má viac ako 18 miliónov riadkov. Matematik z MIT ho preveruje a chybu zatiaľ nenašiel, dôkaz však stále nikto nepotvrdil."
cover: "/images/library/lib-ai-neural-2/cover.webp"
coverAlt: "Rady superpočítača v zariadení NASA"
coverCredit: "Foto: Trower, NASA / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Columbia_Supercomputer_-_NASA_Advanced_Supercomputing_Facility.jpg"
tags: [it-správy, ai, science]
date: 2026-12-30 07:42
image: /articles/langlands-ai-proof-claim/share-sk.jpg
---

Anonymný autor zverejnil na GitHube prácu, ktorá má byť dôkazom veľkej časti Langlandsovho programu, jedného z najväčších otvorených projektov matematiky. Práca je dostupná pod účtom „constantterm“ a podľa správ vznikla s pomocou AI. Weby SiliconANGLE a The Decoder o nej informovali 29. decembra 2026. Správnosť dôkazu zatiaľ nikto nepotvrdil.

## Čo autor tvrdí

Langlandsov program je súbor hypotéz, teda tvrdení, ktoré matematici považujú za pravdivé, ale ešte ich nedokázali. Kanadský matematik Robert Langlands ho prvýkrát opísal v liste Andrému Weilovi v roku 1967. Často sa označuje za veľkú zjednotenú teóriu matematiky, pretože spája dve vzdialené oblasti: skúmanie celých čísel a skúmanie vysoko symetrických funkcií.

Zverejnený kód má dokazovať takzvanú reciprocitu pre široký okruh prípadov, odborne pre grupy GL(n) nad číselnými poľami. Doteraz boli vyriešené len niektoré prípady. Prvý z nich, GL(1), bol uzavretý v prvej polovici 20. storočia. Časť prípadu GL(2) dokázal Andrew Wiles a opiera sa o ňu aj dôkaz Veľkej Fermatovej vety z roku 1995.

Medzi výsledkami repozitár uvádza aj ďalšie slávne tvrdenia, napríklad zovšeobecnenú Riemannovu hypotézu pre tie isté grupy.

## Čo je overené

Dôkaz je napísaný v jazyku Lean, v ktorom počítač dokáže skontrolovať každý logický krok. Má viac ako 18 miliónov riadkov a exportované dáta zaberajú 99,7 gigabajtu.

Matematik Andrew Sutherland z MIT robí nezávislé kontroly a zverejňuje ich výsledky. Podľa SiliconANGLE do rána 29. decembra prešlo päť z ôsmich kontrol, jedna ešte bežala a dve nepriniesli verdikt. Pri týchto dvoch bol súbor pre jeden z kontrolných programov príliš veľký. Sutherland pri práci používa nástroj AI Claude Code a zatiaľ nenachádza nič, čo by dôkaz vyvracalo.

Kontrola má však dôležité obmedzenie. Počítač potvrdí, že kroky na seba logicky nadväzujú. Či tvrdenia v kóde naozaj znamenajú to, čo naznačujú ich názvy, je podľa Sutherlanda samostatná otázka. Odpoveď si vyžaduje, aby definície prečítali ľudia.

## Čo hovoria matematici

Hector Pasten z Pápežskej katolíckej univerzity v Čile pre Scientific American hovorí, že platný dôkaz by teórii čísel otvoril množstvo nových objektov na skúmanie. Odborníci podľa neho považovali takýto výsledok za veľmi vzdialený.

## Kto za tým stojí

Pod prácou je podpísaný iba anonym. Na sociálnych sieťach sa objavujú dohady o mene, podľa The Decoder však dostupné stopy autorstvo sotva dokazujú. K práci sa zatiaľ nikto neprihlásil.

## Čo to znamená pre vás

Titulky o vyriešenom probléme berte s rezervou, kým odborníci neprečítajú definície a hlavnú vetu. Prípad je poučný aj pre každého, kto používa AI na programovanie alebo výpočty. Automatická kontrola ukáže, že práca dodržiava vlastné pravidlá. Či rieši správnu úlohu, musí stále posúdiť človek.

Zdroj: [SiliconANGLE](https://siliconangle.com/2026/12/29/ai-assisted-proof-claims-to-settle-part-of-maths-grand-unified-theory-the-langlands-program/), [The Decoder](https://the-decoder.com/someone-may-have-proved-part-of-the-grand-unified-theory-of-mathematics-with-ai/)
