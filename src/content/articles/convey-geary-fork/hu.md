---
title: "A Convey a Geary levelezőprogram GTK4-es forkja"
description: "Libadwaita felületet és Microsoft 365-fiók támogatást kapott."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Ubuntu Linuxot futtató asztali számítógép"
coverCredit: "Fotó: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-hírek, linux, nyílt forráskód, alkalmazások]
date: 2026-09-20 04:45
---

A Convey új linuxos levelezőprogram, amely a GNOME levelezőjének, a Gearynek a munkáját folytatja. A felületet GTK4-re és libadwaitára viszi át, és a Microsoft Graphon keresztül támogatja az Outlook- és Microsoft 365-fiókokat. Az OMG! Ubuntu 2026. szeptember 20-án írt a projektről.

## Miért kellett fork

A Geary még telepíthető és működik, de már nem fejlesztik aktívan. Utolsó stabil kiadása, a 46-os verzió 2024 májusában jelent meg, és a fejlesztés már előtte is lelassult. Az OMG! Ubuntu szerint a Convey nem tisztelgés, hanem a Geary folytatása: önálló fork, amely a Geary kódjára épül. A kódot donnybeelo néven teszik közzé a GNOME GitLabon. A Flathub-oldal szerint a Convey nem áll kapcsolatban a GNOME Alapítvánnyal, és az alapítvány nem is támogatja hivatalosan.

## Mi az új

A látható változás a felület. A Convey GTK4-et és libadwaitát használ, így jobban illik a mai GNOME asztalokhoz, mint a Geary régebbi GTK3-as kinézete. Megtartja azt, amit a Geary felhasználói szerettek: a beszélgetésszálakat és a háromrészes elrendezést.

A háttérben a Convey Microsoft Graph háttérrendszert kapott, így az Outlook- és Microsoft 365-fiókok közvetlenül hozzáadhatók. A bővítményrendszert frissítették, és újabb GNOME biztonsági és titkosítási könyvtárakat használ.

Az 50.0-s verzió több gyakorlati funkciót hoz. Az oldalsávban mappákat lehet létrehozni, átnevezni és törölni. A billentyűzettel lehet váltani a panelek között. Az üzenetek színei követik a rendszer sötét módját. A címkiegészítő lista billentyűzettel is bejárható.

## MI segítség

Az OMG! Ubuntu megjegyzi, hogy a Convey kódján látszik a mesterséges intelligencia segítsége, bár ezt sem a tároló, sem a Flathub-oldal nem említi. A cikk ezt a pontot "LLM Assisted" címkével jelöli. A felhasználók számára a gyakorlati kérdés az, mennyire tartják karban a projektet hosszú távon.

## Hogyan szerezhető be

A Convey a [Flathubon](https://flathub.org/en/apps/net.donnybeelo.Convey) érhető el net.donnybeelo.Convey azonosítóval, a forráskód a [GNOME GitLabon](https://gitlab.gnome.org/donnybeelo/convey) van.

## Miért fontos

Linuxon kevés a modern asztali levelezőprogram, és a Geary lassulása után a GNOME felhasználóinak nem maradt aktívan fejlesztett natív választása. A Convey és egy másik új, szintén a Gearyből merítő program, a Postcard, ezt a hiányt próbálja betölteni. A Microsoft 365 támogatása azoknak fontos, akik munkahelyen használnak Linuxot, ahol gyakoriak az Exchange-fiókok.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/09/convey-geary-email-client), 2026. szeptember 20.
