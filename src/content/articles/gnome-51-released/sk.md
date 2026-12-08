---
title: "GNOME 51 prináša prihlasovanie passkey a režim obmedzeného pohybu"
description: "Mapy vedia stiahnuť oblasti na použitie offline a Papers pridáva vizuálne podpisy."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Obrazovka notebooku s terminálom, v ktorom beží aktualizácia Linuxu"
coverCredit: "Foto: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-správy, linux, desktop, open source]
date: 2026-09-16 18:45
---

GNOME 51 vyšiel 16. septembra 2026. Nová verzia linuxového prostredia pracovnej plochy prináša prihlasovanie cez prístupové kľúče (passkey) a web na prihlasovacej obrazovke, nastavenie obmedzeného pohybu, zapamätanie jasu pre každý monitor, offline mapy a mnoho menších vylepšení v základných aplikáciách. Server OMG! Ubuntu o vydaní informoval v ten istý deň.

## Shell a prihlásenie

GNOME Shell a jeho správca okien Mutter teraz inak odhadujú čas vykreslenia snímky, čo by malo znížiť počet vynechaných snímok. Nahrávanie obrazovky a vzdialená plocha zaťažujú systém menej. Podporované je rozmazanie pozadia vo Waylande, hoci ho zatiaľ žiadna aplikácia predvolene nepoužíva.

Prihlasovacia obrazovka GDM získava webové prihlásenie cez QR kódy a URL a podporu bezpečnostných kľúčov FIDO2 a prístupových kľúčov. Tieto funkcie sú určené najmä pre firemné a vzdialené prostredia. GNOME Shell si teraz pamätá jas a farebný režim pre každý monitor a po reštarte ich obnoví.

## Nastavenia

Aplikácia Nastavenia pridáva v časti Prístupnosť prepínač obmedzeného pohybu pre ľudí, ktorých animácie rušia. Touchpad sa teraz môže automaticky vypnúť, keď je pripojená myš. Pribudol prepínač automatického otáčania, prichytávanie na stred pri usporiadaní monitorov, nastavenia vyhľadávania DNS a podpora SSH socketu pre vzdialené prihlásenie. Podpora starého a nebezpečného šifrovania Wi-Fi WEP bola odstránená.

## Aplikácie

Aplikácia Súbory (Nautilus) ukazuje počet presúvaných položiek, po prenose označí skopírované súbory, v úzkych oknách ponúka prehľad kariet a rýchlejšie načítava veľké priečinky. Mapy dokážu stiahnuť oblasti na použitie offline a tam, kde je to možné, zobrazujú živé časy odchodov a meškania. GNOME označuje offline mapy za veľkú výhodu pri cestovaní do zahraničia.

Prehliadač dokumentov Papers dokáže pridať vizuálny podpis nakreslený rukou alebo importovaný z fotografie s odstráneným pozadím. Prehliadač obrázkov zobrazuje údaje o fotoaparáte a farbách. Prehliadač Web vie generovať heslá. Softvér upozorní, keď sa podpora aplikácie Flatpak skončila. Rozšírenia sú teraz samostatná aplikácia a náhľad súborov Sushi prešiel na GTK4.

Verzia aplikácie Disky v GTK4 ani posuvník rýchlosti posúvania touchpadu sa do tohto vydania nedostali.

## Kedy bude dostupný

Ubuntu 26.10, ktoré má vyjsť 15. októbra 2026, bude obsahovať GNOME 51. Ubuntu 26.04 LTS zostáva na GNOME 50. Distribúcie s priebežným vydávaním dostanú novú verziu skôr. Podrobnosti sú v [poznámkach k vydaniu](https://release.gnome.org/51/).

## Čo to znamená

GNOME 51 je postupné vydanie, no viaceré zmeny sú citeľné pri každodennom používaní: menej vynechaných snímok, možnosti prístupnosti a prístupové kľúče pri prihlásení. Prihlasovanie cez passkey a web tiež uľahčuje nasadenie GNOME v centrálne spravovaných firemných prostrediach, kde Windows a macOS ponúkajú takéto možnosti už roky.

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/09/gnome-51-released), 16. septembra 2026
