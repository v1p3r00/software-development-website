---
title: "Záplaty Wine umožňujú inštalovať novší Photoshop na Linux"
description: "Opravy sprevádzkujú inštalátor Creative Cloud."
cover: "/images/library/lib-creative-drawing-tablet/cover.webp"
coverAlt: "Ilustrátor kreslí na perovom displeji"
coverCredit: "Foto: David Revoy / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Penciling_on_Wacom_Cintiq_13HD_by_David_Revoy.jpg"
tags: [it-správy, kreatívne nástroje, grafika, Wine]
date: 2026-01-18 22:15
---

Súbor záplat pre Wine sprevádzkoval inštalátor Adobe Creative Cloud na Linuxe a s ním aj Photoshop. OMG! Ubuntu 18. januára 2026 informoval, že pod prezývkou PhialsBasement sa pomocou záplat podarilo cez Wine nainštalovať Photoshop 2021 aj Photoshop 2025. Wine je vrstva, ktorá spúšťa programy pre Windows na Linuxe.

## Prečo inštalátor nefungoval

Aplikácie Adobe bežia pod Wine s rôznym úspechom už roky, prekážkou bol však inštalátor. Podľa OMG! Ubuntu nefunguje od roku 2018, keď ho Adobe zmenil. Spolieha sa na vstavaný komponent Internet Explorera, ktorý Wine plne nepodporuje.

Neowin s odvolaním na poznámky k záplatám opísal dva hlavné problémy. Wine spracúval niektoré udalosti a identifikátory v JavaScripte inak, než inštalátor očakával, a tým sa prerušila jeho komunikácia so systémom. Záplaty prinútia Wine správať sa ako Internet Explorer 9. Druhým problémom bolo XML: inštalátor Adobe vytvára voľne formátované XML, ktoré Windows akceptuje, no knižnica libxml2, ktorú Wine na Linuxe používa, je prísna. Záplata obalí konkrétne údaje Adobe do sekcií CDATA, takže ich libxml2 prijme.

## Ako dobre to funguje

Podľa poznámok z dielne PhialsBasement beží Photoshop 2021 hladko, hoci presúvanie myšou zatiaľ celkom nefunguje, možno pre Wayland. Photoshop 2025 sa tiež dá nainštalovať, no podľa ďalších testov je s ním viac problémov.

## Zatiaľ nie vo Wine

Záplaty nie sú súčasťou Wine. Najprv prišli ako pull request do vetvy Wine od Valve na GitHube, z ktorej vychádza Proton, a v komentároch zaznel návrh poslať ich aj do hlavného projektu WineHQ, aby z nich mali úžitok všetci používatelia Wine. Kto ich chce vyskúšať, musí si zatiaľ Wine skompilovať zo zdrojového kódu so záplatami.

Práca je zverejnená v repozitári wine-photoshop-installers na GitHube.
Písali o tom aj: https://www.neowin.net/news/linux-closes-the-professional-gap-as-adobe-creative-cloud-installer-finally-runs-on-wine/

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/01/adobe-creative-cloud-linux-wine-patches), 18. januára 2026
