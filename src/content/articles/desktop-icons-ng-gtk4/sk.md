---
title: "Rozšírenie ikon na ploche v Ubuntu dokončilo prechod na GTK4"
description: "DING 51.0.0 pridáva aj skorú podporu GNOME 51."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Tenký notebook s pracovnou plochou Linux Mint"
coverCredit: "Foto: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-správy, linux, desktop]
date: 2026-07-20 01:15
---

Desktop Icons NG (DING), rozšírenie GNOME Shell, ktorým Ubuntu zobrazuje ikony na ploche, bolo prenesené na GTK4. OMG! Ubuntu 19. júla 2026 informoval, že port prišiel vo verzii DING 51.0.0 vydanej v júli 2026 spolu s ranou podporou GNOME 51. Júnové vydania už predtým opravili úniky pamäte a niekoľko problémov s použiteľnosťou.

## Prečo je DING pre Ubuntu dôležitý

Samotné GNOME pred rokmi ikony z plochy odstránilo s tým, že plocha má zostať čistá. Ubuntu si ich chcelo ponechať, preto DING dodáva ako jedno z predvolených rozšírení. Pre mnohých používateľov Ubuntu sú súbory a priečinky na ploche súčasťou každodennej práce. Prechod z GTK3 na GTK4 udržiava rozšírenie v súlade so zvyškom GNOME, ktorého aplikácie používajú GTK4 už niekoľko rokov.

## Čo sa zmenilo

- Kontextové menu má teraz tvar „bubliny“ a aktívne usporiadanie plochy je označené prepínačmi.
- Okno, ktoré sa zobrazí pri písaní na ploche na vyhľadanie súboru, bolo prepracované.
- Z dialógu „Otvoriť pomocou“ zmizlo tlačidlo „Nájsť nové aplikácie“. Na Ubuntu otváralo GNOME Software, ktorý nie je predvolene nainštalovaný.
- Kontroly schránky teraz bežia na pozadí, takže kontextové menu sa zobrazí okamžite a možnosť Vložiť sa sprístupní hneď po dokončení kontroly. K tejto zmene prispel James Railton.
- Skupiny, ktoré združujú súbory rovnakého typu, sa dajú otvárať a zatvárať klávesnicou.
- Rozbaľovanie archívov na ploche bez aplikácie file-roller funguje lepšie. Prípona .zst sa teraz rozpozná ako súčasť dvojitej prípony, takže súbory .tar.zst sa rozbalia bez problémov.

## Opravy pamäte

Pre niektorých používateľov môžu byť najdôležitejšou zmenou opravené úniky pamäte. Na počítačoch s malou pamäťou niektorí DING vypínali, aby ušetrili pamäť. Podľa OMG! Ubuntu to už možno nebude potrebné, hoci článok dodáva, že ukáže to až čas. Merania zverejnené neboli.

## Kedy to používatelia dostanú

GNOME 51 bude súčasťou Ubuntu 26.10, ktoré má vyjsť 15. októbra 2026. Používatelia Ubuntu 26.04 LTS port na GTK4 nedostanú, pretože DING sa dodáva v balíku gnome-shell-ubuntu-extensions a port nebude spätne prenesený. Najnovšia verzia je na webe GNOME Extensions a dá sa zostaviť zo zdrojového kódu, no aktualizácie systému ručne nainštalovanú verziu prepíšu.

## Súvislosti

Tím Ubuntu pre desktop v posledných vydaniach odstraňoval dlhoročné problémy vo svojich predvolených rozšíreniach vrátane Ubuntu Dock a asistenta dlaždicovania. Aktualizácia DING do toho zapadá: málo nových funkcií, ale moderný základ a menej problémov so zdrojmi.

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/07/ubuntu-desktop-icons-extension-gtk4-port), 20. júla 2026
