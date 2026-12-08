---
title: "Launchpad umožňuje viazať prístup k API na kľúč FIDO2"
description: "Ukradnutý prihlasovací token je bez USB bezpečnostného kľúča nepoužiteľný."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Tenký notebook s pracovnou plochou Linux Mint"
coverCredit: "Foto: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-správy, linux, bezpečnosť]
date: 2026-11-03 19:15
---

Launchpad, platforma na hosťovanie kódu a zostavovanie balíkov, ktorú Canonical prevádzkuje pre Ubuntu, teraz umožňuje vývojárom naviazať prístup k API na USB bezpečnostný kľúč FIDO2. S novými tokenmi viazanými na hardvér je ukradnutý prihlasovací token bez fyzického kľúča takmer nepoužiteľný. O zmene informoval web OMG! Ubuntu 3. novembra 2026 v článku s podpisom Joey Sneddon.

## Problém s uloženými tokenmi

Mnohí vývojári Ubuntu pracujú s Launchpadom cez nástroje príkazového riadka, napríklad `lp-shell` a `ubuntu-archive-tools`. Tieto nástroje sa prihlasujú uloženým tokenom API, ktorý je zvyčajne v textovom súbore alebo v kľúčenke desktopu. Ktokoľvek ho získa, vrátane malvéru v počítači vývojára, môže konať v mene vývojára so všetkými oprávneniami tokenu.

Pre väčšinu používateľov je to obmedzené riziko. Podľa príspevku v konferencii ubuntu-devel, ktorým funkciu ohlásil Jürgen Gmach (Canonical), je to pre väčšinu ľudí prijateľné riziko. Hlavní vývojári distribúcie, inžinieri a tí, čo nahrávajú balíky, sú v inej situácii. Môžu stratiť oveľa viac a podľa článku ich prístup z nich môže urobiť lákavý cieľ pre útočníkov.

## Ako nové tokeny fungujú

Pri novej možnosti nahrádza uložený token dlhodobé obnovovacie oprávnenie OAuth. Samo osebe nedokáže takmer nič. Na prihlásenie musí vývojár pripojiť bezpečnostný kľúč, dotknúť sa ho a zadať jeho PIN. Launchpad potom vydá krátkodobý token na bežné požiadavky API.

Ak počas prihlásenia vývojára beží malvér, môže použiť aktuálny krátkodobý token, kým nevyprší. Nový si však vyžiadať nemôže, pretože na to treba opäť kľúč a PIN. Okno na zneužitie sa tak zmenšuje z celej doby existencie súboru s tokenom na životnosť jedného krátkeho tokenu.

## Požiadavky a obmedzenia

Funkcia potrebuje:

- USB bezpečnostný kľúč s podporou FIDO2
- balík `python3-fido2` v počítači vývojára

Kľúče NFC a prístupové kľúče (passkeys) uložené v telefóne alebo notebooku zatiaľ podporované nie sú. Návod na nastavenie je v dokumentácii launchpadlib.

## Prečo je to dôležité

Útoky na dodávateľské reťazce open-source softvéru často začínajú ukradnutými prihlasovacími údajmi vývojárov. Kompromitovaný účet na nahrávanie balíkov vo veľkej distribúcii, akou je Ubuntu, by mohol poslať škodlivé balíky do miliónov počítačov. Naviazanie prístupu k API na hardvérový kľúč nezastaví každý útok, ale výrazne znižuje hodnotu ukradnutých tokenov a vývojárom s najväčším prístupom dáva jednoduchý spôsob, ako ho chrániť.

Písali o tom aj [dokumentácia launchpadlib](https://documentation.ubuntu.com/launchpadlib/hardware-tokens.html).

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/11/launchpad-fido2-hardware-tokens), 3. novembra 2026
