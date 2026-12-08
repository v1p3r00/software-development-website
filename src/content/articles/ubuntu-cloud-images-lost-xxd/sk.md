---
title: "Z minimálnych cloudových obrazov Ubuntu omylom zmizol xxd"
description: "Odstránenie pollinate zmenilo závislosti, v auguste takto zmizol curl."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Stolný počítač so systémom Ubuntu Linux"
coverCredit: "Foto: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-správy, linux, distribúcie, DevOps]
date: 2026-09-22 05:15
---

Z minimálnych cloudových obrazov Ubuntu 26.04 LTS na krátky čas omylom zmizol nástroj príkazového riadka `xxd`. Bolo to už druhé takéto odstránenie po tom, čo v auguste chýbal `curl`. Canonical oba nástroje do obrazov 26.04 vrátil. OMG! Ubuntu o probléme informoval 22. septembra 2026.

## Čo chýbalo a prečo

`xxd` je malý nástroj, ktorý zobrazí obsah súboru v šestnástkovej sústave a dokáže ho aj previesť späť na binárne dáta. Často sa používa v skriptoch a pri ladení. Odstránenie bolo vedľajším účinkom inej zmeny. Canonical vyradil nástroj `pollinate`, ktorý pri štarte získaval ďalšiu náhodnosť pre generátor náhodných čísel systému. Tým sa zmenil reťazec závislostí v základnej sade obrazu, takže zmizli aj balíky, ktoré sa tam dostali iba cez `pollinate`, vrátane `xxd`.

Rovnaká reťazová reakcia v auguste odstránila z minimálnych obrazov aj `curl`.

## Aké vážne to bolo

`xxd` nie je potrebný na chod operačného systému a z archívu Ubuntu sa dal stále nainštalovať cez `apt`. OMG! Ubuntu však upozorňuje, že na serveroch bez obrazovky si chýbajúci nástroj ľahko nikto nevšimne, kým nezlyhá skript, a niektoré prostredia inštaláciu balíkov vôbec nedovoľujú. Pri automatizovaných nasadeniach v cloude, ktoré s nástrojom rátajú, môže tiché odstránenie narušiť pracovné postupy.

## Oprava

Problém sa sledoval ako chyba 2164946 v projekte cloud-images na Launchpade. Canonical vrátil `xxd` aj `curl` do minimálnych cloudových obrazov 26.04 LTS s tým, že nechce spôsobiť regresiu ľuďom, ktorí si zvykli, že tam sú.

Pri Ubuntu 26.10 je situácia iná. Canonical tam `xxd` z minimálnych obrazov zámerne odstránil, hoci v archíve zostáva. Kto ho v minimálnych obrazoch 26.10 potrebuje, musí ho nainštalovať samostatne.

## Prečo je to dôležité

Minimálne cloudové obrazy majú byť čo najmenšie, čo zmenšuje priestor pre útok aj čas štartu. Zmeny v ich obsahu však môžu pokaziť skripty, ktoré predpokladajú, že nástroj je vždy k dispozícii. Prípad ukazuje, prečo je bezpečnejšie, keď skripty na nasadenie výslovne inštalujú všetky potrebné nástroje namiesto spoliehania sa na predvolený obsah obrazu, najmä pri vydaniach LTS, ktoré bežia roky.

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/09/ubuntu-server-xxd-missing), 22. septembra 2026
