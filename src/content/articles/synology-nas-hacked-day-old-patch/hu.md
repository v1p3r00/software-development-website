---
title: "Egy napos javítás ellenére törték fel egy felhasználó Synology NAS-át, percek alatt húzta ki a kábeleket"
description: "A támadó a Synology DSM CVE-2026-120382 hibájával bejelentkezés nélkül vette át az eszközt. A tulajdonos a DSM értesítő e-mailjeiből vette észre."
cover: "/images/library/lib-hw-ssd/cover.webp"
coverAlt: "2,5 hüvelykes SATA SSD meghajtó"
coverCredit: "Fotó: PantheraLeo1359531 / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Samsung_870_QVO_8TB_SATA_2,5_Zoll_Internes_Solid_State_Drive_(SSD)_(MZ-77Q8T0BW)_20211008_SSD023_corr.png"
tags: [it-hírek, biztonság, nas]
date: 2026-12-08 07:28
---

Egy Synology NAS tulajdonosának eszközét a DiskStation Manager (DSM) operációs rendszer egy kritikus hibáján keresztül törték fel, mindössze egy nappal azután, hogy a javítás elérhetővé vált. Erről a Tom's Hardware írt december 7-én. A tulajdonos a Reddit r/synology fórumán számolt be az esetről, és elmondta, hogy néhány perccel a támadás kezdete után kihúzta a hálózati kábeleket, miután a DSM értesítő e-mailjeiből rájött, mi történik.

A hiba a CVE-2026-120382, amely a DSM OAuth API-jában található, és a CVSS 3.1 skálán 9.8 pontot kapott.

## A sebezhetőség

A Synology 2026. november 19-én adta ki a Synology-SA-26:21 számú biztonsági közleményt. Eszerint a DSM OAuth API-ja nem kezeli megfelelően a parancsok argumentumelválasztóit (CWE-88), így egy távoli támadó tetszőleges fájlokat olvashat és írhat, illetve szolgáltatásmegtagadást okozhat. A CVSS vektor szerint a támadás hálózaton át, alacsony bonyolultsággal, jogosultság és felhasználói közreműködés nélkül végrehajtható.

A Tom's Hardware szerint bárki, aki elérte a DSM kezelőfelületét, bejelentkezés nélkül rendszerszintű hozzáférést szerezhetett. A javítás előtt a Synology egyetlen ajánlott védekezése az OAuth Service csomag teljes kikapcsolása volt, és a javítás a hiba bejelentése után csak néhány nappal jelent meg.

A közlemény szerinti javított verziók:

- DSM 7.4: 7.4.1-90080-2 vagy újabb
- DSM 7.3: 7.3.2-86009-6 vagy újabb
- DSM 7.2.2 és 7.2.1: 7.2.2-72806-11, illetve 7.2.1-69057-14 vagy újabb, a Synology azonban a 7.3.2-86009-6-ra való átállást javasolja
- DSM 7.1: 7.1.1-42962-10 vagy újabb
- BeeStation OS 1.5: 1.5.6-68000 vagy újabb

A módosítási napló szerint a javítások lépcsőzetesen érkeztek. A 7.3-as és 7.4-es ág november 20-án, a 7.1-es, 7.2.1-es és 7.2.2-es november 24-én, a BeeStation OS november 26-án kapta meg a jelölést. A DSM Enterprise 1.0, az SRM és az APM nem érintett. A ComputingForGeeks megjegyzi, hogy a 2024 októbere óta biztonsági frissítést nem kapó DSM 6.2 nem szerepel a táblázatban, ezért védtelennek kell tekinteni.

## Mit csinált a támadó

A tulajdonos beszámolója a Tom's Hardware összefoglalója alapján jól mutatja, milyen gyorsan zajlott a támadás. A támadó először a hibán keresztül megváltoztatta a rendszergazdai jelszót, majd adminként bejelentkezett, és létrehozott egy második fiókot.

Ez a második fiók egy induláskor lefutó szkriptet állított be, amely újratelepít egy hátsó kaput. A hátsó kapu kifelé, a támadó szerveréhez kapcsolódik, így a bejövő forgalom tiltása önmagában nem állította volna meg.

A tulajdonos két DSM értesítő e-mailt kapott, egyet a jelszóváltásról, egyet az új fiókról, és perceken belül lekapcsolta a NAS-t a hálózatról.

## Miért nem volt elég a frissítés

A Tom's Hardware rámutat, hogy az automatikus frissítés csak a nagyjából 2025-től gyártott DSM-eszközökön van alapból bekapcsolva, és a frissítések keresése napi vagy heti gyakoriságra állítható. Ha egy támadási hullám a javítás után egy napon belül elindul, az eszközök egy része még azelőtt sebezhető marad, hogy egyáltalán keresne frissítést. A cikk nem írja le, hogy ennek a tulajdonosnak a NAS-a telepítette-e már a javítást.

A tulajdonos most azt tanácsolja, hogy a NAS-t VPN mögé, például Tailscale mögé, vagy hitelesítést kérő reverse proxy mögé tegyék, és ne tegyék ki a DSM felületét közvetlenül az internetre.

## Mit jelent ez a vállalkozásodnak

Sok kisiroda használ Synology eszközt fájlmegosztásra és mentésre, és sokan közvetlenül az internetre nyitják a DSM-et a távoli eléréshez. Az eset megmutatja, milyen rövid lehet az idő a javítás és a támadás között.

- Ellenőrizd a telepített DSM verziót a közleményben szereplő listával, és frissíts azonnal.
- Ha nincs szükség az OAuth Service csomagra, kapcsold ki.
- Ne legyen a DSM bejelentkező oldala elérhető az internetről. Használj VPN-t vagy hitelesítő reverse proxyt.
- Hagyd bekapcsolva a DSM e-mail értesítéseit. Ezek adtak időt a tulajdonosnak a cselekvésre.
- Ha megváltozott az admin jelszó vagy ismeretlen fiók jelent meg, tekintsd feltörtnek az eszközt, nézd át az indítási szkripteket, és állítsd vissza tiszta mentésből.

Forrás: [Tom's Hardware](https://www.tomshardware.com/tech-industry/cyber-security/synology-nas-unit-gets-hacked-via-an-exploit-whose-fix-was-only-one-day-old-owner-forced-to-yank-out-network-cables-a-few-minutes-after-intrusion), [Synology-SA-26:21](https://www.synology.com/security/advisory/Synology_SA_26_21), [ComputingForGeeks](https://computingforgeeks.com/synology-dsm-cve-2026-120382/)
