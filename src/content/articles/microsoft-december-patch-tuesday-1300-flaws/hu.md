---
title: "Több mint 1300 hibát javít a Microsoft decemberi frissítése, az Exchange nulladik napi hibáját nem"
description: "Az év utolsó Patch Tuesday-e a Windowst, az Office-t, az SQL Servert és mást is érint. A már kihasznált CVE-2026-145693 Exchange-hibára nincs javítás."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Hálózati switchek patchkábelekkel"
coverCredit: "Fotó: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [it-hírek, biztonság, microsoft, windows]
date: 2026-12-09 07:45
---

A Microsoft december 8-án, kedden kiadta 2026 decemberi biztonsági frissítéseit, amelyek több mint 1300 sebezhetőséget javítanak a Windowsban, az Office-ban, az SQL Serverben, az Azure-ban és a fejlesztői eszközökben. Azt a hibát azonban, amelyre a rendszergazdák a legjobban várnak, nem tartalmazza a csomag. Az Exchange Server már aktívan kihasznált, CVE-2026-145693 jelű nulladik napi hibája továbbra is javítatlan, a Microsoft szerint pedig az ideiglenes kerülőmegoldást addig kell érvényben tartani, amíg meg nem jelenik a tényleges frissítés.

## A számok

A SecurityWeek 1329 CVE-t számolt a Microsoft termékeiben. Ebből 811 a Windowst, 220 az Office-t, több mint 100 az SQL Servert, 78 pedig a fejlesztői eszközöket érinti. Javítás érkezett a SharePoint Serverhez, az Exchange Serverhez, az Azure-hoz, a Defenderhez, a .NET-hez, a Microsoft 365 Apps for Enterprise-hoz, a Visual Studióhoz és a PowerShellhez is.

Más elemzők attól függően más végösszeget kaptak, hogy mit számoltak bele. A Tenable 1323 CVE-ről ír, a BleepingComputer 1541 hibáról. Mindenképp folytatódik a nagyon nagy havi csomagok sora: a novemberi frissítés több mint 1000 hibát javított, köztük egy kihasznált Outlook nulladik napi hibát.

A SecurityWeek szerint az e havi javítások egyikét sem használták ki a gyakorlatban. Kettő viszont már a frissítés előtt nyilvánosan ismert volt:

- **CVE-2026-135312** a Windows Narratorban (Narrátor). A Microsoft leírása szerint egy fizikai hozzáféréssel rendelkező, nem hitelesített támadó a zárolási képernyőről indított Narrátorral megkerülheti a bejelentkezési korlátozásokat.
- **CVE-2026-20961** az Entra Connectben, amellyel egy hitelesített támadó jogosultságot emelhet.

A Microsoft mindkettő kihasználását „kevésbé valószínűnek” tartja.

## Az Exchange-probléma

A csomag legnagyobb hiányossága a CVE-2026-145693, egy 9,3-as CVSS-pontszámú megtévesztési (spoofing) hiba az Exchange Serverben. A The Hacker News szerint egy nem hitelesített támadó egy speciálisan összeállított e-maillel szkriptet futtathat az áldozat Outlook on the web munkamenetében. A Microsoft a múlt héten jelezte, hogy a hibát aktívan kihasználják, de azt nem árulta el, ki áll a támadások mögött. A cég azt tanácsolja, hogy a javításig maradjon érvényben ugyanaz a kerülőmegoldás, amelyet egy korábbi Exchange-hibához, a CVE-2026-42897-hez javasolt.

A kiadási megjegyzések egy másik hiba kihasználását is említik. A CVE-2026-139934 az Azure API Managementet érintette, és a Microsoft november közepén javította. A SecurityWeek szerint a támadók több szervezet ellen is bevetették, köztük norvég energiacégek ellen, a Microsoft eredeti biztonsági leírását azonban nem frissítették ennek megfelelően.

## Mit jelent ez a vállalkozásodnak

A legtöbb szervezetnél a megszokott menet érvényes: a Windows- és Office-frissítéseket tesztelni és telepíteni kell, elsőként az internet felől elérhető szervereken. A két előre nyilvános hiba külön figyelmet érdemel. A Narrátor-hiba a fizikailag hozzáférhető laptopoknál és közös eszközöknél számít, az Entra Connect-hiba pedig ott, ahol a helyi Active Directoryt a Microsoft felhőjével szinkronizálják.

Az Exchange-üzemeltetők nehezebb helyzetben vannak. Kihasznált hiba és javítás hiányában a kerülőmegoldás a fő védelem. Érdemes ellenőrizni, hogy valóban minden Exchange-szerveren érvényben van-e, és ahol lehet, szűkíteni az Outlook on the web elérhetőségét, amíg a Microsoft ki nem adja a javítást.

Forrás: [SecurityWeek](https://www.securityweek.com/microsofts-december-patches-fix-1300-flaws-but-not-the-exchange-zero-day/), [Tenable](https://www.tenable.com/blog/microsofts-december-2026-patch-tuesday-addresses-1323-cves-cve-2026-145693), [The Hacker News](https://thehackernews.com/2026/12/weekly-recap-exchange-0-day-iphone.html)
