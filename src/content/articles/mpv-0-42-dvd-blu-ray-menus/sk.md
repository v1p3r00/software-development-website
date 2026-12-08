---
title: "mpv 0.42 prehrá menu DVD aj Blu-ray"
description: "Prehrávač pridáva navigáciu v menu DVD, Blu-ray menu HDMV a BD-J, DVD-Audio a HDR na Waylande."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Nálepky a odznaky o Linuxe a slobodnom softvéri na stole"
coverCredit: "Foto: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-správy, linux, open source, video]
date: 2026-11-05 18:45
---

Open-source prehrávač médií mpv vydal verziu 0.42 s podporou ponúk DVD a Blu-ray, formátu DVD-Audio a priameho prehrávania obrazov diskov. O vydaní informoval web OMG! Ubuntu 5. novembra 2026 v článku s podpisom Joey Sneddon a zdôraznil, že mpv 0.42 už vie prechádzať ponukami DVD.

## Konečne ponuky diskov

Podpora ponúk bola dlho jednou z mála vecí, pre ktoré museli používatelia mpv siahnuť po inom prehrávači. Verzia 0.42 pridáva prechádzanie ponúk DVD a oboch systémov ponúk Blu-ray: jednoduchších ponúk HDMV a systému BD-J založeného na Jave, ktorý používa veľa komerčných diskov. Ponuky BD-J potrebujú nainštalovanú Javu.

Prehrávač pridáva aj podporu DVD-Audio, zvukového formátu s vyšším rozlíšením, a dokáže priamo prehrávať záložné kópie DVD a Blu-ray diskov vo formáte `.iso`. Podľa článku ich netreba najprv pripojiť, čo je praktické.

## Rýchlejší streaming a Wayland

Nový sieťový backend založený na libcurl prináša HTTP/2, HTTP/3 a opätovné použitie spojení. Podľa zdroja sa streamy môžu spúšťať rýchlejšie alebo bežať plynulejšie. Voľba `--tls-verify` je teraz predvolene zapnutá, takže kontrola certifikátov prebieha bez ďalšieho nastavovania.

Na linuxových desktopoch mpv pridáva správu relácií vo Waylande. Okno môže dostať názov cez `--wayland-session=` a neskoršie okno s rovnakým názvom môže zaujať jeho miesto. Správa farieb vo Waylande už funguje bez Vulkanu a zlepšila sa signalizácia farebného priestoru HDR pri priamom výstupe DRM.

## Ďalšie zmeny

Poznámky k vydaniu uvádzajú množstvo ďalších noviniek:

- podpora titulkov YouTube SRV3 cez knižnicu subrandr
- podpora rozširujúcej vrstvy Dolby Vision Profile 7 v renderovači gpu-next
- programy MPEG-TS a kvalitatívne varianty HLS na výber ako edície
- plávajúce rozloženie ovládania na obrazovke s ikonami Microsoft Fluent
- kontextová ponuka pravého tlačidla, nastaviteľná v novom súbore `menu.conf`
- prepracované terminálové video výstupy pre sixel, kitty a tct
- backend D3D11 pre libmpv a filter AMD Frame Rate Conversion
- prepísaná kompenzácia posunu zvuku v režime display-sync

## Ako ho získať

Tvorcovia balíkov pre linuxové distribúcie potrebujú na zostavenie FFmpeg 6.1 a libplacebo 7.387.0 alebo novšie. Podľa webu OMG! Ubuntu môžu používatelia Ubuntu 26.10 získať balík DEB z neoficiálneho repozitára Fruit APT. Zostavenia pre ostatné systémy sú odkázané zo stránky vydania projektu na GitHube.

Kto má ešte poličku plnú diskov alebo si ich ukladá do súborov ISO, po aktualizácii už nepotrebuje mať nainštalovaný druhý prehrávač. Mpv sa často používa samostatne aj ako prehrávací engine v iných aplikáciách, takže nové funkcie sa rozšíria ďalej, keď sa tieto projekty aktualizujú.

Písali o tom aj [mpv na GitHube](https://github.com/mpv-player/mpv/releases/tag/v0.42.0).

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/11/mpv-4-20-released), 5. novembra 2026
