---
title: "AI-támogatott támadás percek alatt tört fel egy internetszolgáltatót"
description: "A CyberStrikeAI-hoz köthető támadók az első parancs után kb. hét perccel elérték az előfizetői adatokat."
cover: "/images/library/lib-security-hacker-conf/cover.webp"
coverAlt: "Csapatok egy capture-the-flag hackerversenyen a DEF CON-on"
coverCredit: "Fotó: Tony Webster / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:DARPA_Cyber_Grand_Challenge_CTF_(Capture_the_Flag)_at_DEF_CON_24.jpg"
tags: [ai-hírek, kiberbiztonság]
date: 2026-12-17 20:00
---

A Microsoft Threat Intelligence leírt egy internetszolgáltató elleni betörést, amelyben a támadók MI-támogatású hackerkeretrendszerrel percek alatt haladtak végig a hálózaton. Az előfizetői adatokat nagyjából 7 perccel az első visszaállított parancs után kérdezték le, és 13 percen belül három további szerverre telepítettek webshellt. A Microsoft december 1-jén tette közzé az elemzést. Sem a szolgáltató nevét, sem az országát nem közölte.

## Az eszköz

A támadók a CyberStrikeAI nevű MI-platformot használták, amelyet engedélyezett behatolásteszteléshez fejlesztettek. A kínai ThreatBook biztonsági cég 2026 szeptember végén megvette a nyílt forráskódú projektet, majd leállította, miután támadók visszaéltek vele. A Microsoft a betörést egy támadók által irányított CyberStrikeAI-konzolhoz kötötte, amely a 2.26.80.51 IP-címen és az internet-money.xyz domainen futott. A csoport később az ARTEX keretrendszer módosított, „Hounded” névre keresztelt változatára váltott.

## Hogyan zajlott a támadás

A bejutási pont egy Linux-szerveren futó egyedi PHP-alkalmazás volt. A támadók az alkalmazás konfigurációs fájljaiból adatbázis-hozzáférést szereztek, és ezzel kérdezték le az előfizetői adatokat. Telefonszámokat, ügyfélazonosítókat, neveket, címeket, csatlakozási helyeket és hálózati azonosítókat loptak el. Amikor a közvetlen kimenő kapcsolatok nem működtek, natív programokat telepítettek, és a hálózaton belül továbbító pontokat építettek. Az adatlopás, a további szerverekre való terjeszkedés és a továbbítók kiépítése egyszerre zajlott.

A The Hacker News által idézett Microsoft-elemzés szerint a módszerek nagyrészt ismertek voltak, de a művelet 13 percen belül három szomszédos szerverre telepített PHP-shellt.

## Mennyi volt ebből MI

A Microsoft szerint az MI a művelet bizonyos részeinél segített: hibák után módosította a fiókokat, az elemzőket, a portokat, az útvonalakat és az eszközöket. Nem talált bizonyítékot arra, hogy a támadás teljesen önálló lett volna, és azt sem tudja megmutatni, hogyan oszlott meg a munka az emberi operátor és az MI között.

## Tágabb minta

A Microsoft hét másik betörést is látott hasonló, MI-vezérelt mintázattal, amelyeket nem tudott ismert MI-konzolhoz kötni. A célpontok között volt egy kormányzati szerv, egy kiskereskedő, egy távközlési cég, egy fizetési szolgáltató, egy nemzeti vasúttársaság, egy üzleti iskola, egy egyetem és egy megosztott tárhelyszolgáltató. A Microsoft hangsúlyozza, hogy a hasonlóságok közös működési módot mutatnak, nem egyetlen hadjáratot vagy támadót.

Az amerikai CISA kiberbiztonsági ügynökség arra figyelmeztetett, hogy az ilyen keretrendszerekkel a támadók nagyobb sebességgel és léptékben dolgozhatnak, és többrétegű védelmet javasol. A teljes elemzés a [Microsoft Security blogon](https://www.microsoft.com/en-us/security/blog/2026/12/01/threat-actors-use-ai-assisted-framework-to-target-linux-systems-cyberstrike/) olvasható.

Forrás: [The Hacker News](https://thehackernews.com/2026/12/microsoft-details-ai-assisted-isp.html), 2026. december 2.
