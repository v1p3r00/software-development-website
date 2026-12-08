---
title: "Nyilvános lett egy kritikus AD CS tartományátvételi hiba kihasználó kódja"
description: "A CVE-2026-54121 jogosultságemelési hiba az Active Directory tanúsítványszolgáltatásban."
cover: "/images/library/lib-security-hacker-conf/cover.webp"
coverAlt: "Csapatok egy capture-the-flag hackerversenyen a DEF CON-on"
coverCredit: "Fotó: Tony Webster / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:DARPA_Cyber_Grand_Challenge_CTF_(Capture_the_Flag)_at_DEF_CON_24.jpg"
tags: [it-hírek, biztonság, sérülékenységek]
date: 2026-07-27 15:15
---

Nyilvánosságra került egy proof-of-concept exploit a Certighostra, a Microsoft Active Directory tanúsítványszolgáltatásának (AD CS) sebezhetőségére, amellyel bármely tartományi felhasználó átveheti egy teljes Windows-tartomány irányítását. A Help Net Security 2026. július 27-én arról írt, hogy a CVE-2026-54121-hez tartozó kód már a GitHubon van. A Microsoft 2026. július 14-én, a júliusi frissítésekben javította a hibát.

## A hiba

A CVE-2026-54121 nem megfelelő jogosultságkezelési hiba, CVSS-pontszáma 8,8. A Windows 10 és a Windows Server több, AD CS-t futtató verzióját érinti. Az AD CS az a Windows-szolgáltatás, amely egy szervezeten belül digitális tanúsítványokat ad ki. A Microsoft szerint egy hitelesített támadó módosíthat bizonyos attribútumokat egy tanúsítványkérelemben, hogy olyan tanúsítványt kapjon az AD CS-től, amely nem járna neki.

A hibát Aniq Fakhrul és Muhammad Ali találta meg, és 2026 májusában jelentették a Microsoftnak. A proof of concept az aniqfakhrul/CVE-2026-54121 GitHub-tárolóban érhető el.

## Hogyan működik a támadás

A támadónak hálózati hozzáférés és egy átlagos tartományi fiók kell. A támadás a tanúsítványkiadó regisztrációs folyamatának egy tartalék keresési lépését, az úgynevezett „chase”-t használja ki. A kérelem két attribútuma, a cdc (kliens tartományvezérlő) és az rmd (távoli tartomány), irányítja ezt a keresést. A támadó a tanúsítványkiadót egy általa irányított gépre irányítja.

Ez a gép átmegy az ellenőrzéseken, mert alapértelmezés szerint minden tartományi felhasználó legfeljebb tíz gépfiókot hozhat létre (ms-DS-MachineAccountQuota beállítás), és egy ilyen fiók érvényes tartományi azonosító. A támadó ezután olyan tanúsítványt kap, amellyel tartományvezérlőként hitelesítheti magát. Ezzel PKINIT segítségével Kerberos-hitelesítő adatokat szerez, majd DCSync-kel kinyeri a krbtgt fiók titkát. Ez teljes irányítást ad a tartomány felett.

## Mennyire súlyos

A Microsoft a javítás kiadásakor a kihasználást „kevésbé valószínűnek” értékelte. Nyilvános proof of concept mellett ez az értékelés változhat. A Help Net Security eddig nem tudott valós támadásokról. Az AD CS az elmúlt években gyakori célpontja volt támadóknak és behatolástesztelőknek, mert a benne lévő hibák és rossz beállítások gyakran közvetlenül tartományi rendszergazdai jogokhoz vezetnek.

## Mit kell tenni

- Telepíteni kell a Microsoft 2026. júliusi frissítését. Ez a keresés előtt ellenőrzi a chase célpontját.
- Ha a frissítés nem telepíthető azonnal, a sérülékeny útvonal kikapcsolható. A kutatók szerint a cdc chase választható tartalék funkció. A parancs: `certutil -setreg policy\EditFlags -EDITF_ENABLECHASECLIENTDC`, utána `Restart-Service CertSvc -Force`.
- Érdemes megfontolni az ms-DS-MachineAccountQuota nullára csökkentését, hogy átlagos felhasználók ne hozhassanak létre gépfiókokat.

Erről írt még a [BleepingComputer](https://www.bleepingcomputer.com/news/security/new-certighost-poc-exploit-lets-attackers-hijack-windows-domains/amp/).

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/07/27/certighost-cve-2026-54121-poc-exploit-released/), 2026. július 27.
