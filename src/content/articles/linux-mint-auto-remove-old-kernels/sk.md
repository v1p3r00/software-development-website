---
title: "Linux Mint bude automaticky mazať staré jadrá"
description: "Týždenná úloha sleduje jadrá podľa série a používateľ si zvolí, koľko ich nechá."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Tenký notebook s pracovnou plochou Linux Mint"
coverCredit: "Foto: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-správy, linux, distribúcie, jadro]
date: 2026-08-10 19:15
---

Linux Mint bude čoskoro staré jadrá odstraňovať automaticky. Projekt zmenu opísal vo svojom mesačnom prehľade noviniek a OMG! Ubuntu o nej informoval 10. augusta 2026. Cieľ je jednoduchý: aby staré balíky jadra potichu nezapĺňali disky používateľov.

## Problém

Každá aktualizácia jadra v Minte nainštaluje nové jadro vedľa starých, aby sa dalo pri probléme vrátiť k predchádzajúcej verzii. Časom sa v mnohých inštaláciách nazbiera dlhý zoznam jadier, ktoré sa už nikdy nepoužijú. Každé zaberá miesto v koreňovom oddiele aj v /boot a odstránenie nepoužívaných jadier môže uvoľniť niekoľko stoviek megabajtov. Doteraz ich používatelia Mintu museli odstraňovať ručne v Správcovi aktualizácií.

## Ako nový systém funguje

Správa jadier sa presúva zo Správcu aktualizácií do nástroja Správa systému, v štandardných edíciách založených na Ubuntu aj v LMDE, edícii založenej na Debiane. Namiesto jednotlivých vydaní jadra bude Mint sledovať série jadier. Používatelia si vyberú, ktoré série sledovať a koľko starších jadier si v každej ponechať popri práve spustenom. Aktualizácie sledovaných sérií sa naďalej zobrazujú v Správcovi aktualizácií.

Raz týždenne Mint automaticky odstráni staršie nepoužívané jadrá. Tlačidlo Clean up spustí odstránenie hneď, čo podľa Clementa Lefebvra z vedenia projektu umožní okamžite uvoľniť miesto. Tlačidlo History ukáže, ktoré jadrá a kedy systém odstránil.

## Záchranné siete

Jadrá označené ako Protected sa nikdy nemažú. Kto si inštaluje vlastné jadrá, môže ich označiť, aby sa neodstránili, no Mint upozorňuje, že ich potom treba aktualizovať samostatne. Práve spustené jadro zostáva vždy zachované.

## Dobiehanie iných distribúcií

It's FOSS pripomenul, že Fedora robí niečo podobné už roky. Fedora si ponecháva pevný počet jadier a pri aktualizáciách maže staršie. Ubuntu necháva upratovanie starých jadier na príkaz apt autoremove. Riešenie Mintu dáva používateľom viac kontroly ako obe, s nastaveniami pre každú sériu a viditeľnou históriou.

## Kedy príde

Mint nepovedal presne, kedy funkcia vyjde. Zatiaľ nie je jasné, či ju súčasní používatelia Linux Mint 22.3 a LMDE dostanú ako aktualizáciu, alebo sa najprv objaví v ďalšom veľkom vydaní. Pre používateľov s malými diskami alebo tesným oddielom /boot by mala odstrániť jednu z najčastejších príčin zlyhaných aktualizácií.

Písali o tom aj [Phoronix](https://phoronix.com/news/Linux-Mint-July-2026).

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/08/linux-mint-deletes-old-kernels-automatically), 10. augusta 2026
