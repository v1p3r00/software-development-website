---
title: "Tíz hibát javított a Ubiquiti a UniFi OS-ben, az egyikkel a belépés is megkerülhető"
description: "Három hiba kritikus besorolású. A routerekre, átjárókra, rögzítőkre és adattárolókra UniFi OS 6.1.13 vagy újabb kell. Támadásról egyelőre nem tudni."
cover: "/images/library/lib-network-router-2/cover.webp"
coverAlt: "Vezeték nélküli router belső alkatrészei"
coverCredit: "Fotó: Mk2010 / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Wireless_router,_internal_components_(LevelOne_WBR-6002).jpg"
tags: [it-hírek, security]
date: 2026-12-31 07:42
image: /articles/ubiquiti-unifi-os-critical-flaws/share-hu.jpg
---

Tíz biztonsági hibát javított a Ubiquiti a UniFi OS-ben, a routereit, átjáróit, videórögzítőit és hálózati adattárolóit működtető rendszerben. A cég 2026. december 30-án tette közzé a 075-ös számú biztonsági közleményt. Három hiba kritikus besorolású, és az egyikkel bizonyos feltételek mellett a belépés is megkerülhető.

A Ubiquiti nem számolt be olyan támadásról, amely ezeket a hibákat használná ki. Az Arctic Wolf biztonsági cég december 30-ig nyilvános támadókódot sem talált.

## A három kritikus hiba

- **CVE-2026-162357 (10-ből 9,0 pont):** ez a belépés megkerülése. A munkamenetek nincsenek megfelelően elkülönítve, ezért ha bizonyos feltételek teljesülnek, fiók nélkül is bejuthat az eszközre az, aki a hálózaton keresztül eléri.
- **CVE-2026-162355 (9,6):** egy kevés joggal rendelkező felhasználó érzékeny adatokat olvashat ki. Ezekkel módosíthatja egy csatlakoztatott külső címtár felhasználói fiókjait.
- **CVE-2026-162356 (9,6):** a hatása ugyanaz, az oka egy hiányzó jogosultság-ellenőrzés.

A két legmagasabb pontszámú hibához kell egy meglévő, kevés jogú fiók. A belépés megkerülése alacsonyabb pontszámot kapott, viszont ahhoz fiók sem kell.

## A másik hét

Négy hiba magas besorolású. Ezekkel a támadó több jogot szerezhet az eszközön, módosíthatja a felhasználói fiókokat és a címtár beállításait, vagy engedély nélkül indíthat rendszer-visszaállítást.

Három hiba közepes besorolású. Ezek közül a CVE-2026-162362 azokat érinti, akik használt eszközt vesznek vagy adnak el. Az érintett készülékeken a hozzáférés vagy egyes beállítások a gyári visszaállítás után is megmaradhatnak. A másik kettő egy adatszivárgást lehetővé tevő adatbázishiba, illetve egy olyan hiba, amely miatt a felhasználó a visszavont jogait is megtarthatja.

## Melyik verzió biztonságos

- **UniFi OS 6.1.13 vagy újabb:** Dream Machine, Dream Router, Dream Wall, Cloud Gateway, Cloud Key, Enterprise Firewall, videórögzítők és hálózati adattárolók. A 6.1.12-es és a korábbi verziók érintettek.
- **UniFi OS 5.2.18 vagy újabb:** Express 7.
- **UniFi OS Server 6.0.27 vagy újabb:** ha a szoftvert saját gépen futtatod.

A hibákat William Berthier és Rafael Cardoso Lino (Dague Offensive), Le Nguyen Khang, a bugbunny.ai és egy @mrea-st néven ismert kutató jelentette.

Nem ez az év első nagy javítócsomagja. Júliusban a Ubiquiti [25 hibát ismertetett a UniFi-termékeiben](https://securityboulevard.com/2026/07/ubiquiti-discloses-25-security-flaws-across-unifi-ecosystem/).

## Mit jelent ez a vállalkozásodnak

A UniFi-eszközök népszerűek kis irodákban, üzletekben és szállodákban. Az átjáró dönti el, ki juthat be a hálózatra, ezért egy ottani hiba mindent veszélyeztet, ami mögötte van.

- **Frissíts most.** Nyisd meg a UniFi kezelőfelületét, nézd meg a UniFi OS verzióját, és telepítsd a frissítést. A hálózat pár percre kieshet, ezért munkaidőn kívül csináld, és előtte készíts mentést.
- **Ne feledkezz meg a kisebb eszközökről.** A Cloud Keynek, a rögzítőknek és az adattárolóknak saját UniFi OS-verziójuk van.
- **Zárd le a külső elérést.** A kezelőfelület ne legyen nyitva az egész internet felé. Távoli kezeléshez használj VPN-t.
- **Nézd át a fiókokat.** Töröld a régi felhasználókat, és ellenőrizd a rendszergazdai jogokat, főleg ha a UniFi céges címtárhoz csatlakozik.
- **Kérdezd meg az informatikusodat.** Ha más kezeli a hálózatot, kérj írásos visszaigazolást a telepített verzióról.

Ha használt eszközt vettél, előbb frissítsd, és üzembe helyezés előtt állítsd vissza újra a gyári beállításokat.

Forrás: [The Hacker News](https://thehackernews.com/2026/12/ubiquiti-patches-critical.html), [Arctic Wolf](https://arcticwolf.com/resources/blog/multiple-critical-and-high-severity-vulnerabilities-in-ubiquiti-unifi-os/)
