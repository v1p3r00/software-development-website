---
title: "Nix-frissítőnek álcázott, hátsó ajtónak tűnő programot talált a laptopján egy NixOS-felhasználó"
description: "A program a saját mappában ült, és egy külső szerverhez kapcsolódott. Két hónap után sem tudni, hogyan került a gépre."
cover: "/images/library/lib-hw-laptop/cover.webp"
coverAlt: "Háttérvilágítású laptop-billentyűzet"
coverCredit: "Fotó: Gre123gr / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Backlit_Laptop_Keyboard.jpg"
tags: [it-hírek, linux, security, nixos]
date: 2026-12-27 07:38
image: /articles/nixos-laptop-fake-update-backdoor/share-hu.jpg
---

Egy NixOS-felhasználó hátsó ajtónak tűnő programot talált a laptopján, amely nix-update nevű szolgáltatásnak álcázta magát. A yueyinqiu néven író felhasználó 2026. október 27-én nyitott róla témát a NixOS hivatalos fórumán. A beszélgetés december 25-én és 26-án újra megélénkült, de továbbra sem tudni, hogyan jutott be a program.

Ez egyetlen ember beszámolója. A témában más áldozat nem jelentkezett, és a NixOS csapatának állásfoglalását sem láttuk benne.

## Mit talált a felhasználó

A gyanús fájl egy 12 MB-os program volt a felhasználó saját mappájában, olyan könyvtárban, amely látszólag a Nixhez, a NixOS csomagkezelőjéhez tartozik. Két systemd-bejegyzés, egy szolgáltatás és egy időzítő indította el. Egyik sem a felhasználó saját beállításaiból származott.

A fájldátumok október 22-i, 22:04 és 22:07 közötti telepítésre utalnak. A parancselőzményekben és a belépési naplókban nincs hozzá illő nyom. A felhasználó maga is jelzi, hogy a dátumok és az emlékei pontatlanok lehetnek.

A megfigyelés szerint a program többször is titkosított kapcsolaton keresett egy külső szervert, és nem ellenőrizte annak tanúsítványát. Egy DeepSeek AI-modell segítségével készült elemzés a ligolo-ng módosított változatának nevezte. Ez rejtett hálózati alagutak építésére való eszköz. Az elemzés távoli parancsokat és fájlátvitelt is felsorolt a funkciók között. Mindez egy AI-modell válasza, független megerősítése nincs.

A ClamAV nem talált semmit. A VirusTotalon később néhány motor, köztük a Microsofté, megjelölte a fájlt.

## Korábban is kezdődhetett

A felhasználó egy második szolgáltatás nyomaira is rábukkant, amely az fwupd nevét viselte. Az fwupd valódi linuxos eszköz a firmware frissítésére. Ez a szolgáltatás is kártevőnek tűnik, de addigra eltűnt. Egy másik fórumozó hangsúlyozta, hogy az igazi fwupd bekapcsolása nem okoz ilyen fertőzést.

Az egyik lehetséges szál, hogy a felhasználó október 22-én egy AI-asszisztenssel készített csomagot a FastGithub nevű programból. Más egy AI-proxyszolgáltatásra gyanakodott. Egyik sem bizonyított.

## Mit javasolnak mások

A felhasználó minden kulcsot lecserélt, és november 3-ig újratelepítette a rendszert. December végén már a megelőzésről folyt a szó:

- legyen gyanús minden szolgáltatás és program, amely nem a Nix tárolójából származik, bár a fejlesztői környezetek sok kivételt szülnek
- az AI-s kódolóasszisztensek és az ismeretlen projektek homokozóban vagy virtuális gépben fussanak
- az auditd, amely naplózza a rendszer változásait, már a baj előtt legyen bekapcsolva

A tstromberg nevű felhasználó december 26-án azt írta, hogy az Atomdrift Scan nevű keresője október óta felismeri a mintát.

## Mit jelent ez neked

A NixOS konfigurációs fájlokban írja le az egész rendszert, ezért könnyű újraépíteni. A saját mappád más eset. A fiókod alatt futó program rendszergazdai jog nélkül is elhelyezhet ott fájlokat és indíthat szolgáltatásokat, és ez más Linux-rendszerekre is igaz.

A saját szolgáltatásaidat és időzítőidet ezekkel a parancsokkal listázhatod:

```
systemctl --user list-units --type=service
systemctl --user list-timers
```

Egy ismeretlen bejegyzés még nem bizonyít támadást, ezért előbb nézz utána, mihez tartozik. Ha tényleg kártevőt találsz, válaszd le a gépet a hálózatról, egy tiszta eszközről cseréld le a jelszavakat és a kulcsokat, majd telepítsd újra a rendszert. Egyetlen fájl törlése nem elég.

Forrás: [NixOS Discourse](https://discourse.nixos.org/t/found-a-backdoor-on-my-nixos-laptop-disguised-as-a-nix-update-service/80793)
