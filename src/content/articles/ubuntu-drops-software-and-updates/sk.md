---
title: "Ubuntu 26.04 ruší nástroj Softvér a aktualizácie"
description: "Časť nastavení sa presúva inam."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Stolný počítač so systémom Ubuntu Linux"
coverCredit: "Foto: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-správy, linux, distribúcie]
date: 2026-02-10 07:45
---

Ubuntu 26.04 LTS už nebude mať v predvolenej desktopovej inštalácii nástroj Software & Updates (Softvér a aktualizácie). OMG! Ubuntu o zmene informoval 10. februára 2026. Podľa vývojárov sú mnohé funkcie nástroja pre bežných používateľov nebezpečné alebo príliš zložité.

## Prečo odchádza

Hlavným problémom je nastavenie, ktorým sa dá jedným kliknutím vypnúť prístup k hlavným repozitárom Ubuntu. Ak ho používateľ prepne omylom, systém môže prestať dostávať aktualizácie a mnohí by nevedeli, ako to opraviť. Odstránenie nástroja tiež znamená, že Canonical nemusí udržiavať tento program postavený na GTK3 počas celej životnosti vydania 26.04, ktorá s platenou podporou trvá až 15 rokov.

Zmena sa týka nástroja Software & Updates na nastavenie repozitárov, ovládačov a správania aktualizácií, nie programu Software Updater, ktorý aktualizácie inštaluje.

## Kam sa presúvajú funkcie

Podľa Jean-Baptiste Lallement z tímu Canonicalu sa nastavenia predplatného Ubuntu Pro presunuli do aplikácie Security Center, ktorá sa distribuuje ako snap. Kto potrebuje pridávať PPA, spravovať repozitáre, vybrať zrkadlo na sťahovanie alebo meniť správanie aktualizácií, môže to robiť ďalej.

Balík príkazového riadka software-properties-common zostáva, takže add-apt-repository a ďalšie nástroje v termináli fungujú ako predtým. Grafický nástroj software-properties-gtk zostáva v hlavnom repozitári Ubuntu a dá sa nainštalovať príkazom apt install software-properties-gtk. Systémy aktualizované zo starších vydaní si nástroj ponechajú a odnože Ubuntu ho môžu naďalej zaradiť do predvolenej inštalácie.

## Čo by mali používatelia vedieť

OMG! Ubuntu pripomína, že Ubuntu 26.04 je stále vo vývoji a plány sa do vydania v apríli 2026 môžu zmeniť. Väčšina používateľov desktopu si zmenu ani nevšimne, pretože aktualizácie a inštalácia aplikácií prebiehajú cez Software Updater a App Center. Skúsenejší používatelia, ktorí sa spoliehajú na PPA alebo repozitáre tretích strán, si budú musieť starý nástroj nainštalovať sami alebo použiť terminál.
Písali o tom aj: [Launchpad hlásenie 2140527](https://bugs.launchpad.net/ubuntu/+source/software-properties/+bug/2140527)

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/02/ubuntu-26-04-drops-software-and-updates-gui), 10. februára 2026
