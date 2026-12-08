---
title: "Útok vyradil weby Ubuntu, Snap Store a Launchpad"
description: "Výpadok sa začal 30. apríla, repozitáre APT zostali dostupné."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Obrazovka notebooku s terminálom, v ktorom beží aktualizácia Linuxu"
coverCredit: "Foto: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-správy, bezpečnosť, linux, siete]
date: 2026-05-01 11:15
---

Mnohé webové stránky a služby Canonicalu sa večer 30. apríla 2026 ocitli mimo prevádzky pri útoku, ktorý firma označila za dlhotrvajúci a cezhraničný. Výpadok zasiahol Snap Store, Launchpad, bezpečnostnú stránku Ubuntu aj vlastný web Canonicalu. OMG! Ubuntu o incidente informoval 1. mája 2026.

## Čo nefungovalo

Problémy začali okolo 18. hodiny britského času 30. apríla. V čase správy boli medzi nedostupnými alebo nespoľahlivými službami napríklad:

- archive.ubuntu.com, hlavný archív balíkov
- security.ubuntu.com, lists.ubuntu.com, login.ubuntu.com a server kľúčov Ubuntu
- Livepatch API, Landscape a maas.io
- launchpad.net, kde sídli mnoho PPA
- Snap Store a web Snapcraft
- web Canonicalu a niektoré jeho subdomény, napríklad contracts.canonical.com a portal.canonical.com

Podľa správy OMG! Ubuntu večer pred zverejnením zlyhávali príkazy snap a web Snapcraft sa nenačítal.

## Čo naďalej fungovalo

Repozitáre APT pre Ubuntu majú zrkadlá na mnohých miestach sveta, takže väčšina používateľov mohla cez lokálne zrkadlá ďalej inštalovať a aktualizovať balíky. Dostupné zostali aj obrazy ISO, ktoré tiež poskytujú distribuované zrkadlá. OMG! Ubuntu zdôraznil, že samotné Ubuntu, teda operačný systém v počítačoch používateľov, nebolo kompromitované ani priamo zasiahnuté.

## Čo hovorí Canonical

Canonical incident opísal ako dlhotrvajúci cezhraničný útok a uviedol, že na jeho riešení pracuje, ďalšie podrobnosti sľúbil neskôr. Podľa OMG! Ubuntu firma vo vyhlásení nepoužila výraz DDoS. K útoku sa údajne prihlásila hacktivistická skupina, Canonical to však nepotvrdil. Aktualizácie zverejňuje stavová stránka Canonicalu.

## Prečo na tom záleží

Infraštruktúra Canonicalu je centrálnym bodom pre milióny systémov Ubuntu. Aj keď je operačný systém v bezpečí, výpadok Snap Store, Livepatch či Launchpadu môže zastaviť inštaláciu softvéru, bezpečnostné záplaty aj zostavovanie softvéru vo firmách a u vývojárov. Incident ukazuje, koľko závisí od niekoľkých služieb a prečo sú pri distribúcii balíkov dôležité zrkadlá a záložné riešenia.

Písali o tom aj: [PC Gamer](https://pcgamer.com/software/security/canonical-the-company-that-makes-ubuntu-linux-says-its-web-infrastructure-is-under-a-sustained-cross-border-attack)

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/05/ubuntu-websites-ddos-attack), 1. mája 2026
