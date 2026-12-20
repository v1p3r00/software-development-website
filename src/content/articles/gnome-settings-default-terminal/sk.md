---
title: "Nastavenia GNOME dostávajú možnosť vybrať predvolený terminál"
description: "Do Nastavení GNOME pribudla podpora špecifikácie Terminal Intent, takže používateľ si môže zvoliť, ktorý terminál sa otvorí pri spúšťaní aplikácií."
cover: "/images/library/lib-keyboard-programmer/cover.webp"
coverAlt: "Klasická mechanická klávesnica IBM Model M"
coverCredit: "Foto: Wilfredo Rodríguez (Wilfredor) / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:IBM_Model_M_Spanish_layout_Keyboard.jpg"
tags: [it-správy, linux, open source, gnome]
date: 2026-12-20 07:04
image: /articles/gnome-settings-default-terminal/share-sk.jpg
---

Do Nastavení GNOME, ovládacieho panela desktopového prostredia GNOME, pribudla podpora špecifikácie Terminal Intent. Vďaka tejto zmene si používatelia môžu zvoliť, ktorý emulátor terminálu systém použije pri spúšťaní terminálových aplikácií, informoval 19. decembra Phoronix s odkazom na 278. vydanie newslettera This Week in GNOME. Odstraňuje sa tým dlhoročná medzera v nastaveniach predvolených aplikácií.

## Nastavenie, ktoré roky chýbalo

GNOME už dlho umožňuje vybrať predvolený prehliadač, e-mailového klienta či prehliadač obrázkov v časti Nastavenia, Aplikácie, Predvolené aplikácie. Terminál v zozname nebol. Ako v septembri vysvetlil portál OMG! Ubuntu, desktopové prostredia dnes hľadajú kandidátov na predvolené aplikácie podľa MIME typov a obslužných programov URI schém, ktoré aplikácie deklarujú vo svojich súboroch .desktop. Prehliadač deklaruje, že spracúva webové odkazy, prehliadač obrázkov zase, že otvára obrázky. Emulátory terminálu nespracúvajú ani jedno, takže panel nastavení nemal čo zobraziť.

Kto si teda nainštaloval iný terminál, napríklad niektorú z mnohých aplikácií tretích strán pre Linux, nemal jednoduchý grafický spôsob, ako ho nastaviť ako predvolený. Pri spustení programu pre príkazový riadok z mriežky aplikácií alebo zo správcu súborov sa stále otvoril terminál, s ktorým počítalo prostredie. Používatelia o riešenie roky žiadajú v systémoch na hlásenie chýb a na fórach GNOME.

## Ako fungujú intenty

Nové riešenie stojí na aplikačných intentoch, navrhovanej špecifikácii freedesktop. OMG! Ubuntu to vysvetľuje tak, že kým MIME typy opisujú dáta, navrhované intenty deklarujú schopnosti. Aplikácia teda neuvádza, aké typy súborov otvára, ale že dokáže fungovať ako terminál. Panel nastavení potom môže zobraziť všetky aplikácie s touto schopnosťou a používateľ si vyberie.

Podľa Phoronixu súvisí špecifikácia Terminal Intent s Flatpakom a rešpektujú ju vývojári GNOME aj KDE. To je dôležité, pretože pri spoločnej špecifikácii stačí, aby terminálová aplikácia svoju schopnosť deklarovala raz, a rozpoznajú ju rôzne desktopové prostredia. Rovnaký mechanizmus sa navrhuje aj pre iné typy aplikácií, napríklad správcov súborov a kalkulačky.

Prvú ukážku funkcie priniesol v septembri príspevok vývojára GNOME Ignacyho Kuchcińského na Mastodone. OMG! Ubuntu vtedy písal, že do GNOME 51 sa ešte nedostane, no GNOME 52, ktorý vyjde budúci rok, ju môže obsahovať. Portál vymenoval aj zostávajúce kroky: špecifikáciu treba zverejniť, knižnica GLib sa musí naučiť deklarácie čítať a vývojári aplikácií ich musia doplniť. Podľa portálu sa predchádzajúce pokusy o riešenie zasekli alebo si vyžiadali nový prístup.

## Čo bude ďalej

Keďže zmena v Nastaveniach je už začlenená do kódu, možnosť sa k používateľom dostane s niektorým budúcim vydaním GNOME, Phoronix však verziu neuvádza. Aby mala voľba zmysel, musia nový intent deklarovať aj terminálové aplikácie, takže zoznam dostupných terminálov bude závisieť od toho, ako rýchlo ho vývojári prijmú. Distribúcie funkciu získajú pri prechode na vydanie GNOME, ktoré ju obsahuje.

## Čo to znamená pre vás

Ak používate GNOME a uprednostňujete iný terminál, než aký dodáva vaša distribúcia, budete si ho môcť v Nastaveniach nastaviť ako predvolený rovnako ako prehliadač. Kým nové vydanie nedorazí do vašej distribúcie, platia staré obchádzky. Vývojári emulátorov terminálu by mali zvážiť doplnenie deklarácie Terminal Intent, aby sa ich aplikácie objavili v novom zozname v GNOME aj KDE.

Zdroj: [Phoronix](https://www.phoronix.com/news/GNOME-Settings-Default-Terminal), [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/09/default-terminal-gnome-settings)
