---
title: "Alapból hotpatch-frissítéseket telepít majd a Windows Autopatch"
description: "A változás az Intune-nal kezelt gépeken a 2026. májusi frissítéssel indul."
cover: "/images/library/lib-security-hacker-conf/cover.webp"
coverAlt: "Csapatok egy capture-the-flag hackerversenyen a DEF CON-on"
coverCredit: "Fotó: Tony Webster / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:DARPA_Cyber_Grand_Challenge_CTF_(Capture_the_Flag)_at_DEF_CON_24.jpg"
tags: [it-hírek, biztonság, Windows]
date: 2026-03-10 16:15
---

A Microsoft a Windows Autopatchban alapértelmezetté teszi a hotpatch biztonsági frissítéseket a megfelelő eszközökön, így a biztonsági javítások újraindítás nélkül lépnek életbe. A Help Net Security 2026. március 10-én számolt be a változásról. A Microsoft Intune-nal vagy a Microsoft Graph API-val kezelt eszközöket érinti, az első alapértelmezett hotpatch-ek 2026 májusában érkeznek.

## Mit csinál a hotpatch

A Windows biztonsági frissítései általában újraindítás után lépnek életbe. Amíg az eszköz nem indul újra, sebezhető marad, hiába töltötte le a frissítést. A hotpatch futás közben, a memóriában lévő kódon alkalmazza a javításokat, így a védelem azonnal működik. A Microsoft nagyjából egy évvel korábban vezette be a hotpatchet a Windows kliensgépekre, de a szervezeteknek kézzel kellett bekapcsolniuk.

A hotpatch nem szünteti meg teljesen az újraindítást. A Microsoft néhány havonta alapfrissítést ad ki, amely tartalmazza az összes korábbi javítást, és újraindítást igényel. Az ezek közötti hotpatch-ek már újraindítás nélkül telepíthetők.

## Ütemezés

- **2026. április 1.:** elérhetővé válik a bérlőszintű kikapcsolási beállítás.
- **2026. április:** az eszközök telepítik az újraindítást igénylő biztonsági alapfrissítést.
- **2026. május:** a megfelelő eszközök hotpatch frissítéseket kapnak. Mivel április alaphónap, a telepítés május 11-én kezdődik.

Ha egy eszköz nincs a legfrissebb alapszinten, először azt kapja meg újraindítással. Ezután a biztonsági javítások újraindítás nélkül települnek.

## Kiket érint

Az új alapértelmezés csak azokra az eszközökre vonatkozik, amelyekhez még nincs minőségi frissítési szabályzat rendelve. A meglévő beállítások, köztük a hotpatch-konfigurációk, a frissítési gyűrűk és a halasztási beállítások, változatlanok maradnak. Azok a szervezetek, amelyek nem kérnek hotpatchet, egyes eszközcsoportokra vagy az egész bérlőre kikapcsolhatják, bár a Microsoft a bekapcsolva tartását javasolja.

## Az előny

A Microsoft szerint az újraindításra várás nélküli javítás segíthet a szervezeteknek, hogy feleannyi idő alatt érjék el a 90 százalékos megfelelést. Nagyvállalatoknál a felhasználók gyakran napokig halogatják az újraindítást, így az ismert sebezhetőségek nyitva maradnak. Az újraindítások többségének megszüntetése lerövidíti ezt az időablakot.

## Miért fontos

A támadók gyakran már a Patch Tuesday után néhány nappal elkezdik kihasználni a frissen javított hibákat, ezért számít a kiadás és a telepítés közötti idő. Azzal, hogy a hotpatch alapértelmezetté válik a kezelt eszközökön, a Microsoft több szervezetet ösztönöz e rés bezárására, miközben a rendszergazdák megtartják az irányítást.

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/03/10/microsoft-windows-autopatch-default-security-updates/), 2026. március 10.
