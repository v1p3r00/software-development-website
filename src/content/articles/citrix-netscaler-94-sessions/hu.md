---
title: "Nyolc másodperc alatt 94 frissítetlen Citrix-átjárón szerzett belépést egy támadó"
description: "A SOCRadar egy nyitva hagyott mappában találta meg a támadó fájljait. A kihasznált CVE-2026-19490 hibára augusztus óta van javítás."
cover: "/images/library/lib-network-router/cover.webp"
coverAlt: "Wi-Fi router külső antennákkal"
coverCredit: "Fotó: Dinkun Chen / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:ASUS_Wi-Fi_ROUTER_TUF_6500.jpg"
tags: [it-hírek, security, vulnerabilities]
date: 2026-12-31 07:40
image: /articles/citrix-netscaler-94-sessions/share-hu.jpg
---

Egy ismeretlen támadó 2026. december 24-én nyolc másodperc alatt 94 Citrix NetScaler eszközön szerzett érvényes munkamenetet, közölte a SOCRadar biztonsági cég. A támadás a CVE-2026-19490 azonosítójú kritikus hibára épült, amellyel meg lehet kerülni a bejelentkezést. A Citrix [már augusztusban kiadta a javítást](/hu/articles/citrix-netscaler-cve-2026-19490/), ezeket az eszközöket tehát nagyjából négy hónapja nem frissítették.

A NetScaler a céges hálózat szélén áll, és távoli hozzáférést ad a dolgozóknak. Aki érvényes munkamenetet szerez rajta, azt az eszköz bejelentkezett felhasználónak tekinti.

## Tizennyolc perc szenteste reggelén

A SOCRadar azért tudta végigkövetni a műveletet, mert a támadó egy bárki számára elérhető mappában hagyta a keresések eredményeit, a szkripteket, a naplókat és egy jelentést.

Az első keresés UTC szerint 06:45-kor indult. A listán 9337 NetScaler-cím szerepelt 69 országból, közülük 98 bizonyult sebezhetőnek. Ezekből 94 adott vissza érvényes munkamenet-sütit. 07:03-ra a támadó minden célpontot több hibára is ellenőrzött, megszerezte a munkameneteket, megpróbált teljes jogú programot elhelyezni az eszközökön, és elmentett egy orosz nyelvű jelentést.

A sebezhető eszközök többsége Németországban, Tajvanon, Hongkongban, Ausztriában, Franciaországban, Spanyolországban, Svájcban, Dél-Koreában és az Egyesült Arab Emírségekben volt.

## Ami nem sikerült

Hat átjárón a támadó tovább ment, és újabb hibákkal, köztük a CVE-2026-88771-gyel próbált teljes irányítást szerezni. A SOCRadar szerint ez kudarcot vallott. Az ezekre épülő [szeptemberi támadásokról](/hu/articles/netscaler-zero-day-cve-2026-88772/) korábban írtunk.

Kevesebb mint egy tucat esetben azt is kipróbálta, továbbít-e az átjáró kéréseket külső weboldalak felé. Kettő a jelek szerint továbbított. Arra nincs nyom a fájlokban, hogy belső céges rendszerekig is eljutott volna.

## Az automatizálás adja a sebességet

A támadó kilétét nem ismerik. A tempó, a jelentés megfogalmazása és a kódban hagyott nyomok a SOCRadar szerint arra utalnak, hogy AI-ügynök is segíthetett. Ez csak értékelés, bizonyíték nincs rá.

A cég kiemeli, hogy a műveletben semmi új nem volt. A támadókódok már nyilvánosak voltak. Az automatizálás annyit tesz hozzá, hogy a lista összes címét végig lehet próbálni. Mivel a mappa nyitva volt, az eredményekhez mások is hozzájuthattak.

Ugyanezen a napon valaki [a Citrix Endpoint Management felhőszolgáltatásba is betört](/hu/articles/citrix-endpoint-management-breach/). A beszámolók nem kötik össze a két esetet.

## Mit jelent ez a vállalkozásodnak

Ha a céged NetScalert használ a távoli eléréshez, kérdezd meg az informatikusodat, pontosan melyik verzió fut rajta, és mikor frissítették utoljára.

- **Frissíts most.** Az augusztusi javítás a 14.1-73.32-es és a 13.1-63.21-es verzióban van. A későbbi hibákhoz újabb kiadás kell, ezért a legfrissebbet telepítsd.
- **Frissítés után zárj le minden aktív munkamenetet.** A lopott munkamenet különben érvényes maradhat.
- **Nézd át a naplókat.** Olyan belépéseket keress december 24-től, amelyekhez nem tartozik valódi felhasználói tevékenység.
- **Ha az eszköz eddig nem volt frissítve,** kezeld úgy, mintha feltörték volna, és vizsgáltasd meg.
- **Ne bízz abban, hogy a céged túl kicsi.** Ez a támadó egy listán ment végig, a méret nem számított.

Forrás: [The Hacker News](https://thehackernews.com/2026/12/hacker-exploits-critical-citrix.html), [Rapid7](https://rapid7.com/blog/post/etr-cve-2026-19490-critical-vulnerability-affecting-citrix-netscaler-adc-and-netscaler-gateway)
