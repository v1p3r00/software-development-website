---
title: "Miracle-wm 0.12 vracia vlniace sa okná v štýle Compizu"
description: "Kompozitor pre Wayland postavený na Mir pridáva voliteľný plugin pre dlaždicové aj plávajúce okná."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Tenký notebook s pracovnou plochou Linux Mint"
coverCredit: "Foto: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-správy, linux, desktop, open source]
date: 2026-12-01 01:15
---

Miracle-wm 0.12, dlaždicový kompozitor pre Wayland postavený na knižnici Mir od Canonicalu, pridáva voliteľný doplnok pre kmitajúce okná, efekt, ktorý v linuxových desktopoch koncom prvej dekády 21. storočia preslávil Compiz. O vydaní informoval 30. novembra 2026 OMG! Ubuntu v článku s podpisom Joey Sneddon.

## Kmitajúce okná sa vracajú

Efekt funguje na dlaždicových aj plávajúcich oknách. Nie je zabudovaný: doplnok treba nainštalovať samostatne a zapnúť v konfiguračnom súbore desktopu. Potrebuje tiež grafický hardvér s podporou OpenGL ES 3.2. Vývojár Miracle-wm Matthew Kosarek vysvetľuje, že to umožňuje Miracle, ktorý dovoľuje doplnkom v Ruste nastaviť geometrické shadery pre každé okno zvlášť.

Ukážka efektu z kanála vývojára je na YouTube:

https://www.youtube.com/watch?v=c5sAJ_fNkFg

## Ďalšie zmeny

Zmena veľkosti okien je teraz o niečo plynulejšia. Miracle-wm to dosahuje tak, že výsledok zväčšuje alebo zmenšuje, kým aplikácie nevykreslia ďalšiu snímku. Okná na celej obrazovke už nemajú okraje, presúvanie pracovných plôch má menej chýb a opravená je aj chyba balíka snap, kvôli ktorej sa pri prihlásení nespúšťali aplikácie po štarte.

Zoznam zmien je kratší ako zvyčajne. Podľa OMG! Ubuntu je to pre osobné povinnosti a v nasledujúcich mesiacoch sa plánuje viac práce. Kosarek pracuje v Canonicale a Miracle-wm vyvíja vo voľnom čase.

## O Miracle-wm

Miracle-wm je dlaždicový správca okien v duchu i3 a Sway, ale postavený na Mir namiesto wlroots. Jeho systém doplnkov, v ktorom doplnky napísané v Ruste menia vykresľovanie jednotlivých okien, umožňuje efekty ako kmitajúce okná bez zmeny samotného kompozitora.

## Ako to vyskúšať

Na Ubuntu sa Miracle-wm dá nainštalovať ako snap príkazom `sudo snap install miracle-wm --classic` alebo z PPA projektu pre Ubuntu 26.04 LTS. Nastavenia patria do súboru `~/.config/miracle-wm.yaml`. Ak sa po prihlásení nič nenačíta, kombinácia Super, Shift a E používateľa odhlási.

Doplnok pre kmitajúce okná je na [GitHube](https://github.com/miracle-wm-org/wobbly-windows-plugin).

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/11/miracle-wm-adds-support-for-wobbly-windows), 1. decembra 2026
