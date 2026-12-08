---
title: "Útočníci zneužívajú skripty Windows App-V na infostealer"
description: "Falošné CAPTCHA stránky nalákajú na inštaláciu Amatera Stealer."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Sieťové káble zapojené do prepínača"
coverCredit: "Foto: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-správy, bezpečnosť, malvér, Windows]
date: 2026-01-27 17:15
---

Útočníci zneužívajú podpísaný skript Microsoftu, ktorý patrí k Windows App-V, na šírenie malvéru Amatera, ktorý kradne údaje. Zistil to výskumný tím bezpečnostnej firmy Blackpoint. Help Net Security o kampani informoval 27. januára 2026. Útok sa začína falošnou stránkou CAPTCHA a funguje hlavne na firemných systémoch Windows.

## Ako sa útok začína

Obete sa dostanú na falošnú stránku s „overením, že nie ste robot“. Tá ich vyzve, aby otvorili okno Spustiť vo Windows, vložili príkaz a spustili ho, čo je trik sociálneho inžinierstva známy ako ClickFix. Namiesto priameho spustenia PowerShellu, ktorý sleduje mnoho bezpečnostných nástrojov, príkaz zneužije SyncAppvPublishingServer.vbs, podpísaný skript Microsoftu spojený s virtualizáciou aplikácií (App-V). Pri spustení cez wscript.exe tento vstavaný nástroj posúva príkazy PowerShellu ďalej cez dôveryhodnú súčasť Windows.

## Reťaz skrytých fáz

Zavádzač potom stiahne konfiguračné údaje z verejného súboru Google Kalendára vo formáte .ics, aby našiel ďalšie fázy. Jednou z nich je obrázok PNG so zašifrovaným a skomprimovaným kódom PowerShellu, ktorý sa rozbalí v pamäti. Posledná fáza stiahne a spustí program pre Windows identifikovaný ako Amatera Stealer, tiež len v pamäti. Amatera kradne z napadnutých počítačov napríklad prihlasovacie údaje uložené v prehliadačoch.

Reťaz sa zastaví, ak príkaz nespustil človek ručne, takže automatické sandboxy nevidia celý útok. Podľa Help Net Security kampaň spája podpísané súčasti Microsoftu, kontroly správania používateľa, služby tretích strán a fázy bežiace len v pamäti, aby nespustila poplach.

## Firemné ciele

Trik funguje len tam, kde je App-V prítomné a zapnuté. Platí to pre moderné verzie Windows Server a edície Enterprise a Education systémov Windows 10 a 11. V edíciách Home a Pro reťaz zlyhá, takže kampaň v praxi mieri na firemné počítače.

## Ako sa brániť

Blackpoint a Help Net Security odporúčajú:

- naučiť zamestnancov rozpoznať falošné stránky CAPTCHA
- obmedziť prístup k oknu Spustiť vo Windows
- zapnúť úplné zaznamenávanie PowerShellu a sledovať podozrivé spúšťanie
- odstrániť súčasti App-V tam, kde nie sú potrebné, alebo nastaviť upozornenia na PowerShell spustený zo skriptov App-V

Písali o tom aj: [Blackpoint Cyber](https://blackpointcyber.com/blog/novel-fake-captcha-chain-delivering-amatera-stealer/)

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/01/27/malware-delivery-via-windows-app-v-lolbin/), 27. januára 2026
