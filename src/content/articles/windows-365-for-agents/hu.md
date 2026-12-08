---
title: "Felügyelt felhős PC-ket ad MI-ügynököknek a Windows 365 for Agents"
description: "A fejlesztőknek nem kell az infrastruktúrával foglalkozniuk."
cover: "/images/library/lib-ai-gpu/cover.webp"
coverAlt: "Grafikus processzor egy videokártyán"
coverCredit: "Fotó: Marco123456789~enwiki / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_G94_GPU_9600_GT.jpg"
tags: [it-hírek, Windows, AI]
date: 2026-02-24 14:15
---

A Microsoft Windows 365 for Agents néven kínál szolgáltatást, amely saját felügyelt felhős PC-ket ad az AI-ügynököknek. Így a cégek copilotokat, ügynököket és automatizált munkafolyamatokat futtathatnak Windowson anélkül, hogy maguknak kellene a gépekkel foglalkozniuk. A Help Net Security 2026. február 24-én írt a szolgáltatásról egy Microsoft-blogbejegyzés és a termékcsapat nyilatkozatai alapján.

## Felhős PC szoftvereknek, nem embereknek

A Windows 365 eddig emberi felhasználóknak adott felhős PC-ket. Az ügynököknek szánt változat Azure virtuális gépeken fut, a Microsoft Intune-nal kezelhető, a biztonságról a Microsoft Entra ID gondoskodik. Az ügynökök közös gépkészletekből kapnak gépet, ezeket csapat vagy feladattípus szerint lehet csoportosítani. A kapacitás előre lefoglalható vagy az igényekhez igazítva ütemezhető.

A Microsoft kikölcsönzéses modellt használ: az ügynök egy feladathoz megkapja a felhős PC-t, majd a munka végén visszaadja, a számlázás pedig a használat alapján történik. A számítógépet kezelő ügynökök AI-alapú látással olvassák a képernyőt, megtervezik a lépéseiket, és alkalmazkodnak, ha a felület megváltozik. Így olyan alkalmazásokkal is tudnak dolgozni, amelyeknek nincs API-ja.

## Felügyelet és naplózás

Egy ember bármikor átveheti a munkamenetet, például hogy döntsön vagy beírja a hozzáférési adatokat, majd visszaadhatja az irányítást az ügynöknek. Minden ügynök saját Microsoft Entra Agent ID-t kap kriptográfiai hitelesítő adatokkal, a naplók pedig külön kezelik az ügynökök és az emberek tevékenységét. A kapcsolatok csak kifelé irányulnak, STUN és TURN protokollal, így nem kell bejövő portokat nyitni.

Elaine You, a Microsoft ügynökalapú AI-ért felelős termékmenedzsere szerint a Windows 365 sokféle ügynökmegoldást, operációs rendszert és adathozzáférési szabályozást támogat.

## Háttér

A Microsoft 2025 novemberében, az Ignite konferencián mutatta be először a Windows 365 for Agents nyilvános előzetesét. Akkor olyan külső ügynökfejlesztőket nevezett meg, mint a Manus AI, a Fellou, a Genspark, a Simular és a TinyFish, valamint saját eszközeit, köztük a Copilot Studio számítógép-használati funkcióját és a Microsoft 365 Copilot Researcher with Computer Use szolgáltatását. A novemberi bejegyzés szerint a platform Windows, Linux és böngészőalapú környezeteket is támogat, a Copilot Studio ügyfelei pedig 50 ingyenes órát kapnak a felhős PC-készletek használatára.

Az IT-csapatok számára a lényeg az, hogy a céges rendszereken futó ügynököket ugyanazokkal az eszközökkel kezelhetik, mint a munkatársak gépeit, egy helyen a szabályokkal, azonosítókkal és naplókkal.
Erről írt még: [Microsoft Tech Community](https://techcommunity.microsoft.com/blog/windows-itpro-blog/windows-365-for-agents-unlocks-secured-scalable-ai-automation/4468107)

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/02/24/microsoft-windows-365-for-agents/), 2026. február 24.
