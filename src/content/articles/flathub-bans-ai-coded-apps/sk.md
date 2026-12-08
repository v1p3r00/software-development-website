---
title: "Flathub zakazuje aplikácie s kódom od AI"
description: "Zrelé a dobre udržiavané projekty majú výnimku."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Stolný počítač so systémom Ubuntu Linux"
coverCredit: "Foto: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-správy, linux, open source, AI]
date: 2026-06-01 20:15
---

Flathub, hlavný obchod s aplikáciami Flatpak pre Linux, zakázal nové aplikácie s kódom vytvoreným AI aj príspevky automatizované pomocou AI. OMG! Ubuntu 1. júna 2026 informoval, že podľa nových pravidiel nie sú povolené aplikácie obsahujúce kód, dokumentáciu alebo iný obsah vytvorený AI alebo s pomocou AI.

## Na čo sa pravidlo vzťahuje

Aplikácie sa na Flathub odosielajú cez pull requesty na GitHube. Podľa nových pravidiel nesmie byť žiadna časť tohto procesu automatizovaná pomocou AI. Patrí sem manifest opisujúci zostavenie aplikácie, metadáta, záplaty, zostavovacie skripty aj samotný pull request.

Existujú výnimky. Vyspelé a dobre udržiavané projekty môžu obsahovať kód vytvorený AI a používať nástroje AI pri príprave a spracovaní príspevkov. Pravidlo nie je retroaktívne, takže aplikácie, ktoré už na Flathube sú a vznikli s pomocou AI, sa ho netýkajú.

## Prečo Flathub zmenu urobil

Pravidlá za Flathub predstavuje príspevok na Mastodone (Bart Piotrowski), ktorý vysvetľuje aj dôvody. Ako dôvod sa v ňom uvádzajú zlé skúsenosti s nárokovačnými prispievateľmi. Podľa OMG! Ubuntu má pravidlo zastaviť nekvalitný „slop“, ktorý zahlcuje frontu dobrovoľných posudzovateľov, znížiť náklady na hosting a pomôcť používateľom nájsť kvalitný softvér. Flathub už na GitHube uzavrel viacero pull requestov so štítkom „AI Slop“.

V príspevku zazneli aj výhrady k pravidlu s poznámkou, že veľké jazykové modely sú nevyhnutné.

## Otázka výnimiek

Kľúčovou otázkou je, ako sa budú výnimky udeľovať. Podľa toho istého príspevku znaky ako zapojenie komunity, pravidelný rytmus vydaní a priebežná integrácia ukazujú, že projekt nie je jednorazový softvér narýchlo zlepený nástrojom AI. Autorský text OMG! Ubuntu, skeptický voči takzvaným vibe-coded aplikáciám, poznamenáva, že postup udeľovania výnimiek je zatiaľ nejasný.

## Čo to znamená

Flathub sa stal predvoleným zdrojom desktopových aplikácií pre mnohé linuxové distribúcie, takže jeho pravidlá majú váhu. Vývojári aplikácií vytvorených prevažne pomocou AI ich stále môžu šíriť inými kanálmi, napríklad cez Snap Store alebo vlastné weby. Krok zapadá do širšej debaty v open source o tom, ako zvládať rastúci počet príspevkov vytvorených AI, ktoré môžu zahltiť dobrovoľníkov, ktorí ich posudzujú.

[Príspevok na Mastodone](https://social.treehouse.systems/@barthalion/116657011366876079) vysvetľuje dôvody.

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/06/flathub-bans-ai-coded-apps), 1. júna 2026
