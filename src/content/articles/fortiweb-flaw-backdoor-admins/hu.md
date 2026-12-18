---
title: "Kritikus FortiWeb-hibán át hoznak létre rejtett adminfiókokat a támadók, a javítás után is megmaradnak"
description: "A 9,8-as súlyosságú CVE-2026-142383 révén a támadók admin fiókokat hoznak létre és konfigurációt lopnak. A frissítés a már létrehozott fiókokat nem törli."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Lakat és lánc egy régi ajtón"
coverCredit: "Fotó: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-hírek, biztonság, fortinet, waf]
date: 2026-12-18 07:44
image: /articles/fortiweb-flaw-backdoor-admins/share-hu.jpg
---

Támadók kihasználják a Fortinet FortiWeb webalkalmazás-tűzfalának kritikus hitelesítésmegkerülési hibáját, hogy jogosulatlan rendszergazdai fiókokat hozzanak létre, és ezek a fiókok a javítás telepítése után is működnek. A Lava Security kutatói 2026. december 15-én látták az első támadásokat, kevesebb mint egy héttel azután, hogy a Fortinet kiadta a javításokat, írja a BleepingComputer és a The Hacker News.

## A hiba

A CVE-2026-142383 azonosítójú hiba CVSS-pontszáma 9,8. A Fortinet közleménye a kezelőfelület útvonalbejárási (path traversal, CWE-22) hibájaként írja le, amely lehetővé teheti, hogy egy távoli, nem hitelesített támadó megkerülje a bejelentkezést, és rendszergazdaként hajtson végre kéréseket. A gyakorlatban a támadó egy belső FortiWeb-végpontra küld speciálisan összeállított HTTP-kéréseket, és bejelentkezés nélkül végez admin műveleteket.

A BleepingComputer szerint a hibát Gwendal Guegniaud, a Fortinet termékbiztonsági kutatója találta meg a Claude Mythos MI-modell segítségével. A Fortinet december 9-én hozta nyilvánosságra és javította. A közlemény akkor még nem említett aktív kihasználást.

## Érintett és javított verziók

- FortiWeb 8.0.2-től 8.0.5-ig: frissítés 8.0.6-ra vagy újabbra
- FortiWeb 7.6.5-től 7.6.9-ig: frissítés 7.6.10-re vagy újabbra
- FortiWeb 7.4.10-től 7.4.13-ig: frissítés 7.4.14-re vagy újabbra
- FortiWeb 7.2.12: frissítés 7.2.13-ra vagy újabbra

## Mit csináltak a támadók

A Lava szerint december 13. körül jelent meg nyilvános támadókód. A cég csapdarendszere (honeypot) december 15-én állt üzembe, és két órán belül megérkezett az első kihasználási kísérlet. A próbálkozások nyolc forrásból jöttek. A támadók a hibán keresztül hátsó ajtóként szolgáló admin fiókokat hoztak létre, többek között "test_admin", "wafadmin" és "sys_admin" néven.

Michael Katchinskiy és Shaul Rachmani, a Lava kutatói egy behatolást részletesen is leírtak. Egy nappal később egy behatoló bejelentkezett az egyik ilyen fiókkal. Nagyjából két órán belül letöltötte a teljes konfigurációs mentést, benne az admin jelszavak hash-eivel, más szolgáltatások hozzáférési adataival és a védett oldalak TLS-titkos kulcsaival. Ezután módosította a WAF beállításait, hogy addig elérhetetlen belső webalkalmazásokat tegyen elérhetővé, és az ellopott konfigurációból kinyert adatokkal be is lépett az egyikbe. A munkamenet több mint két és fél óráig tartott. Egy belső alkalmazásszerver elleni kísérlet, köztük több mint 120 jelszópróbálkozás az admin felületén, kudarcot vallott.

## A frissítés önmagában kevés

A frissítés bezárja a rést, de a támadók által már létrehozott admin fiókokat nem törli. Ezek a javított eszközökön is működnek. A Lava közzétette a kompromittálódás jeleit, köztük IP-címeket és fióknevek listáját.

Az amerikai kiberbiztonsági ügynökség, a CISA felvette a hibát az aktívan kihasznált sebezhetőségek katalógusába, és a szövetségi polgári ügynökségeknek 2026. december 19-ig kell javítaniuk, írja a The Hacker News.

## Mit jelent ez a vállalkozásodnak

- A FortiWeb-et azonnal javított kiadásra kell frissíteni, a kezelőfelületet pedig le kell venni az internetről, vagy csak megbízható hálózatokból engedni.
- A frissítés után minden rendszergazdai fiókot át kell nézni, és törölni kell az ismeretleneket. Érdemes összevetni őket a közzétett jelekkel.
- Ha kompromittálódás jelei látszanak, abból kell kiindulni, hogy a konfigurációt ellopták. Az eszközön tárolt minden hozzáférési adatot cserélni kell, és újra kell kiállítani azokat a tanúsítványokat, amelyek titkos kulcsa rajta volt.
- A WAF mögötti belső alkalmazásokban is érdemes váratlan helyről érkező bejelentkezéseket keresni, mert a csapdarendszerben a támadó gyorsan továbblépett ezekre.

Forrás: [BleepingComputer](https://www.bleepingcomputer.com/news/security/hackers-exploit-critical-fortiweb-flaw-to-create-rogue-admin-accounts/), [The Hacker News](https://thehackernews.com/2026/12/hackers-exploit-critical-fortiweb-flaw.html)
