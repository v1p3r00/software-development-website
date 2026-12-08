---
title: "Windows 11 konečne povie, ktorá aplikácia bráni zmazaniu priečinka"
description: "V novej zostave Insider Prieskumník súborov pomenuje program, ktorý drží priečinok otvorený. Skončí sa hádanie, hľadanie v Správcovi úloh aj reštartovanie."
cover: "/images/library/lib-hw-laptop/cover.webp"
coverAlt: "Podsvietená klávesnica notebooku"
coverCredit: "Foto: Gre123gr / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Backlit_Laptop_Keyboard.jpg"
tags: [it-správy, softvér, windows]
date: 2026-12-08 07:24
---

Microsoft mení jedno z najotravnejších chybových hlásení vo Windows. V novej experimentálnej zostave Windows Insider Prieskumník súborov ukazuje názov aplikácie, ktorá bráni presunutiu, premenovaniu alebo zmazaniu priečinka. Zmena je uvedená v poznámkach k vydaniu zostavy Windows 11 26340.10147 a 7. decembra o nej informovali weby PC Gamer a Windows Latest.

## Starý problém

Kto používa Windows dlhšie, situáciu pozná. Chcete zmazať priečinok a Prieskumník to odmietne so všeobecným hlásením „Priečinok sa používa“, podľa ktorého je priečinok alebo súbor v ňom otvorený v inom programe. Ktorom, to však nepovie.

Používatelia doteraz hádali. Windows Latest opísal bežný postup: otvoriť Správcu úloh, zatvárať aplikácie jednu po druhej alebo jednoducho reštartovať počítač. Podľa PC Gamer môže naslepo ukončovanie úloh v Správcovi úloh dokonca zhodiť systém.

Samotné blokovanie má dobrý dôvod. Zmazanie súborov, ktoré ešte používa nejaká aplikácia, môže podľa PC Gamer poškodiť dáta. Bloky úložiska sa môžu označiť ako voľné a znova použiť, kým do nich pôvodná aplikácia ešte zapisuje, a vyhrá vždy posledný zápis.

## Čo sa mení

Podľa poznámok Microsoftu, ak sa akcia s priečinkom nedá dokončiť, pretože sa používa, Prieskumník súborov odteraz zobrazí názov aplikácie „vždy, keď je to možné“. Nové dialógové okno sa týka presunu, premenovania aj zmazania.

Slová „vždy, keď je to možné“ sú dôležité. Windows Latest vysvetlil, prečo bolo pomenovanie aplikácie tak dlho ťažké. Dlhoročný vývojár Microsoftu Raymond Chen v roku 2012 na blogu napísal, že Windows nesleduje, ktorý proces drží súbor otvorený: „nikto nesleduje, ktoré procesy vlastnia koľko odkazov“. Odkazy môžu pochádzať aj z ovládačov jadra alebo z procesov, ktoré už neexistujú.

Windows má na to dva nástroje. Rozhranie IFileIsInUse, ktoré pochádza ešte z Windows Vista, umožňuje aplikáciám oznámiť, že súbor používajú. Restart Manager zase sleduje, ktoré procesy držia súbory. Windows najprv skúsi IFileIsInUse a potom Restart Manager. Nie každá aplikácia IFileIsInUse podporuje a Restart Manager nie vždy vráti použiteľný názov, takže niektoré okná sa môžu stále objaviť bez neho.

## Kedy príde

Funkcia je v experimentálnej zostave, takže presný dátum nie je. Windows Latest očakáva, že sa ku všetkým používateľom Windows 11 dostane vo februári alebo marci 2027. Microsoft neuviedol, v ktorom vydaní ju nasadí.

## Čo to znamená pre vás

Bežným používateľom ušetrí čas aj nervy. Namiesto zatvárania všetkých aplikácií alebo reštartu stačí zatvoriť program uvedený v dialógovom okne a skúsiť to znova.

Pre IT podporu to môže znamenať menej požiadaviek kvôli priečinkom, ktoré „nejdú zmazať“. Kým funkcia nepríde, zostávajú zaužívané riešenia: zistiť systémovými nástrojmi, ktorý proces súbor drží, alebo reštartovať. Po nasadení sa niektoré návody pre helpdesk zjednodušia, hoci pre obmedzenie „vždy, keď je to možné“ sa nevyriešia všetky prípady.

Zdroj: [PC Gamer](https://www.pcgamer.com/hardware/windows-will-finally-point-the-finger-at-which-apps-getting-in-the-way-of-your-dead-folder-deleting-frenzy/), [Windows Latest](https://www.windowslatest.com/2026/12/07/every-time-file-explorer-refused-to-delete-a-folder-because-it-was-open-in-another-program-you-had-to-guess-which-one-or-reboot-and-windows-11-will-soon-name-the-app/)
