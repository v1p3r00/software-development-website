---
title: "Két Linux TCP/IP use-after-free hiba root jogot ad egy alacsony jogosultságú felhasználónak, user namespace nélkül"
description: "A kernel socketkódjában talált CVE-2026-143204 és CVE-2026-143466 helyi jogosultságemelést tesz lehetővé. A javítások upstream kész, a Debian frissített, a Red Hat vitatja a súlyosságot."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Linuxos és szabad szoftveres matricák és kitűzők egy asztalon"
coverCredit: "Fotó: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-hírek, linux, linux-kernel, biztonság]
date: 2026-12-12 07:20
image: /articles/linux-tcp-ip-bugs-root/share-hu.jpg
---

A Linux kernel TCP/IP socketkódjában talált két sérülékenység lehetővé teszi, hogy egy átlagos helyi felhasználó root jogosultságot szerezzen, és sok újabb kernelexploittal ellentétben ehhez nincs szükség user namespace-ekre. A hibákat Hyunwoo Kim kutató jelentette, azonosítójuk CVE-2026-143204 és CVE-2026-143466, CVSS-pontszámuk 7,8. A javítások bekerültek a fő kernelágakba, a részletek december 9-én, szerdán jelentek meg az oss-security levelezőlistán. A The Hacker News december 10-én számolt be a felfedezésről.

Mindkét hiba use-after-free típusú. Egy socket megőrzi egy korábbi szerepköréből vagy címcsaládjából származó állapotát, és a későbbi műveletek így már felszabadított memóriát érhetnek el. Ha a támadó befolyásolja, mi kerül erre a felszabadított memóriaterületre, egy normál fiókból root jogig juthat.

## „Use-After-Rebirth”

Kim „Use-After-Rebirth” néven foglalta össze a kutatást, és összesen hét hibát ír le, mindegyikhez saját exploittal. Ezek közül egyelőre csak kettő kapott CVE-azonosítót. „Ez a két javítás kezeli az ebbe a hibaosztályba tartozó sérülékenységek nagy részét, de néhány még megmaradt” (These two patches address most of the vulnerabilities in this bug class, though some remain), írta Kim. A fennmaradó hibákat nyilvánosan még nem ismertették.

Az érintett hálózati kód a 2005-ös 2.6.12-es kernelig nyúlik vissza, bár az egyes hibák különböző időpontokban kerültek bele.

A védekezők szemszögéből az a figyelemre méltó, hogy nincs szükség namespace-re. Sok disztribúció és megerősített rendszer éppen azért korlátozza a jogosultság nélküli user namespace-eket, mert rengeteg kernelexploit ezekre épül. Ez a védekezés itt nem segít.

## Az exploitokkal kapcsolatos állítások

Egy nyilvános exploit az Ubuntu 26.04-et célozza a 7.0.0-30-generic kernellel, és a beszámolók szerint egy normál fiókból root shellt ad. Kim konténerből való kitörést is állít, de nem nevezte meg, milyen futtatókörnyezet, gazdagép vagy beállítás kell hozzá. Ezeket az eredményeket független fél még nem reprodukálta.

A The Hacker News szerint a CVE-2026-143204 egy hétköznapi alkalmazásnak is root hozzáférést adott egy One UI 9.5 béta firmware-t futtató Samsung Galaxy S26 Ultrán. Kim az androidos exploitot visszatartja, amíg a Galaxy-eszközök javítást nem kapnak, és csak a hash-ét tette közzé.

A nyilvánosságra hozatalkor nem volt nyilvános bizonyíték arra, hogy a hibákat valós támadásokban kihasználták volna.

## Javítások és vita a súlyosságról

A Debian már kiadta a javított csomagokat: a Debian 12-höz a 6.1.194-1, a Debian 13-hoz a 6.12.121-1 verziót. Az Ubuntu nyilvántartása a The Hacker News cikkének megjelenésekor még mindkét hibát javítatlanként jelölte. Az 5.10-es és 5.15-ös hosszú távú támogatású kernelágakat a múlt héten kivezették, ezeknek a felhasználóinak támogatott ágra vagy a javítást visszaportoló gyártói kernelre kell váltaniuk.

A második javítás a régi IPV6_ADDRFORM socketopciót is eltávolítja. A kernelfejlesztők szerint a mai dual-stack szoftvereknek nincs rá szükségük. A kernel nyilvántartásai azt is megjegyzik, hogy a kód ezen részében az utóbbi időben megszaporodtak az automatizált és AI-alapú hibajelentések, ami részben megmagyarázza, miért döntöttek a karbantartók a régi viselkedés eltávolítása vagy tiltása mellett a kerülőmegoldások helyett.

A Red Hat másként látja a súlyosságot. Mindkét hibát közepesnek (Moderate) minősíti, a hatást szolgáltatásmegtagadásként írja le, és szerinte egyik sem ad magasabb jogosultságot. A saját oldalain ugyanakkor egy előzetes, 7,8-as CVSS-vektor szerepel magas bizalmassági és integritási hatással, ami nem egyezik ezzel a besorolással.

## Mit jelent ez a vállalkozásodnak

A helyi jogosultságemelési hibák ott számítanak a legtöbbet, ahol nem megbízható kód vagy sok felhasználó osztozik egy kernelen. Elsőként a többfelhasználós szervereket, a konténergazdákat, a Kubernetes-node-okat és a pull requestekből buildelő CI-futtatókat kell megnézni. Ezeken egyetlen feltört fiók vagy rosszindulatú build feladat a teljes gép feletti irányításhoz vezethet.

Nézd meg a disztribúciód biztonsági nyilvántartásában mindkét CVE-t, és ütemezd be a kernelfrissítést és az újraindítást. Ne számíts a namespace-korlátozásokra kerülőmegoldásként, mert az exploitoknak nincs rájuk szükségük. Ha még 5.10-es vagy 5.15-ös kernelt futtatsz, most tervezd meg az átállást egy támogatott ágra.

Forrás: [The Hacker News](https://thehackernews.com/2026/12/two-new-linux-tcpip-bugs-give-low.html), [Use-After-Rebirth leírás](https://github.com/V4bel/UAR), [Debian security tracker](https://security-tracker.debian.org/tracker/CVE-2026-143466)
