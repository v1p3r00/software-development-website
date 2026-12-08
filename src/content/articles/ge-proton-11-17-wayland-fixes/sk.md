---
title: "GE-Proton 11-17 prináša ďalšie opravy pre Wayland"
description: "Komunitná verzia Protonu zlepšuje Windows hry na Linuxe a SteamOS."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Stolný počítač so systémom Ubuntu Linux"
coverCredit: "Foto: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-správy, linux, hry]
date: 2026-12-07 12:45
---

Vyšiel GE-Proton 11-17, najnovšia verzia populárneho komunitného zostavenia Protonu, s dlhým zoznamom opráv pre zobrazovací systém Wayland. GE-Proton spravuje Thomas Crider, známy ako GloriousEggroll, a umožňuje spúšťať hry pre Windows na Linuxe a SteamOS s opravami, ktoré sa ešte nedostali do oficiálneho Protonu od Valve. GamingOnLinux o vydaní informoval 7. decembra.

## Aktualizované komponenty

Vydanie prechádza na najnovšiu vývojovú vetvu Wine od Valve. Vracia zmenu z verzie 11-15, takže služby Windows opäť bežia ako používateľ v relácii 1. Aktualizovaný je DXVK, ktorý prekladá DirectX 9 až 11 do Vulkanu, a aplikácie WebView2, napríklad herné spúšťače postavené na Tauri, sa už nevykresľujú načierno. vkd3d-proton prechádza na verziu 3.2 a aktualizované sú aj dxvk-nvapi a vkd3d. D7VK, ktorý spracúva veľmi staré verzie Direct3D, dostal opravy pre Direct3D 3, 5 a 6 a pre režimy zobrazenia.

## Opravy pre Wayland

Väčšina práce išla do ovládača Wine-Wayland. Hry na celú obrazovku, ktoré sa pri strate fokusu minimalizujú, už po Alt+Tab nestrácajú okno. Táto regresia z verzie 11-16 sa prejavila vo Warhammer Survivors na KDE. Tá istá hra už pri návrate neukazuje pol sekundy starý snímok. Programy spustené minimalizované teraz dostanú okno a položku na paneli úloh. Po opustení celej obrazovky KWin 5.27 správne nastaví veľkosť okna. Klávesy sa zobrazujú s názvami z Windows, napríklad „Ctrl“ a „Page Up“, čo opravuje popisy klávesových skratiek v Company of Heroes 3. Warframe sa pod GNOME už neminimalizuje pri každom obnovení. Autodesk Fusion už nemá po presune alebo zmene veľkosti okna čierny 3D pohľad.

## Opravy hier

Viaceré hry s problémami pri videu opäť fungujú. Burnout Paradise Remastered už po úvodných videách nezobrazuje čiernu obrazovku, Max: The Curse of Brotherhood už nepadá pri spustení videa a COTTON Reboot! sa dostane cez varovnú obrazovku. Voľbu HDR v Atomfall možno opäť zapnúť. Opravený je náhodný pád World of Warcraft, ďalšia regresia z 11-16. Oprava pre The Medium vracia zvuk po titulnej obrazovke, keď uložený profil pochádza z iného počítača. Ubisoft Connect sa po skončení hry zavrie, aj keď bol spustený spôsobom, aký používa Lutris.

Pre používateľov AMD môže FSR 4 so správnym nastavením používať model INT8 na kartách RDNA3. Celoobrazovkové škálovanie FSR pri nižších rozlíšeniach opäť zobrazuje obraz.

GE-Proton sa dá nainštalovať nástrojmi ako ProtonUp-Qt alebo ProtonPlus a potom vybrať pre jednotlivé hry v nastaveniach kompatibility Steamu. Mnohé jeho opravy sa neskôr dostanú do Protonu od Valve, takže často slúži ako testovacie pole.

Pozrite si [poznámky k vydaniu GE-Proton 11-17](https://github.com/GloriousEggroll/proton-ge-custom/releases/tag/GE-Proton11-17).

Zdroj: [GamingOnLinux](https://www.gamingonlinux.com/2026/12/ge-proton-11-17-brings-plenty-more-wayland-fixes/), 7. decembra 2026
