---
title: "Linux Mint 27 vracia hibernáciu na notebooky"
description: "Zapne sa na novej stránke Režimy spánku v Správe systému."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Tenký notebook s pracovnou plochou Linux Mint"
coverCredit: "Foto: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-správy, linux, distribúcie]
date: 2026-11-03 02:15
---

Linux Mint 27, ktorý má vyjsť v decembri, umožní používateľom notebookov opäť zapnúť hibernáciu. Nová stránka Režimy spánku v nástroji Správa systému zjednoduší jej zapnutie a nastavenie. Tím Linux Mint v oznámení napísal, že funkciu vracia späť. O oznámení informoval web OMG! Ubuntu 3. novembra 2026 v článku s podpisom Joey Sneddon.

## Prečo na hibernácii záleží

Súčasné verzie Mintu uspia počítač, keď sa zatvorí veko notebooku. Uspanie je rýchle, ale počítač aj tak spotrebúva trochu energie, aby relácia zostala v pamäti. Ak sa batéria počas uspania vybije, otvorená relácia sa stratí. Podľa tímu Mintu je to horšie ako bežné vypnutie, pretože neuložená práca zmizne bez varovania.

Hibernácia funguje inak. Systém zapíše celú reláciu na disk a potom sa vypne. Pri ďalšom spustení sa relácia obnoví presne tak, ako bola. Batéria sa počas hibernácie vybíja oveľa pomalšie ako pri uspaní, hoci spotreba nie je nulová.

## Kompromisy

Hibernácia má svoju cenu. Prechod do nej trvá dlhšie ako uspanie a obnovenie je tiež pomalšie. Potrebuje aj veľký odkladací priestor (swap) na disku, kam sa zmestí obsah pamäte.

Na vyváženie ponúka nová stránka kombinované režimy:

- **Hybridný spánok** uspí počítač a zároveň uloží reláciu na disk. Ak sa batéria vybije, relácia sa dá obnoviť z disku.
- **Uspanie a potom hibernácia** najprv počítač uspí a keď batéria klesne na kriticky nízku úroveň, prepne na hibernáciu.

Bežné uspanie zostáva dostupné pre tých, ktorí ho uprednostňujú.

## Prečo zmizla

Mint je postavený na Ubuntu a podľa tímu Mintu Ubuntu odstránilo hibernáciu zo zoznamu dostupných režimov spánku, takže zmizla aj z Mintu. Web OMG! Ubuntu dodáva, že v Ubuntu je hibernácia predvolene vypnutá a pri zapnutom Secure Boot je zvyčajne zablokovaná, pretože obraz pamäte uložený na disku by sa dal počas vypnutia počítača upraviť. Oznámenie Mintu neuvádza, ako nová stránka rieši Secure Boot, preto by si používatelia so zapnutým Secure Boot mali po vydaní overiť, ako funkcia funguje na ich hardvéri.

## Čo to znamená

Pre mnohých používateľov notebookov, najmä pre tých, ktorí zatvoria veko a nechajú počítač ležať celé dni, sú hibernácia a uspanie s následnou hibernáciou praktickou poistkou proti strate práce. Prístup Mintu, ktorý dáva možnosti na prehľadnú stránku nastavení namiesto konfiguračných súborov, zodpovedá zameraniu distribúcie na používateľov, ktorí na bežné úlohy nechcú používať terminál.

Písali o tom aj [blog Linux Mint](https://blog.linuxmint.com/?p=5093).

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/11/linux-mint-hibernation-sleep-mode), 3. novembra 2026
