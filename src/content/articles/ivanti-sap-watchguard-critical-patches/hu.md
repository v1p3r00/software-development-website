---
title: "Az Ivanti, az SAP és a WatchGuard három maximális súlyosságú, bejelentkezés nélkül kihasználható hibát javított"
description: "Az Ivanti ITSM, az SAP Commerce Cloud és az SAP Kyma API Gateway is CVSS 10,0-s hibát kapott. A WatchGuard 46 CVE-t javított tűzfalaiban és kezelőszoftverében."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Lakat és lánc egy régi ajtón"
coverCredit: "Fotó: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-hírek, biztonság]
date: 2026-12-10 07:30
---

Három széles körben használt vállalati szoftvergyártó adott ki biztonsági javításokat 2026. december 8-án, köztük három olyan sebezhetőségre, amely a CVSS skála legmagasabb, 10,0-s pontszámát kapta, és mindhárom bejelentkezés nélkül kihasználható. Az Ivanti az IT Service Management (ITSM) termékét foltozta, az SAP a Commerce Cloud és a Kyma futtatókörnyezet API Gateway komponensének hibáit javította, a WatchGuard pedig 46 CVE-t kezelt a Firebox tűzfalakban és a kezelőszoftverében, írta a The Hacker News.

Az Ivanti és a WatchGuard szerint nem észleltek a hibákat kihasználó támadást. A beszámoló nem tér ki arra, hogy az SAP hibáit kihasználták-e.

## Ivanti: távoli kódfuttatás az ITSM-ben

Az Ivanti legsúlyosabb hibája, a CVE-2026-126124 lehetővé teszi, hogy egy fiókkal sem rendelkező támadó távolról kódot futtasson. A hiba nem megbízható adatok deszerializálásából ered. Ugyanezek a javítások három, egyenként 8,8-as SQL-befecskendezéses hibát is orvosolnak, ezekhez hitelesített fiók szükséges.

Az Ivanti a felhőpéldányokat november 8-án javította a 2026.3.1.3-as verzióval. A 2025.3, 2025.4, 2026.1 vagy 2026.2 kiadást helyben futtató ügyfeleknek a december 8-án közzétett "Nov 2026 Security Patch" csomagot kell telepíteniük.

Az Ivanti a Virtual Traffic Manager (vTM) két hibáját is javította. A 9,8-as CVE-2026-141275 révén egy távoli támadó megkerülheti az adminisztrátori hitelesítést, és teljes adminjogot szerezhet. A második, CVE-2026-142393 jelű hibával egy már adminjoggal rendelkező felhasználó operációsrendszer-parancsokat futtathat. A 22.9R6 és korábbi verziók érintettek, a 22.9R7 mindkettőt javítja. A frissítésig a hozzáférést megbízható IP-címekre kell korlátozni, és az adminfelületet egy dedikált belső interfészen kell tartani. Egy hasonló vTM-megkerülést 2024-ben kihasználtak a támadók.

Az Ivanti közölte, hogy a biztonsági tesztelésében használt MI-eszközök segítettek megtalálni a hibák egy részét, azt azonban nem, hogy melyeket. A tanácsadók szerint mind a hat hibát Mohamed Elawadly és Paweł Bednarz jelentette. Nem ez az első kritikus csomag az ITSM termékhez idén: a SecurityWeek szerint szeptemberben az Ivanti nyolc hibát javított a Neurons for ITSM-ben, ebből hatot kritikusnak minősítettek.

## SAP: két CVSS 10,0-s hiba

Az SAP decemberi javítócsomagja 32 új biztonsági közleményt, két GitHub-tanácsadót és négy korábbi közlemény frissítését tartalmazza, összesen nyolc kritikus bejegyzéssel.

- **CVE-2026-120171:** az SAP Commerce Cloud COM_CLOUD 2211-JDK21 telepítéseit érinti, ahol a yForms modulok be vannak kapcsolva, és egy konfigurációs probléma kívülről elérhetővé teszi a komponenst. Egy hitelesítés nélküli támadó jogosulatlan műveleteket végezhet, például tartalmat módosíthat. A javítás a 2211-jdk21.21 csomag, az alkalmazásokat újra kell építeni és telepíteni.
- **CVE-2026-120164:** az SAP BTP Kyma Runtime API Gateway hibája. Ha engedékeny és szigorú APIRule v2 szabályok átfedik egymást, az átjáró nem kényszeríti ki helyesen a jogosultságkezelést, így hitelesítés nélküli felhasználók olvashatják vagy módosíthatják a háttérrendszer adatait. A 3.12.1 és korábbi verziók érintettek, a 3.12.2 javítja.

Az Onapsis biztonsági cég szerint három általa jegyzett közlemény az XBOW-val közös munkából született, azt azonban nem mondta meg, hogy a hibákat MI találta-e.

## WatchGuard: tűzfalak és kezelőszerver

A WatchGuard 46 CVE-je a Firebox tűzfalakon futó Fireware OS-t és a WatchGuard System Managert (WSM) érinti. A tűzfalak frissítése nem javítja a WSM-et, amelyhez külön, 2026.5-ös verzióra kell frissíteni.

A WSM-ben a CVE-2026-142511 (CVSS 9,9) révén egy hitelesítés nélküli távoli támadó egy elérhető kezelőfelületen keresztül érzékeny konfigurációs adatokat olvashat, és módosíthatja a szerver beállításait vagy a hitelesítőadat-tár bejegyzéseit. A CVE-2026-129093 (CVSS 9,3) hitelesítés nélküli hozzáférést ad a Log Server tárolt titkosítási kulcsaihoz és a CA által aláírt tanúsítványokhoz a privát kulcsaikkal együtt.

A tűzfalakon a CVE-2026-93887 (CVSS 9,3) egy hitelesítés előtti memóriasérülés a VPN-kódban, amely kódfuttatáshoz vezethet azokon az eszközökön, ahol a Mobile VPN IKEv2-vel és EAP-MSCHAPv2-vel működik. A CVE-2026-133164 (CVSS 9,3) egy heap-hiba az iked VPN-folyamatban, amelyhez nem kell különleges beállítás. Ugyanennek a folyamatnak egy korábbi hibáját 2025-ben kihasználták. A CVE-2026-129183 (CVSS 9,5) lehetővé teszi, hogy egy központilag kezelt Firebox és a Management Server közötti hálózati útvonalon lévő támadó összeomlassza a kapcsolódási folyamatot, és esetleg root jogosultsággal kódot futtasson. A javítás a Fireware 2026.5-ben vagy a 12.12.5-ben érhető el, a T15 és T35 modellekre azonban a 12.0 vagy újabb rendszer esetén nincs javított kiadás a CVE-2026-129183-hoz. A WatchGuard egyik tanácsadója sem tartalmaz kerülőmegoldást.

## Mit jelent ez a vállalkozásodnak

Mindegyik termék érzékeny ponton működik: az ügyfélszolgálati rendszerek felhasználói és eszközadatokat tárolnak, a Commerce Cloud webáruházakat futtat, az API-átjárók a háttérrendszereket védik, a tűzfalak pedig a hálózat peremét. Az ilyen termékek bejelentkezés nélkül kihasználható hibái a részletek terjedése után gyorsan vonzzák a támadókat, ahogy azt korábbi Ivanti- és WatchGuard-esetek is mutatták.

Teendők az informatikai csapatodnak: telepítsd az Ivanti helyi ITSM javítását, és ellenőrizd, hogy a felhőpéldányok legalább 2026.3.1.3-as verziót futtatnak. Frissítsd a vTM-et 22.9R7-re, nézd meg, hogy az SAP yForms kívülről elérhető-e, és telepítsd újra a javítással. Frissítsd a Kyma API Gateway-t, vizsgáld át az átfedő APIRule v2 szabályokat, és frissítsd a WatchGuard tűzfalakat és a WSM-et is. Ha T15 vagy T35 Fireboxot használsz, figyeld, mikor érkezik javítás a CVE-2026-129183-hoz.

Forrás: [The Hacker News](https://thehackernews.com/2026/12/ivanti-sap-and-watchguard-patch.html), [SecurityWeek](https://www.securityweek.com/ivanti-patches-critical-flaws-across-enterprise-security-products/)
