---
title: "Calibre 9.18 kontroluje chýbajúce popisy obrázkov v e-knihách"
description: "Editor upozorní na obrázky bez popisu a preskočené úrovne nadpisov. Pribudli aj zdroje voľných kníh."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Tenký notebook s pracovnou plochou Linux Mint"
coverCredit: "Foto: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-správy, linux, open source, aplikácie]
date: 2026-11-08 03:15
---

Calibre, bezplatný open-source správca e-kníh, vydal verziu 9.18 s nástrojmi na kontrolu a opravu problémov s prístupnosťou v e-knihách a tromi novými zdrojmi bezplatných kníh a odborných časopisov. O aktualizácii informoval web OMG! Ubuntu 8. novembra 2026 v článku s podpisom Joey Sneddon.

## Nástroje prístupnosti

V ponuke Tools, Accessibility teraz editor kníh v calibre nastavuje jazyk kníh aj jednotlivých súborov HTML, upravuje popisy obrázkov vrátane vložených grafík SVG a mení metadáta prístupnosti EPUB. Funkcia Check Book teraz označí aj problémy s prístupnosťou, napríklad obrázky bez popisu, preskočené úrovne nadpisov a prvky, ktoré majú epub:type, no nemajú zodpovedajúcu rolu ARIA. Mnohé z nich sa dajú opraviť automaticky.

Je to dôležité, pretože Európsky akt o prístupnosti, ktorý platí od júna 2025, vyžaduje, aby e-knihy predávané v EÚ spĺňali pravidlá prístupnosti. Malí vydavatelia a samovydavatelia, ktorí v calibre vytvárajú súbory EPUB, majú teraz bezplatné nástroje na kontrolu svojej práce.

## Nové zdroje

Funkcia Get Books v calibre pribrala tri zdroje: Standard Ebooks, ktorý vydáva starostlivo naformátované voľné diela, Directory of Open Access Books (DOAB) a Directory of Open Access Journals (DOAJ), ktoré zhromažďujú bezplatné odborné publikácie.

## Obsahový server a ďalšie zmeny

Vstavaný obsahový server, cez ktorý sa dá knižnica čítať z iných zariadení, pridáva synchronizáciu pozície čítania s aplikáciou KOReader, katalógy OPDS 2.0, streamovanie komiksov CBZ s čítaním sprava doľava pre mangu a fulltextové vyhľadávanie v knihách. Prehliadač môže obmedziť hľadanie na aktuálnu kapitolu, knižnica dostala nové filtre dátumu, sťahovanie hlasových modelov sa dá po prerušení obnoviť a nástroj príkazového riadka calibredb dostal príkazy pre poznámky a anotácie.

Opravy sa týkajú rozpoznávania čísel strán v PDF a veľkých obrázkov, konverzie TXT a RTF, chýb s poškodenými súbormi EPUB, pádu pri veľmi malých PDF a radenia zlúčených zvýraznení. Aktualizované boli recepty na sťahovanie správ z The Times, The Sunday Times, Financial Times, The Boston Globe a Hacker News.

## Inštalácia

Na Linuxe vývojári calibre odporúčajú vlastný inštalačný skript pre príkazový riadok, ktorý stiahne a nainštaluje program a vytvorí odkaz na ploche. Balíky na Flathube a v Snap existujú, podľa článku však žiadny nie je oficiálny, takže chyby v nich treba hlásiť ich správcom.

Písali o tom aj [calibre](https://calibre-ebook.com/download).

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/11/calibre-update-new-sources), 8. novembra 2026
