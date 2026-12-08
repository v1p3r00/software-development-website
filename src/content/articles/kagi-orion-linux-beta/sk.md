---
title: "Prehliadač Orion od Kagi je vo verejnej bete na Linuxe"
description: "Prehliadač zameraný na súkromie bol doteraz len na platformách Apple."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Stolný počítač so systémom Ubuntu Linux"
coverCredit: "Foto: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-správy, linux, prehliadače, súkromie]
date: 2026-03-16 05:15
---

Prehliadač Orion od Kagi sa na Linuxe dostal do verejnej bety. OMG! Ubuntu o tom informoval 16. marca 2026. Dovtedy boli linuxové zostavenia od januára dostupné len ako alfa pre platiacich predplatiteľov Orion+. Beta je teraz podľa slov Kagi otvorená „(takmer) pre každého" a dá sa stiahnuť zadarmo.

## Natívny prehliadač na WebKite

Orion stojí na WebKite, jadre prehliadača Safari, a nie na Chromiu či Firefoxe. Linuxová verzia je natívna aplikácia postavená na GTK4, libadwaita a WebKitGTK, takže zapadá do prostredia GNOME. OMG! Ubuntu ju prirovnal ku GNOME Web, známemu aj ako Epiphany, ktorý používa rovnaké jadro, no poznamenal, že Orion mieri na širší rozsah funkcií.

Kagi vo svojom bulletine napísala, že vie, ako veľmi mnohí čakali na možnosť vyskúšať prehliadač Orion na Linuxe.

## Ako ho získať

Beta sa dodáva ako Flatpak postavený na runtime GNOME 49. Odkaz na stiahnutie je v bulletine Orion for Linux od Kagi a v pripnutej správe v kanáli #orion-linux na Discord serveri Kagi. Na Ubuntu používatelia nainštalujú podporu Flatpaku príkazom sudo apt install flatpak a potom stiahnutý súbor. Prvá inštalácia stiahne asi 700 MB runtime, ktoré môžu zdieľať aj iné aplikácie Flatpak.

Beta sa sama neaktualizuje, takže každé nové zostavenie treba stiahnuť a nainštalovať ručne.

## Čo funguje a čo nie

V testoch OMG! Ubuntu na Ubuntu 24.04 LTS sa väčšina webov načítala a fungovala základná správa kariet, záložky a uložené heslá. Používatelia si môžu vybrať zvislé, štandardné alebo kompaktné rozloženie kariet a funguje aj Focus Mode, hoci po jeho ukončení sa znova zapnú zvislé karty.

Viaceré časti sú zatiaľ nedokončené:

- panel s adresou nemá automatické dopĺňanie ani návrhy z histórie
- Page Tweaks, ktoré na konkrétnych weboch vynucujú farebné schémy alebo odstraňujú prvky, sú prítomné, ale zatiaľ nefungujú
- panel nástrojov je preplnený ikonami a nedá sa priamo prispôsobiť
- stránka Nastavenia bola na notebooku s rozlíšením Full HD pri škálovaní 125 percent orezaná

OMG! Ubuntu ju označil za ranú betu určenú na testovanie a hlásenie chýb, nie na každodenné používanie. Spätná väzba sa posiela na orionfeedback.org.

## Obchodný model

Orion je na používanie zadarmo. Voliteľné predplatné Orion+ pomáha financovať vývoj, sprístupňuje testovacie zostavenia a dáva predplatiteľom väčší vplyv na smerovanie prehliadača. Prehliadač nie je úplne open source, hoci Kagi niektoré súčasti zverejnila na GitHube a ďalšie sľubuje.

## Prečo je to dôležité

Takmer všetky linuxové prehliadače stoja na Chromiu alebo Firefoxe. Druhá vážna možnosť na WebKite od firmy známej plateným vyhľadávačom bez reklám dáva skutočný výber tým, ktorí hľadajú alternatívu k dvom hlavným jadrám.

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/03/orion-for-linux-beta-release), 16. marca 2026
