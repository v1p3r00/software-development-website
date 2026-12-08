---
title: "Firefox 160 pridáva plávajúce mini okno"
description: "Beta funkcia drží kartu alebo časť stránky v okne vždy navrchu."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Obrazovka notebooku s terminálom, v ktorom beží aktualizácia Linuxu"
coverCredit: "Foto: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-správy, linux, open source, web]
date: 2026-11-10 02:15
---

Mozilla vydala Firefox 160, ktorý v testovacej verzii prináša Mini Window, plávajúci režim, ktorý drží celú kartu alebo len časť stránky stále nad ostatnými oknami. O vydaní informoval web OMG! Ubuntu 9. novembra 2026 v článku s podpisom Joey Sneddon.

## Mini Window

Mini Window je označené ako beta a Mozilla žiada o spätnú väzbu. Pre celú kartu stačí na ňu kliknúť pravým tlačidlom, otvoriť Move Tab a zvoliť Move to Mini Window. Z karty sa stane malé okno s meniteľnou veľkosťou, ktoré je vždy navrchu, s adresným riadkom a navigačnými tlačidlami, ktoré sa automaticky skrývajú. Dá sa pridať aj tlačidlo na panel nástrojov. Nezvyčajnejšou možnosťou je vytiahnuť len časť stránky: pravé tlačidlo, Move Section to Mini Window a nakresliť rámček okolo oblasti. Podľa Mozilly je funkcia užitočná pri práci na viacerých veciach naraz, keď treba mať na očiach niekoľko zdrojov informácií, napríklad živé skóre, chat alebo referenčnú stránku pri práci v inej aplikácii.

## Ďalšie zmeny

Okná obrazu v obraze dostali tlačidlo rýchlosti prehrávania od 0,25x do 2x, zobrazené pri dostatočne veľkom okne. Adresný riadok ponúka pre obyčajný text "Paste and Search" a pre webové adresy ponecháva "Paste and Go". Položky histórie sa dajú z bočného panela pretiahnuť na lištu kariet. Firefox pridáva podporu videa Matroska (MKV) so zvukom FLAC, MP3 alebo PCM a prepis reči na text v reálnom čase cez SpeechRecognition Web Speech API. Stránkam sa dá zakázať pýtať sa na obsluhu odkazov mailto a podobných. Na macOS beží WebGL teraz na Apple Metal API.

Opravy zlepšujú kontrast medzi doménou a zvyškom adresy, výber textu a umiestnenie kurzora na dotykových obrazovkách a zamŕzanie pri prihlasovaní na firemné intranetové stránky s NTLM alebo Kerberos. Ako zvyčajne vydanie obsahuje sériu bezpečnostných opráv uvedených v upozornení mfsa2026-125.

## Na Linuxe

Vlastné binárne zostavy Firefoxu sa aktualizujú automaticky. Používatelia Ubuntu dostanú aktualizáciu na pozadí zo Snap Store a ostatné distribúcie ju doručia cez svoje bežné repozitáre.

## Prečo na tom záleží

Plávajúce okná sa v prehliadačoch doteraz obmedzovali najmä na video. Možnosť nechať navrchu akúkoľvek časť stránky je malá, ale praktická novinka pre ľudí pracujúcich vo viacerých aplikáciách.

Písali o tom aj [bezpečnostné upozornenie Mozilly](https://www.mozilla.org/en-GB/security/advisories/mfsa2026-125/).

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/11/firefox-160-released-mini-window), 10. novembra 2026
