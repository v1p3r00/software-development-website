---
title: "Újabb nulladik napi hibát használnak ki az Acronis mentési bővítményében"
description: "A súlyos jogosultsági hiba érzékeny adatokat tehet elérhetővé."
cover: "/images/library/lib-security-hacker-conf-2/cover.webp"
coverAlt: "Munkaasztalok egy hackerkonferencia versenyterében"
coverCredit: "Fotó: ArnoldReinhold / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Contest_area_Def_Con_24.agr.jpg"
tags: [it-hírek, biztonság, sérülékenységek]
date: 2026-12-04 11:15
---

Az Acronis kijavította a webtárhely-vezérlőpultokhoz készült Backup bővítményének második nulladik napi sérülékenységét, és a cég szerint a hibát korlátozott, célzott támadásokban már kihasználták. A CVE-2026-87887 jelű hiba a cPanel és WHM Backup bővítményét, valamint a Linuxos Plesk Backup kiterjesztését érinti. Az ügyről Ionut Arghire írt a SecurityWeeken 2026. december 4-én.

## A sérülékenység

Az Acronis szerint a hiba nem megfelelő jogosultságkezelés, amely érzékeny információk kiszivárgásához vezethet. CVSS pontszáma 7,5, ami magas súlyosságnak számít. A közlemény szerint egy távoli, jogosultság nélküli támadó alacsony bonyolultsággal, felhasználói közreműködés nélkül kihasználhatja. A rendszer integritását és elérhetőségét nem érinti. Az Acronis további technikai részleteket nem közölt.

A bővítmények a tárhelyszervereket kötik össze az Acronis felhőalapú mentésével, így olyan szervereken futnak, amelyek sok ügyfél weboldalát szolgálják ki. Egy ilyen bővítményből kiszivárgó információ segítheti a támadót a továbblépésben.

## Javított verziók

A javítás a Backup bővítmény 1.9.3.1031-es és a Plesk Backup kiterjesztés Linuxos 1.8.12.659-es verziója. A Plesk felhasználóknak kézzel kell telepíteniük a kiterjesztést, ha a frissítés még nem jelent meg a Plesk Extension Catalogban.

A Backup bővítmény 1.9.4-es verziói az 1.9.4.1022-es buildig szintén érintettek, ezekhez még nincs javítás. Az Acronis azt tanácsolja, hogy ezek felhasználói térjenek vissza az 1.9.3-ra, amíg a javítás meg nem jelenik. A rendszergazdáknak érdemes ellenőrizniük a védelmi tervek váratlan módosításait és a Backup Options beállításaiban megadott ismeretlen parancsokat is.

## Három hónapon belül a második

Ez három hónapon belül a második kihasznált hiba a bővítményben. Szeptemberben az Acronis a CVE-2026-87886 jelű hibát javította, amely nem biztonságos fájljogosultságok miatt helyi jogosultságemelést tett lehetővé, és akkor is figyelmeztetett, hogy kihasználták.

Az amerikai Kiberbiztonsági és Infrastruktúra-biztonsági Ügynökség (CISA) a javítás napján felvette az új hibát az ismerten kihasznált sérülékenységek katalógusába. A szövetségi polgári ügynökségeknek a BOD 26-04 irányelv alapján december 17-ig kell javítaniuk. A katalógust magáncégek is gyakran használják annak eldöntésére, mely javításokat telepítsék először.

Erről írt még az [Acronis](https://security-advisory.acronis.com/advisories/SEC-12645).

Forrás: [SecurityWeek](https://www.securityweek.com/another-acronis-backup-plugin-zero-day-exploited-in-attacks/), 2026. december 4.
