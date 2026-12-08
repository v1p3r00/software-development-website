---
title: "Nový podpis obrázka prežije orezanie"
description: "Výskumníci z Univerzity v Pise chcú zabrániť zneužitiu dôvery deepfakmi."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Sieťové prepínače s prepojovacími káblami"
coverCredit: "Foto: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [it-správy, bezpečnosť, výskum, AI]
date: 2025-12-09 08:15
---

Výskumný tím z Univerzity v Pise navrhol digitálny podpis pre fotografie, ktorý zostane platný po orezaní obrázka, ale po iných úpravách vrátane deepfake manipulácie prestane platiť. Help Net Security o práci informoval 9. decembra 2025. Štúdia "JPEGs Just Got Snipped: Croppable Signatures Against Deepfake Images" vyšla 1. decembra na arXive a jej autormi sú Pericle Perazzo, Massimiliano Mattei, Giuseppe Anastasi, Marco Avvenuti, Gianluca Dini, Giuseppe Lettieri a Carlo Vallati.

## Problém s orezaním

Väčšina nástrojov na overenie obrázkov zlyhá po akejkoľvek zmene a overenie zničí aj orezanie okrajov. Podľa výskumného tímu sú preto bežné podpisové schémy v praxi nepoužiteľné, pretože vydavatelia obrázky pred zverejnením bežne orezávajú alebo zmenšujú.

## Ako schéma funguje

Systém má tri roly. Podpisujúci je fotoaparát alebo redakčný nástroj, ktorý vytvorí pôvodný obrázok a drží súkromný kľúč. Orezávajúci je vydavateľ alebo server, ktorý obrázok oreže. Overujúci je nástroj alebo prehliadač, ktorý kontroluje podpis na orezanom obrázku.

Podpis postavený na BLS podpisoch je rozdelený na časti a každá časť patrí k jednému bloku pôvodnej fotografie. Po orezaní sa overujú len bloky, ktoré v obrázku zostali. Ak sa obsah v nich zmení alebo sa do obrázka vložia bloky z inej fotografie, overenie zlyhá. Orezávajúci nepotrebuje kľúč podpisujúceho a nemôže podpísať nový obsah, môže len odovzdať orezaný podpis odvodený z pôvodných dát. Veľkosť podpisu je rovnaká bez ohľadu na veľkosť výrezu.

Veľkosť blokov je kompromis: menšie bloky umožňujú presnejšie orezanie, väčšie znižujú réžiu.

## Začlenenie do JPEG

Podpis sa ukladá do sekcie komentárov v súbore JPEG, ktorú bežné prehliadače ignorujú, takže sa obrázok zobrazí normálne. Keďže kompresia JPEG vytvára závislosti medzi blokmi, schéma podpisuje údaje blokov pred kompresiou.

Podľa autorského tímu metóda nebráni vytvoreniu deepfake. Zabráni len tomu, aby zmanipulovaný obrázok niesol platný podpis pre orezanú oblasť.
Písali o tom aj: [arXiv](https://arxiv.org/abs/2512.01845v1)

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2025/12/09/cropped-photo-deepfake-authentication/), 9. decembra 2025
