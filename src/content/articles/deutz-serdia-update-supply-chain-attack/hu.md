---
title: "Eltérített DEUTZ SerDia frissítések juttattak adatlopó kártevőt több mint ezer gépre"
description: "A Microsoft szerint a támadók valószínűleg ágensalapú támadókeretrendszerrel törték fel a DEUTZ motordiagnosztikai szoftverének frissítési szerverét."
cover: "/images/library/lib-security-locks/cover.webp"
coverAlt: "Zárnyitó szerszámok készlete"
coverCredit: "Fotó: Lukkojaska / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Rake_Lock_Picks.png"
tags: [it-hírek, biztonság, ellátási lánc]
date: 2026-12-17 07:01
image: /articles/deutz-serdia-update-supply-chain-attack/share-hu.jpg
---

Támadók eltérítették a német DEUTZ AG motorgyártó SerDia nevű diagnosztikai szoftverének frissítési csatornáját, és ezen keresztül adatlopó kártevőt juttattak több mint ezer eszközre, több száz szervezetnél. A Microsoft Threat Intelligence hétfőn, december 14-én tette közzé az elemzését, a BleepingComputer kedden írt róla. A Microsoft szerint a támadók valószínűleg mesterséges intelligenciával működő, ágensalapú támadókeretrendszert használtak.

A SerDia egy windowsos alkalmazás, amellyel a szerviztechnikusok DEUTZ motorok hibáit keresik, karbantartást végeznek, üzemi adatokat elemeznek, és frissítik a motorvezérlő egységek (ECU) szoftverét. Olyan cégek műhelyi és terepi laptopjain fut, amelyek DEUTZ motoros gépeket üzemeltetnek vagy javítanak.

## Hogyan zajlott a támadás

A [Microsoft](https://www.microsoft.com/en-us/security/blog/2026/12/14/agentic-offensive-framework-used-software-supply-chain-attack-affecting-hundreds/) szerint a támadók a frissítési csatorna mögötti tárhelyszolgáltatást törték fel, a deutz-diagnose[.]de domainen. A DEUTZ fő domainjén a Microsoft szerint nincs nyoma behatolásnak. Azt nem tudta megerősíteni, melyik frissítési szkriptet módosították, de a frissítési csatornát tartja a valószínű terjesztési útvonalnak.

Az első kártevők december 2-án 19:00-kor (UTC) települtek, a széles körű terjesztés december 3-án 01:00-kor (UTC) indult. A kanadai Field Effect biztonsági cég december 4-én dokumentálta ugyanezt a kampányt.

A kártevő VBScript, PowerShell és DLL komponensekből áll. A Windows Indítópult mappáján és csoportházirend-szkripteken keresztül biztosítja, hogy újrainduláskor is fusson. Ezeket célozza:

- a böngészőkben tárolt jelszavak, sütik és kulcsok, valamint a Windows Hitelesítőadat-kezelő
- SSH-kulcsok, felhős és npm hitelesítő adatok, más fejlesztői tokenek
- távelérési eszközök és VPN-konfigurációk
- levelezőprogramok adatai
- SerDia és Sontheim konfigurációs és licencfájlok

Az összegyűjtött adatokat helyben előkészíti, majd HTTPS-en egy PHP végpontra küldi a feltört frissítési infrastruktúrán.

## Egy AI-ágens nyomai

A Microsoft egy ágensalapú behatolásteszt-keretrendszerhez köti a támadást, amely valószínűleg az ARTEX nevű eszközből származik. Az ARTEX korábban nyílt forráskódú volt, 2026 októberében lekerült a GitHubról, és több, egymással nem összefüggő csoport is használta. A Microsoft szerint ebben az azonosításban kisebb a bizonyossága.

A bizonyítékok között szerepel, hogy az adatgyűjtő szkript hét különböző változata érkezett meg 1 óra 43 perc alatt, a fájl- és mappanevekben numerikus feladatazonosítók szerepeltek, a fájlnevek leíróak voltak (például „probe” és „beacon”), és a nyomok korábbi ARTEX-támadásokra emlékeztettek. A Microsoft hozzáteszi: az iteratív szkriptek és az elnevezések önmagukban nem bizonyítják, hogy AI-ágens irányította a műveletet.

A Microsoft Defender a komponenseket egy CredStealer trójai több változataként ismeri fel, VBScript, PowerShell és 64 bites windowsos formában. A BleepingComputer megkereste a DEUTZ-ot és a Microsoftot. A Microsoft jelentésének idején a DEUTZ még nem adott ki helyreállítási útmutatót.

## Mit jelent ez a vállalkozásodnak

- Ha a technikusaid vagy szervizpartnereid SerDiát használnak, a Microsoft ajánlása szerint különítsd el ezeket a gépeket, és tiltsd le a DEUTZ frissítőt, amíg nincs ellenőrzött kiadás és gyártói útmutató.
- Nézd át a Windows Indítópult mappákat és a csoportházirend-szkriptek helyeit, és ellenőrizd a hálózati naplókban a frissítési szerver felé menő HTTPS-forgalmat.
- Tiszta gépről cserélj le minden hitelesítő adatot, amely az érintett gépeken lehetett: böngészős jelszavakat, SSH-kulcsokat, felhős és npm tokeneket, VPN-profilokat. Vond vissza az aktív munkameneteket, és építsd újra a bizonyítottan fertőzött rendszereket.
- Kezeld a szervizlaptopokon futó gyártói eszközöket az ellátási lánc részeként. A szűk réteget kiszolgáló ipari szoftverek gyakran széles hozzáféréssel és kevés felügyelettel futnak, ezért vonzó célpontok.

Forrás: [BleepingComputer](https://www.bleepingcomputer.com/news/security/ai-powered-attack-hijacked-deutz-serdia-updates-to-push-infostealer/), [Field Effect](https://fieldeffect.com/blog/credential-stealing-vbs-malware-deutz)
