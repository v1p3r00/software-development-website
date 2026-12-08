---
title: "Vyšla beta Ubuntu 26.04 LTS"
description: "Stabilné vydanie je naplánované na 23. apríla 2026."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Stolný počítač so systémom Ubuntu Linux"
coverCredit: "Foto: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-správy, linux, distribúcie]
date: 2026-03-27 01:45
---

Canonical vydal betaverziu Ubuntu 26.04 LTS s kódovým názvom Resolute Raccoon. OMG! Ubuntu o nej informoval 26. marca 2026. Finálne vydanie je naplánované na 23. apríla 2026, zhruba o štyri týždne neskôr. Ako verzia s dlhodobou podporou bude 26.04 systémom, ktorý mnohé firmy aj domáci používatelia budú používať roky.

## Jadro, prostredie a ovládače

Beta obsahuje Linux 7.0, ktorý bol v tom čase ešte kandidátom na vydanie, a GNOME 50. Grafiku zabezpečujú ovládač NVIDIA 590 a Mesa 26.0.2.

Keďže GNOME 50 zrušil reláciu X11, predvolené prostredie Ubuntu už neponúka prihlásenie do X11. Staršie aplikácie pre X11 naďalej fungujú cez Xwayland. Výnimkou medzi odnožami je Lubuntu, ktoré stále používa X11.

## Nové aplikácie a svieži vzhľad

Dve aplikácie GNOME sa stávajú predvolenými. Resources nahrádza starý monitor systému a Showtime je nový prehrávač videa, hoci Showtime sa nainštaluje len pri výbere rozšírenej ponuky v inštalátore.

Vzhľad prešiel viacerými zmenami: nové ikony priečinkov, nepriehľadný Ubuntu Dock, nová predvolená tapeta a nová animácia pri štarte.

## Zmeny pod kapotou

- Firmvér jadra je rozdelený do 17 balíkov podľa výrobcov, takže systém nainštaluje len to, čo potrebuje.
- Balíky AMD ROCm a NVIDIA CUDA sú teraz v archíve.
- Predvolenou Javou je OpenJDK 25.
- sudo pri písaní hesla zobrazuje hviezdičky.
- apt dostáva širšie dopĺňanie v bashi a príkazy why a why-not.
- Pri plnom šifrovaní disku cez TPM systém vyzve na aktualizáciu firmvéru, ak by po reštarte bol potrebný kľúč na obnovenie.
- Synchronizáciu času preberá Chrony 4.8.
- Softvér a aktualizácie už nie sú predinštalované a rodičovská kontrola potrebuje balík malcontent-gui.

## Známe chyby

OMG! Ubuntu uviedol niekoľko chýb bety: zvláštne rozostupy ikon v priečinkoch aplikácií, pády prehliadača dokumentov Papers pri použití nástrojov na písanie a nespoľahlivé výsledky aplikácií Snap vo vyhľadávaní Prehľadu. Web pripomenul, že betaverzie nie sú určené na každodenné používanie a nemožno sa na ne spoliehať.

## Stiahnutie a odnože

Beta je k dispozícii na releases.ubuntu.com pre 64-bitové počítače Intel a AMD, k dispozícii je aj všeobecný obraz pre ARM a obraz pre Raspberry Pi. Z odnoží sú v bete Kubuntu s KDE Plasma 6.6, Xubuntu s Xfce 4.20.1 a Lubuntu s LXQt 2.3.0.

## Prečo je to dôležité

Vydania LTS majú päť rokov štandardnej podpory, takže dnešné rozhodnutia, napríklad relácia GNOME len pre Wayland a rozdelené balíky firmvéru, budú inštalácie Ubuntu ovplyvňovať dlho. Beta je poslednou veľkou príležitosťou pre testerov nahlásiť problémy pred aprílovým vydaním.

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/03/ubuntu-26-04-beta-is-now-available-to-download), 27. marca 2026
