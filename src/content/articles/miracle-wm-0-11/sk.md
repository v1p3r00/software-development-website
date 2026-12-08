---
title: "Miracle-wm 0.11 pridáva prehľadový režim"
description: "Jedno stlačenie akčného klávesu otvorí výber okien a dvojité výber pracovných plôch."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Stolný počítač so systémom Ubuntu Linux"
coverCredit: "Foto: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-správy, linux, desktop]
date: 2026-09-17 19:15
---

Miracle-wm, dlaždicový správca okien pre Wayland postavený na Mire od Canonicalu, dosiahol verziu 0.11. Hlavnou novinkou je režim prehľadu inšpirovaný GNOME Shell, v ktorom sa okná a pracovné plochy vyberajú z oddialeného pohľadu. Server OMG! Ubuntu o vydaní informoval 17. septembra 2026.

## Čo je miracle-wm

Miracle-wm je dlaždicový správca okien, takže okná automaticky ukladá vedľa seba namiesto toho, aby sa prekrývali. Stojí na Mire, knižnici Canonicalu pre kompozitory Waylandu, a vyvíja ho Matthew Kosarek z Canonicalu. Projekt sa opisuje ako ľahko upraviteľný a efektný a konkuruje známejším dlaždicovým kompozitorom ako Hyprland a Sway.

## Režim prehľadu

Vo verzii 0.11 jedno stlačenie nastaveného akčného klávesu otvorí výber okien a dvojité stlačenie výber pracovných plôch. V prehľade sa dá pohybovať klávesovými skratkami, kolieskom myši alebo klikaním. Farbu pozadia za kartami pracovných plôch teraz možno nastaviť vlastnou GL farbou. Funkcie predstavuje video na YouTube kanáli Matthewa Kosareka.

## Ďalšie zmeny

Nový príkaz IPC `GET_KEYBINDS` vypíše všetky aktívne klávesové skratky, z čoho sa dá urobiť ťahák. Pribudla podpora naliehavosti okien, takže stavové lišty ako Waybar môžu zvýrazniť okno na inej ploche, ktoré si vyžaduje pozornosť. Zásuvné moduly, ktoré prišli v aprílovom vydaní, teraz môžu posielať udalosti IPC a spracúvať príkazy IPC.

Cez Mir prichádza podpora ďalších protokolov Waylandu vrátane ext_image_copy_capture_manager_v1, ext_foreign_toplevel_list_v1 a ext_data_control_manager_v1. Vďaka protokolu na kopírovanie obrazu fungujú nástroje na zdieľanie obrazovky, napríklad xdg-desktop-portal-wlr, bez ďalšieho nastavovania.

## Ako ho vyskúšať

Na Ubuntu sa miracle-wm inštaluje ako snap príkazom `sudo snap install miracle-wm --classic`. Vydania sú aj na [GitHube](https://github.com/miracle-wm-org/miracle-wm/releases/tag/v0.11.0) a existuje aj PPA s balíkmi pre Ubuntu 26.04 LTS, ktoré však často zaostáva. Po inštalácii sa relácia miracle-wm vyberá v ponuke s ozubeným kolieskom na prihlasovacej obrazovke.

Ide o správcu okien, nie o celé desktopové prostredie. Na spustenie lišty, spúšťača a ďalších nástrojov treba konfiguračný súbor. Ak sa po prihlásení nič nezobrazí, Super+Shift+E odhlási používateľa.

## Prečo je to dôležité

Dlaždicové správcovia okien pre Wayland väčšinou stoja na knižnici wlroots. Miracle-wm ukazuje, že aj Mir môže byť základom moderného kompozitora, a nová podpora protokolov v Mire pomáha aj ďalším projektom, ktoré ho používajú.

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/09/miracle-wm-0-11-released), 17. septembra 2026
