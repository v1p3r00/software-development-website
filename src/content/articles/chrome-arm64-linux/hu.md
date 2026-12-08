---
title: "Widevine-nal együtt megérkezett a Google Chrome az Arm64-es Linuxra"
description: "A hivatalos változat Raspberry Pi-n is fut, és a Google saját tárolóiból telepíthető."
cover: "/images/library/lib-open-source-hackathon/cover.webp"
coverAlt: "Fejlesztők laptopokon dolgoznak egy hackathonon"
coverCredit: "Fotó: Vmuru / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Junction_2015.jpg"
tags: [it-hírek, linux, web, hardver]
date: 2026-07-26 23:45
---

A Google Chrome mostantól elérhető Arm64 processzoros linuxos gépekre is, Widevine DRM-mel együtt. Az OMG! Ubuntu 2026. július 26-án arról írt, hogy az Arm64-es buildek csendben megjelentek a Google hivatalos Debian- és RPM-tárolóiban. A Google márciusban jelentette be, hogy a Chrome Arm64-es Linuxra 2026 második negyedévében érkezik.

## Hogyan lehet hozzájutni

A cikk megjelenésekor a Chrome letöltési oldala még nem hivatkozott az új buildekre, és csak az x86-64-es csomagot kínálta. Az OMG! Ubuntu úgy jutott hozzá az Arm64-es változathoz, hogy a letöltési címben az amd64-et arm64-re cserélte. A .deb csomag közvetlen címe dl.google.com/linux/direct/google-chrome-stable_current_arm64.deb. Aarch64-re Stable, Unstable és Canary buildek is vannak. A .deb telepítése hozzáadja a Google tárolóját is, így a Chrome-frissítések a szokásos rendszerfrissítésekkel együtt érkeznek.

## Tesztelve Raspberry Pi 5-ön

Az OMG! Ubuntu a Chrome 150-es verzióját tesztelte egy Ubuntu 26.04 LTS-t futtató Raspberry Pi 5-ön. A Google-fiók szinkronizálása működött a bővítményekre, könyvjelzőkre, jelszavakra és beállításokra, amit a nyílt forráskódú Chromium nem kínál. Az RPM csomagot nem próbálták ki. A buildnek más Arm64-es linuxos gépeken is működnie kell, például a Pinebook Prón, a Snapdragon X-es laptopokon, Arm-alapú munkaállomásokon és az Nvidia DGX Sparkon, de ezeket sem tesztelték.

## Widevine is jár hozzá

A leggyakorlatibb változás a Widevine, az a DRM-modul, amelyet a Netflixhez, a Disney+-hoz és a Spotifyhoz hasonló streamingszolgáltatások megkövetelnek. Az Arm64-es linuxos Chrome natív aarch64-es modulként tartalmazza. Eddig az Arm Linux felhasználóinak kerülőutakra kellett hagyatkozniuk, például a Widevine-t ChromeOS-képfájlokból kellett kinyerniük.

Az OMG! Ubuntu szerint a modul valószínűleg „Software Secure” szinten fut. Ez a Netflixet és a hasonló szolgáltatásokat 720p-re vagy 1080p-re korlátozza, 4K és HDR nélkül. A tesztben a BBC iPlayer a legmagasabb minőségben is simán futott, míg a Firefox Snap küszködött. A YouTube 1080p-ben és 2K-ban hardveres videódekódolás nélkül is akadásmentes volt. 4K-ban képkockák estek ki, amit a szerző a Pi korlátozott hardverének tulajdonított.

## Miért fontos

A Chromium és a rá épülő böngészők, például a Vivaldi, évek óta elérhetők Arm64-es Linuxra. A hivatalos Chrome azonban hiányzott, pedig a Google régóta kínálja Armra Windowson, macOS-en és ChromeOS-en. Ahogy az Arm-alapú laptopok, például a Snapdragon X-es modellek, valamint az erős Arm asztali gépek és egykártyás számítógépek egyre elterjedtebbek, a Chrome és a működő DRM hiánya az Arm Linux egyik leglátványosabb hiányossága volt.

Erről írt még a [PiunikaWeb](https://piunikaweb.com/2026/07/27/google-chrome-available-arm64-linux-devices/).

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/07/chrome-arm64-linux-available), 2026. július 26.
