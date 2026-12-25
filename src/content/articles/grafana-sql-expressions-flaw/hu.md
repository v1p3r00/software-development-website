---
title: "Kritikus hibát javított a Grafana, egy megtekintői fiók is elég a támadáshoz"
description: "A 9,2 pontos CVE-2026-142621 leállíthatja a Grafana szervert, és talán kódfuttatásra is alkalmas. A 13.1.0-tól az érintett funkció alapból be van kapcsolva."
cover: "/images/library/lib-hw-server-2/cover.webp"
coverAlt: "Kábelek egy szerver hátoldalán"
coverCredit: "Fotó: Jemimus / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Server_cabling_-_IMG_3460.jpg"
tags: [it-hírek, open-source, vulnerabilities]
date: 2026-12-25 07:13
image: /articles/grafana-sql-expressions-flaw/share-hu.jpg
---

Kritikus hibát javított a Grafana Labs a népszerű, nyílt forráskódú felügyeleti és műszerfalszoftverében. A 2026. december 22-én közzétett, 9,2-es CVSS-pontszámú CVE-2026-142621 révén egy csak olvasási jogú, Viewer szerepkörű felhasználó is leállíthatja a szervert, és talán kódot is futtathat rajta. Ahol a névtelen látogatók is Viewer szerepet kapnak, ott még fiók sem kell hozzá.

## Mi a hiba

A sebezhetőség az SQL Expressions funkcióban van, amely a Grafana szerveren futtat SQL-lekérdezéseket az adatforrásokból kapott eredményeken. Két művelet összeakadhat, ezt nevezik versenyhelyzetnek, és egy erre a célra írt lekérdezés így megsértheti a szerver memóriáját.

A Grafana közleménye szerint a hibával tetszőleges kód is futtatható lehet a Grafana folyamat jogaival. Ez egyelőre figyelmeztetés: a The Hacker News azt írja, hogy a kódfuttatást nyilvánosan még senki sem mutatta be, és december 22-ig az amerikai CISA sem tudott támadásról. A hibát a Grafana szerint az OpenAI jelentette.

## Kit érint

- A Grafana 13.1.0-tól az SQL Expressions alapból be van kapcsolva, így ezek a telepítések a frissítésig sebezhetők.
- A korábbi verziók csak akkor, ha valaki bekapcsolta a `sqlExpressions` kapcsolót.

A CVE-bejegyzés verziólistáját érdemes óvatosan kezelni. Csak a 12.1.10, a 12.2.8, a 12.3.6, a 12.4.2 és a 13.0.0 szerepel benne, és kimaradtak olyan kiadási ágak, amelyekben a funkció alapból aktív. A The Hacker News azt tanácsolja, hogy a hiányzó verziót se tekintsük biztonságosnak.

A bejegyzés a Grafana OSS-t és a Grafana Enterprise-t nevezi meg. A felhőben üzemeltetett szolgáltatásokról nem szól, ezért ha ilyet használsz, kérdezd meg a szolgáltatót.

Egy külső linken megosztott műszerfal önmagában nem nyitja meg ezt az utat, mert a Grafana dokumentációja szerint az ilyen linkeken át nem lehet tetszőleges lekérdezést futtatni.

## Frissítés és kerülőút

A Grafana hat kiadási ághoz adott ki javítást, és mindegyik kiadási jegyzetében szerepel a CVE-2026-142621. A 12.1-es, 12.2-es és 12.3-as ág már nem kap frissítést, így javítást sem, ezekről támogatott ágra kell váltani. A 13.0 támogatása 2027. január 9-én jár le.

Ha nem tudsz azonnal frissíteni, a Grafana szerint a funkció kikapcsolása is megelőzi a bajt. Ehhez a konfigurációs fájl `[feature_toggles]` szakaszába a `sqlExpressions = false` sor kell. Előtte nézd meg, használják-e a paneljeid, a riasztásaid vagy a rögzítési szabályaid, mert azok leállhatnak.

Az új kiadások összesen kilenc sebezhetőséget orvosolnak. Kettő még kiemelkedik: a 7,6 pontos CVE-2026-130389 az Explore felületen enged idegen szkriptet futtatni, a 7,1 pontos CVE-2026-130388 révén pedig egy Editor rendszergazdai jogot szerezhet egy műszerfalon.

## Mit jelent ez a vállalkozásodnak

A Grafana gyakran hozzáfér adatbázisokhoz, naplókhoz és szervermetrikákhoz, ezért értékes célpont. Ellenőrizd a verziódat, és keresd meg a kiadási jegyzetében a CVE-számot. Utána nézd át, ki tud belépni: töröld a régi Viewer fiókokat, kapcsold ki a névtelen hozzáférést, ha nem kell, és tedd a felületet VPN vagy egységes bejelentkezés mögé. A csak olvasási jogú fiók ártalmatlannak tűnhet, ezzel a hibával viszont elég a felügyelet megbénításához.

Források: [The Hacker News](https://thehackernews.com/2026/12/grafana-patches-critical-sql.html), [Grafana Labs](https://grafana.com/security/security-advisories/cve-2026-142621)
