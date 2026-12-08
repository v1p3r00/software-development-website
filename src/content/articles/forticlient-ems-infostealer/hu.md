---
title: "FortiClient EMS-hibán át terjesztenek adatlopó kártevőt"
description: "A CVE-2026-35616 hozzáférés-vezérlési hiba a végpontkezelő szerverben."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Lakat és lánc egy régi ajtón"
coverCredit: "Fotó: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-hírek, biztonság, sérülékenységek, kártevők]
date: 2026-05-29 15:15
---

Támadók a Fortinet FortiClient Enterprise Management Server (EMS) egy ismert hibáját kihasználva telepítenek új jelszólopó kártevőt vállalati számítógépekre. A Help Net Security 2026. május 29-én számolt be a kampányról, amelyet az Arctic Wolf Labs májusban figyelt meg, és május 27-i blogbejegyzésében írt le.

## A sebezhetőség

A CVE-2026-35616 jelű hiba nem megfelelő hozzáférés-vezérlési hiba a FortiClient EMS-ben, abban a szerverben, amellyel a cégek a végpontjaikon futó FortiClientet kezelik, és VPN- és biztonsági szabályokat küldenek ki. Lehetővé teszi az API hitelesítésének és jogosultságkezelésének megkerülését. Az Arctic Wolf szerint az egyes EMS-végpontokra érvényes belépési adatok nélkül küldött, speciálisan összeállított HTTP-kéréseket a rendszer adminisztrátori műveletként dolgozza fel.

A hiba nem új. A Fortinetet 2026. március 31-én értesítették, miután már aktív kihasználását észlelték, és a cég április elején hozta nyilvánosságra, miután a Defused Cyber nulladik napi támadásokat észlelt. A soha nem frissített szerverek továbbra is sebezhetők.

## Hogyan működik a támadás

Miután adminisztrátori szintű hozzáférést szereztek egy EMS-szerverhez, a támadók módosították a remind_upgrade_after beállítást, és rosszindulatú szkriptet helyeztek el egy Remote Access Profile-ban és végponti szabályzatban. A trükk a felügyeleti szervert saját kliensei ellen fordítja. Amikor egy felügyelt számítógép ezután IPsec VPN-alagutat nyitott, a FortiClient lefuttatta a szkriptet, amely PowerShell segítségével letöltötte és elindította a FortiEndpoint_Patch.exe nevű fájlt.

A név szokásos Fortinet-frissítésnek akart látszani. Valójában MinGW-vel fordított Windowsos jelszólopó, amelyet az Arctic Wolf EKZ Infostealernek nevezett el.

## Mit lop a kártevő

Az EKZ a Chromium- és a Gecko-alapú böngészőket, utóbbi a Firefox motorja, valamint levelezőprogramokat céloz. Munkamenet-sütiket, mentett jelszavakat és automatikus kitöltési adatokat gyűjt, köztük kártyaadatokat, címeket és telefonszámokat, és megkerüli a Chrome titkosított tárolását. Mindent egy naplófájlba ír. Egy külön PowerShell-szkript ezután titkosítatlan HTTP-n küldi el a naplót a 83.138.53[.]110 címen lévő szerverre.

Az ellopott munkamenet-sütik különösen értékesek, mert jelszó és második azonosítási lépés nélkül is bejuttathatják a támadókat a fiókokba.

## Mit kell tenni

Az Arctic Wolf azt javasolja, hogy a FortiClient EMS-t mielőbb frissítsék javított verzióra, és az EMS 8013-as kezelőportját csak megbízható IP-tartományokból engedjék elérni. A rendszergazdák keressék az EMS naplóiban a „Certificate not found in request header” bejegyzést, amelyet sikeres frissítés követ a „fortinet-ca2” felől, és figyeljenek a váratlan Remote Access Profile-módosításokra, a Torról vagy bérelt szerverekről érkező bejelentkezésekre, valamint a fortitray.exe vagy az ipsec.exe által indított PowerShellre. A végpontokon a C:\ProgramData\log.txt fájl és a támadók címére irányuló POST-forgalom fertőzésre utal.

Ahol nyomokat találnak, ott az érintett gépek böngészős munkameneteit és mentett jelszavait is kompromittáltnak kell tekinteni, és le kell cserélni.

Erről írt még: [Arctic Wolf](https://arcticwolf.com/resources/blog-uk/forticlient-ems-exploited-cve-2026-35616-to-deliver-ekz-infostealer-disguised-as-a-fortinet-patch/)

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/05/29/forticlient-ems-vulnerability-infostealer/), 2026. május 29.
