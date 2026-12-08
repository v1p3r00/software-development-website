---
title: "Bazzite vydal rýchlu aktualizáciu kvôli Fortnite a Easy Anti-Cheat v2"
description: "Herná distribúcia zlepšila podporu Linuxovej bety Fortnite."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Tenký notebook s pracovnou plochou Linux Mint"
coverCredit: "Foto: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-správy, linux, hry, distribúcie]
date: 2026-12-04 15:45
---

Bazzite, linuxová distribúcia projektu Universal Blue zameraná na hry, vydala 3. decembra 2026 rýchlu aktualizáciu, aby mohlo Fortnite spustiť viac hráčov. Vydanie s názvom The Fortnite Update pripravuje systémy na linuxovú betu Easy Anti-Cheat vo verzii 2. O vydaní informoval 4. decembra GamingOnLinux v článku s podpisom Liam Squires-Hand.

## Pozadie

Fortnite vyšiel na Linuxe ako beta, ako už skôr informoval GamingOnLinux, na SteamOS však zatiaľ nie. Hra používa Easy Anti-Cheat od Epicu, ktorého nová linuxová verzia má prísnejšie požiadavky na systém. Jeden z komentujúcich pod článkom poznamenáva, že je dobrovoľný a vyžaduje TPM a Secure Boot.

## Čo aktualizácia mení

Hlavná zmena sa týka príkazu `ujust check-anticheat`. Ten teraz kontroluje finálne požiadavky bety Easy Anti-Cheat Linux v2 a pomocou prepínačov `--set-kargs` a `--unset-kargs` vie potrebné parametre jadra pridať alebo odobrať. Rovnaká kontrola je aj v Bazzite Portal.

Vydanie opravuje maximálny jas na Legion Go 2 a ASUS Ally X20 s jadrom 7.3.x, aktualizuje ovládač Nvidia na najnovšiu verziu a prináša drobné opravy AMD HDMI v jadre 7.3.6 aj všeobecné aktualizácie balíkov.

Tím Bazzite zatiaľ odporúča Epic Games Launcher vo forme AppImage. Podľa GamingOnLinux môžu mať niektoré prenosné konzoly ešte problémy kvôli režimu kernel lockdown, kým sa pracuje na oprave. Ďalšie vydanie má priniesť Mesa 26.3.2.

## Čo sa inštaluje a čo nie

Vývojár Bazzite KyleGospo v komentároch reaguje na častú obavu a uvádza, že Bazzite EAC v nijakej podobe neinštaluje. Fortnite si podľa KyleGospo nainštaluje anticheat sám pri prvom spustení a vypýta si heslo. Jadro Bazzite nebolo treba meniť, pretože distribúcia podporuje Secure Boot od prvého vydania.

Aktualizácia ukazuje, koľko práce dnes linuxové distribúcie venujú tomu, aby splnili požiadavky veľkých hier pre viacerých hráčov. Práve anticheat softvér bol dlho hlavným dôvodom, prečo populárne súťažné hry na Linuxe nebežali.

Písali o tom aj [Universal Blue fórum](https://universal-blue.discourse.group/t/the-fortnite-update-bazzite-december-3rd-update/12831).

Zdroj: [GamingOnLinux](https://www.gamingonlinux.com/2026/12/bazzite-linux-gets-a-quick-fortnite-update-release-to-support-easy-anti-cheat-v2/), 4. decembra 2026
