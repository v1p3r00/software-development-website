---
title: "Megjelent az OpenSSH 10.7: P-384 lett az új kulcsok alapja, és több tucat biztonsági hibát javít"
description: "A december 28-i kiadás a posztkvantum aláírásokat részesíti előnyben, sok szabályt szigorít, és bejelenti a tömörítés kivezetését. Előbb teszteld."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop képernyője, terminálablakban Linux rendszerfrissítés fut"
coverCredit: "Fotó: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-hírek, open-source, security, linux]
date: 2026-12-29 07:40
image: /articles/openssh-10-7-released/share-hu.jpg
---

Az OpenSSH projekt 2026. december 28-án kiadta a 10.7-es verziót. A kiadási jegyzet szerint több változás van benne, mint a 2025-ös kiadásokban összesen. Több tucat biztonsági javítást és több tucat olyan módosítást tartalmaz, amely meglévő beállításokat ronthat el.

A legtöbb rendszergazda az OpenSSH-val lép be távoli szerverekre, és ezzel másol közöttük fájlokat. Szinte minden Linux-rendszer része, és macOS-en, valamint Windowson is fut.

## Miért van egyszerre ennyi javítás

A fejlesztők azt írják, hogy nagy számban kaptak biztonsági hibajelentéseket, és ezek közül sokat AI-modellek találtak. Szívesen veszik őket, ha egy ember átnézte a jelentést, és tesztet vagy javítást is mellékelt. Mivel ugyanazokat a hibákat többen is megtalálják egymástól függetlenül, egyelőre sűrűbben adnak ki új verziót.

A jelentések közül sokat az Anthropic, a Claude nevű AI-modell készítője küldött. A bejelentők között van még Christopher Liebchen, a HUMAIN-nél dolgozó Mohammed Alquraini és a Nokiától Graziano Stefani.

## A legsúlyosabb javítások

- **Egy ellenséges szerver megtámadhatta a klienst.** Távolról kihasználható memóriahibáról van szó, amely csak a kapcsolatmegosztás `-O proxy` módjában jelentkezett. Ez nem az alapbeállítás.
- **Kerberos-jegy kicserélése.** A szerver és a Kerberos beléptető szolgáltatása közé álló támadó kicserélhetett egy jegyet. Ehhez érvényes belépési adatokra is szüksége volt.
- **Kulcsellenőrzés DNS-en át.** Bizonyos beállításnál egy rosszindulatú DNS-feloldó megbízhatónak mutathatott egy hamis szervert.
- **Visszavont kulcsok.** Több olyan rést bezártak, ahol a kliens nem vette teljesen figyelembe a visszavontnak jelölt kulcsokat.

## Felkészülés a kvantumszámítógépekre

A projekt a lehető leggyorsabban szeretné segíteni az átállást a posztkvantum titkosításra. A 10.7 egy kombinált aláírást hoz, az ML-DSA-87 és az ECDSA P-384 párosát, és alapból az ilyen hibrid aláírásokat részesíti előnyben.

A hétköznapokban az `ssh-keygen` változását fogod észrevenni. Ha nem adsz meg típust, mostantól P-384 görbére épülő ECDSA-kulcsot készít, eddig ed25519-et készített. Nézd meg, hogy a régebbi eszközeid és szolgáltatásaid elfogadják-e.

## Mi romolhat el

- A parancssorban megadott gép- és felhasználónevekben nem lehet helyettesítő vagy a shell számára különleges karakter. A konfigurációs fájlokban ezek továbbra is megengedettek.
- A `%C` és a `%j` jelölés értékét másképp számolja, ezért a régi verzió által hagyott socketek nem fognak egyezni.
- Ha a `KnownHostsCommand` hibára fut, a kapcsolat megszakad.
- A `RequiredRSASize` korlát a tanúsítványkiadók kulcsaira is érvényes.
- Az `scp` legfeljebb 64 mappaszint mélyre megy.

## Mi tűnik el később

A tömörítést több lépésben kivezetik, mert a fejlesztők szerint a kriptográfiai gondjai nem javíthatók. Első lépésként a szerveren lesz alapból kikapcsolva. A régebbi kulcscsere-eljárásokat is szigorúbban tiltják majd.

## Mit jelent ez a vállalkozásodnak

Ne telepítsd ezt a verziót egyszerre minden szerverre. Próbáld ki egy tesztgépen, és közben tarts nyitva egy másik munkamenetet vagy konzolos hozzáférést, hogy ne zárhasd ki magad. Ellenőrizd a mentő szkripteket, az automatikus telepítéseket és az olyan eszközöket, mint a routerek, mert ezeket a kapcsolatokat senki sem figyeli.

A legtöbb cég a Linux-disztribúcióján keresztül kapja meg a javításokat, gyakran régebbi verziószám alatt. A disztribúció biztonsági közleményeiből derül ki, mi került bele.

Forrás: [OpenSSH kiadási jegyzet](https://www.openssh.org/releasenotes.html)
