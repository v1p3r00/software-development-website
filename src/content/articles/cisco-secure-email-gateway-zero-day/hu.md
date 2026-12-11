---
title: "A Cisco szerint támadók kihasználják a Secure Email Gateway egyik nulladik napi hibáját, amely root jogot ad"
description: "A CVE-2026-131530 révén hitelesítés nélkül, egy összerakott e-maillel lehet root parancsokat futtatni. A javítás az Anti-Spam motor frissítésével érkezett."
cover: "/images/library/lib-security-hacker-conf/cover.webp"
coverAlt: "Csapatok egy capture-the-flag hackerversenyen a DEF CON-on"
coverCredit: "Fotó: Tony Webster / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:DARPA_Cyber_Grand_Challenge_CTF_(Capture_the_Flag)_at_DEF_CON_24.jpg"
tags: [it-hírek, biztonság, cisco]
date: 2026-12-11 07:47
image: /articles/cisco-secure-email-gateway-zero-day/share-hu.jpg
---

A Cisco arra figyelmeztet, hogy támadók aktívan kihasználnak egy új, nulladik napi sebezhetőséget a Cisco Secure Email Gateway levélbiztonsági eszköz AsyncOS szoftverében. A CVE-2026-131530 azonosítójú hiba a termék Anti-Spam motorjában van, és lehetővé teszi, hogy egy hitelesítés nélküli, távoli támadó tetszőleges parancsokat futtasson root jogosultsággal az eszköz operációs rendszerén. A Cisco közlése szerint 2026 decemberében szerzett tudomást az aktív kihasználásról, az amerikai kiberbiztonsági ügynökség, a CISA pedig felvette a hibát az aktívan kihasznált sebezhetőségek (KEV) katalógusába.

A támadáshoz elég egy e-mail. A Cisco biztonsági közleménye szerint a támadó egy speciálisan összeállított levelet küld, amelynek bizonyos SMTP-fejléceibe kódot rejt, ezt pedig az átjáró Anti-Spam motorja dolgozza fel a levél vizsgálata közben. A The Hacker News által idézett közlemény szerint "a sebezhetőség oka az, hogy az e-mail-fejléceket feldolgozó logika nem rendelkezik elegendő védelemmel" (This vulnerability is due to insufficient protections in the email headers parsing logic). A Cisco hozzátette: "sikeres kihasználás esetén a támadók root jogosultsággal futtathatnak parancsokat" (Upon successful exploitation of this vulnerability, attackers may be able to execute commands with root privileges).

## Közepes pontszám, kritikus besorolás

A hiba CVSS-pontszáma csak 6,5, a Cisco mégis kritikus (Critical) besorolást adott neki. A cég magyarázata szerint több gyengeség láncolatáról van szó: ezek külön-külön legfeljebb közepes súlyosságúak, együtt viszont root jogosultságig vezetnek. A Cisco arra is figyelmeztetett, hogy sikeres támadás után a behatolók eltüntethetik vagy elrejthetik a kihasználás nyomait és a kompromittálásra utaló jeleket.

A hibát a Cisco belső biztonsági vizsgálat során találta meg. Azt nem árulta el, ki áll a támadások mögött, hány ügyfelet érintenek, és mit tettek a támadók a hozzáférés megszerzése után.

A sebezhetőség a fizikai és a virtuális Secure Email Gateway eszközöket egyaránt érinti, a konfigurációtól függetlenül. A Cisco Secure Email and Web Manager és a Secure Web Appliance nem érintett. A Cisco Secure Email Cloud Gateway felhőszolgáltatás ügyfeleinek nincs teendőjük, mert a Cisco a szokásos frissítési folyamat során már telepítette a javítást.

## Újraindítás nélküli javítás

A legtöbb AsyncOS-javítással ellentétben ehhez nem kell szoftverfrissítés, és az eszközt sem kell újraindítani. A hiba minden licencelt és támogatott AsyncOS-kiadásban javítva van az Anti-Spam motor 3.13.3-118-as és újabb verzióival. Ahol be van kapcsolva a motor automatikus frissítése, ott a javítás már valószínűleg megérkezett. Ahol az automatikus frissítést kikapcsolták, ott kézzel kell telepíteni.

Mivel a hibát már a javítás előtt kihasználták, a frissítés önmagában nem elég. A Cisco azt javasolja, hogy a rendszergazdák keressenek rá a rendszernaplókban a "System Security" bejegyzésekre. Ezek háromféle üzenetet tartalmazhatnak: hogy kompromittálásra utaló jelet találtak, hogy a biztonsági vizsgálat nem fejeződött be, vagy hogy nem találtak ilyen jelet. Az első két esetben a Cisco a műszaki támogatási központ (TAC) megkeresését kéri. A cég azt is javasolja, hogy az eszközön kívüli hálózati és tűzfalnaplókban is keressenek gyanús forgalmat, például váratlan feltöltést külső IP-címekre vagy letöltést ismert kártékony címekről.

A CISA az amerikai szövetségi polgári ügynökségeknek 2026. december 12-ig írta elő a javítás telepítését, ami mindössze néhány nap.

## Nem az első idei támadás a termék ellen

Nem ez az első idei támadás ugyanezen termék ellen. Szeptemberben a Cisco a CVE-2026-76461-es hibát javította, egy SQL-befecskendezést a Secure Email Gateway levélfeldolgozó kódjában, amelyet szintén nulladik napi hibaként használtak ki, és szintén root szintű parancsfuttatáshoz vezetett. A CSO Online akkor arról írt, hogy a Cisco szerint a root hozzáféréssel rendelkező támadók a naplókat is átírhatják, így az eszközön végzett ellenőrzés önmagában nem feltétlenül megbízható. A Team Cymru szakembere, Josh Picolet akkor azt mondta a lapnak: "egy root szintű, hitelesítés nélküli távoli kódfuttatás egy levelezőátjáróban nagyjából a legjobb kiindulópont, amit egy támadó kaphat" (A root-level, unauthenticated RCE in an email gateway is about as good a foothold as an attacker gets).

A levelezőátjárók azért vonzó célpontok, mert a hálózat peremén ülnek, bárkitől fogadnak leveleket az internetről, és a szervezet teljes levélforgalmát látják.

## Mit jelent ez a vállalkozásodnak

Ha saját telephelyen Cisco Secure Email Gateway eszközt üzemeltetsz, még ma ellenőrizd, hogy az Anti-Spam motor legalább 3.13.3-118-as verziójú-e, és futtasd le a Cisco által leírt naplóellenőrzést. Ha a vizsgálat kompromittálást jelez vagy nem fut le, kezeld az eszközt feltörtként: vond be a Cisco TAC-ot, nézd át az eszköz kimenő forgalmát, és cseréld le az azon áthaladó hitelesítő adatokat. A felhőalapú átjáró ügyfelei védve vannak, de érdemes megnézni, nem maradt-e valahol egy hibrid vagy teszteszköz kikapcsolt automatikus frissítéssel.

Forrás: [The Hacker News](https://thehackernews.com/2026/12/hackers-exploit-cisco-secure-email.html), [CSO Online](https://www.csoonline.com/article/4222391/critical-cisco-secure-email-gateway-zero-day-gives-attackers-root-access.html)
