---
title: "Convey je fork e-mailového klienta Geary na GTK4"
description: "Pridáva rozhranie libadwaita a podporu účtov Microsoft 365."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Stolný počítač so systémom Ubuntu Linux"
coverCredit: "Foto: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-správy, linux, open source, aplikácie]
date: 2026-09-20 04:45
---

Convey je nový e-mailový klient pre Linux, ktorý pokračuje v práci Geary, e-mailovej aplikácie GNOME. Rozhranie presúva na GTK4 a libadwaita a cez Microsoft Graph pridáva podporu účtov Outlook a Microsoft 365. Server OMG! Ubuntu o projekte informoval 20. septembra 2026.

## Prečo fork

Geary sa dá stále nainštalovať a funguje, no už sa aktívne nevyvíja. Posledné stabilné vydanie, verzia 46, vyšlo v máji 2024 a vývoj sa spomalil už predtým. Podľa OMG! Ubuntu nie je Convey pocta, ale pokračovanie Geary: samostatný fork postavený na jeho kóde. Kód je zverejnený na GitLabe GNOME pod prezývkou donnybeelo. Podľa stránky na Flathube Convey nie je spojený s nadáciou GNOME Foundation a nadácia ho oficiálne nepodporuje.

## Čo je nové

Viditeľnou zmenou je rozhranie. Convey používa GTK4 a libadwaita, takže lepšie zapadá do súčasných plôch GNOME ako staršie rozhranie Geary v GTK3. Zachováva to, čo mali používatelia Geary radi: vlákna konverzácií a trojpanelové rozloženie.

Pod kapotou Convey pridáva backend Microsoft Graph, takže účty Outlook a Microsoft 365 sa dajú pridať priamo. Architektúra zásuvných modulov je aktualizovaná a používa novšie bezpečnostné a kryptografické knižnice GNOME.

Verzia 50.0 prináša niekoľko praktických funkcií. Priečinky sa dajú vytvárať, premenovávať a mazať z bočného panela. Medzi panelmi sa dá prechádzať klávesnicou. Farby správ sledujú tmavý režim systému. Zoznam dopĺňania adries sa dá ovládať klávesnicou.

## Pomoc AI

OMG! Ubuntu poznamenáva, že kód Convey nesie znaky pomoci umelej inteligencie, hoci to nespomína repozitár ani stránka na Flathube. Samotný článok tento bod označuje štítkom "LLM Assisted". Pre používateľov je praktickou otázkou, ako dobre bude projekt udržiavaný v dlhodobom horizonte.

## Ako ho získať

Convey je dostupný na [Flathube](https://flathub.org/en/apps/net.donnybeelo.Convey) pod ID net.donnybeelo.Convey a zdrojový kód je na [GitLabe GNOME](https://gitlab.gnome.org/donnybeelo/convey).

## Prečo je to dôležité

Linux má málo moderných desktopových e-mailových klientov a spomalenie Geary nechalo používateľov GNOME bez aktívne vyvíjanej natívnej možnosti. Convey spolu s ďalším novým klientom Postcard, ktorý tiež čerpá z Geary, sa snaží túto medzeru zaplniť. Podpora Microsoft 365 je dôležitá pre ľudí, ktorí používajú Linux v práci, kde sú účty Exchange bežné.

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/09/convey-geary-email-client), 20. septembra 2026
