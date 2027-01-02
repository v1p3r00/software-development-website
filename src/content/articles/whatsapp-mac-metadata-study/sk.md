---
title: "WhatsApp pre Mac môže o jednom chate zaznamenať 198 údajov, tvrdia výskumníci"
description: "Symbolic Software nenašiel chybu v šifrovaní správ. Kritizuje zber metadát, nevedel však overiť, koľko z nich sa naozaj dostane k WhatsAppu."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Sieťové káble zapojené do prepínača"
coverCredit: "Foto: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-správy, security, privacy]
date: 2027-01-02 07:12
image: /articles/whatsapp-mac-metadata-study/share-sk.jpg
---

WhatsApp pre Mac obsahuje kód, ktorý dokáže zostaviť podrobný záznam o vašom vzťahu s iným človekom bez toho, aby čítal správy. Tvrdí to analýza firmy Symbolic Software. Parížska konzultačná spoločnosť pre kryptografiu rozobrala verziu 27.1.19 a výsledky zverejnila 30. decembra 2026. Jeden analytický záznam má pre jedinú konverzáciu 198 polí.

Obsah správ zostáva chránený. Autori píšu, že v koncovom šifrovaní WhatsAppu nenašli žiadnu trhlinu. Ich kritika sa týka metadát, teda informácií o tom, kto písal, kedy a ako často.

## Čo môže aplikácia zaznamenať

Podľa analýzy kód pracuje okrem iného s týmito údajmi:

- koľko správ ste si v chate poslali a prečítali
- ako často ste otvorili profil druhého človeka a či ho máte v kontaktoch
- ako rýchlo v priemere odpovedáte
- že ste začali písať a text ste zmazali, bez samotných slov
- hlasitosť, hluk v pozadí a pauzy v hlasových správach
- pokusy o snímku obrazovky pri médiách na jedno zobrazenie
- koľko máte zamknutých chatov a ako často otvárate ich priečinok
- zmeškané, odmietnuté a spojené hovory

Chaty majú zakódovaný identifikátor, ktorý sa mení každý mesiac. Rovnaký identifikátor môže mať sedem rôznych hlásení, teoreticky sa teda dajú prepojiť. To, že by to WhatsApp robil, výskumníci nepozorovali.

## Čo štúdia nedokazuje

Výskumníci spúšťali časti kódu s vymyslenými údajmi. Vidno z toho, čo by záznam obsahoval. Nevidno, čo servery WhatsAppu naozaj dostávajú, a pri viacerých udalostiach autori priznávajú, že to overiť nedokázali. Nenašli ani dôkaz, že by sa jednotlivé riadky miestnej histórie kontaktov nahrávali na server.

Spravodajský web Sulat upozorňuje na ďalší dôležitý detail. Záznam so 198 poľami závisí od prepínača v kóde, ktorý je predvolene vypnutý. Nie je jasné, kto ho môže zmeniť ani či ho má niekto zapnutý. V ponukách aplikácie sa nenachádza.

Štúdia sa týka iba aplikácie pre Mac. Netvrdí, že verzia pre iPhone alebo Android funguje rovnako. Samotný Symbolic Software predáva bezpečnostné audity.

## Čo na to WhatsApp

Sulat nenašiel verejnú reakciu WhatsAppu ani Mety na analýzu. Nenašli sme ju ani my.

Zásady ochrany súkromia uvádzajú, že WhatsApp zbiera informácie o tom, ako komunikujete s ostatnými, vrátane času, frekvencie a trvania. Návštevy profilov, zmazané koncepty ani hluk v pozadí podľa Sulatu nespomínajú. Pomocník WhatsAppu zároveň píše, že záznamy o tom, kto komu píše, neuchováva pre všetkých.

Zrozumiteľné informovanie bolo pre WhatsApp problémom už v minulosti. Írsky úrad na ochranu údajov mu v roku 2021 uložil pokutu 225 miliónov eur za to, ako vysvetľoval používanie údajov.

## Čo to znamená pre vašu firmu

Mnohé menšie firmy komunikujú so zákazníkmi cez WhatsApp, často z počítača. Šifrovanie chráni to, čo píšete. Neskryje, že ste s niekým v kontakte, a už to môže byť citlivé pre advokáta, lekára alebo personálne oddelenie.

- **Vypnite potvrdenia o prečítaní,** ak ich nepotrebujete. Aplikácia potom nemeria, ako dlho zostali správy neprečítané. Ani vy však neuvidíte potvrdenia od iných.
- **Nespoliehajte sa na to, že zamknuté chaty niečo skryjú pred WhatsAppom.** Chránia pred človekom, ktorý vezme vaše zariadenie do rúk.
- **Vyžiadajte si údaje o účte** v mobilnej aplikácii cez Nastavenia, Účet. Uvidíte časť toho, čo WhatsApp ukladá.
- **Pri citlivých kontaktoch zvážte Signal.** Podľa vlastných slov uchováva len dátum posledného pripojenia účtu.
- **Skontrolujte zálohy.** Koncové šifrovanie záloh na iCloude treba zapnúť ručne.

Zdroj: [Symbolic Software](https://symbolic.software/blog/2026-12-30-whatsapp/), [Sulat](https://news.sulat.com/2026/12/31/whatsapp-metadata-logging/)
