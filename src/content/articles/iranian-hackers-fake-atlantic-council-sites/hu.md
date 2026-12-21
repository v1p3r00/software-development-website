---
title: "Feltehetően iráni hackerek hamis Atlantic Council- és CBS News-oldalakkal telepítenek hátsó kaput"
description: "Az Iru biztonsági cég szerint hamis meeting- és vendégregisztrációs oldalak veszik rá az agytrösztök szakértőit, hogy macOS-es és windowsos hátsó kaput telepítő parancsot futtassanak."
cover: "/images/library/lib-reverse-engineering/cover.webp"
coverAlt: "Elektronikus áramköri lap közelről"
coverCredit: "Fotó: Martin Brown / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:A2_MODULE_CIRCUIT_BOARD_-_NARA_-_17426419.jpg"
tags: [it-hírek, biztonság, kémkedés, macos]
date: 2026-12-21 07:25
image: /articles/iranian-hackers-fake-atlantic-council-sites/share-hu.jpg
---

Egy feltehetően iráni kémcsoport az Atlantic Council agytröszt és a CBS News webhelyét utánzó oldalakat épített, hogy politikai szakértők macOS-es és windowsos gépeire hátsó kaput juttasson, derül ki az Iru biztonsági cég e heti kutatásából. A hamis oldalak meetingportálnak és vendégregisztrációs űrlapnak adják ki magukat, és ClickFix típusú trükköt használnak: arra kérik a látogatót, hogy másoljon be egy parancsot a saját Terminal ablakába vagy a Windows Futtatás mezőjébe. A célpontok agytrösztök munkatársai, volt kormánytisztviselők, egyetemi kutatók és más szakértők, akiket az újságírók gyakran megszólaltatnak.

## Hogyan működik a csali

A hamis Atlantic Council-oldal egy hasonló nevű domainen futó meetingportál. Belépéskor álságos Cloudflare-ellenőrzést mutat. Macen az ellenőrzés arra kéri a felhasználót, hogy illesszen be egy parancsot a Terminalba, amely letölti a RandApp nevű alkalmazást. Az Iru erről nevezte el a kampányt. A The Hacker News szerint a RandApp ezután telepíti a DotNetAgent nevű hátsó kaput, amely a Microsoft .NET Native AOT technológiájával készült.

A CBS News-t utánzó, .date végződésű domainen később hamis vendégmeghívó űrlap jelent meg. A kampány úgy épült fel, hogy „elérje az agytrösztök munkatársait, a volt tisztviselőket és a külső szakértőket”, írta az Iru kutatója, Cristian Molina, a CyberScoop idézete szerint.

## Mit csinál a kártevő

macOS-en a DotNetAgent com.updatechecker.myrandapp nevű LaunchAgentként települ. 300 másodpercenként jelentkezik a vezérlőszerverén, minden ellenőrzés előtt 60 és 120 másodperc közötti véletlenszerű várakozással. Parancsokat tud futtatni, fájlokat tud letölteni és feltölteni.

A Windows-felhasználók más eszközt kapnak, ugyanazokkal a képességekkel: egy C++-ban írt hátsó kaput, umpdc.dll néven. Ennek nincs közös kódja a DotNetAgenttel. A ClickFix-parancs Windowson több adatcsomagot tölt le, egyiket a felhasználói profilba másolja, és PowerShellként futtatja. Ez a betöltő a pontos, 355 840 bájtos méret alapján választja ki a hátsó kaput. A tartós jelenlétet egy COM-eltérítés és egy „Check System Updates” nevű ütemezett feladat biztosítja, amely ötpercenként elindítja a DataExchangeHost.exe nevű, valódi Windows-összetevőt a kártékony DLL mellett. Az Iru DLL-oldalbetöltést (sideloading) gyanít, ezt azonban nem igazolta.

## Miért Iránra gyanakodnak a kutatók

A forrásmegjelölés óvatos. A CyberScoop szerint az Iru közepes bizonyossággal köti a kampányt az iráni kormányhoz, a célpontok körét viszont nagy bizonyossággal azonosítja. A bizonyítékok egy része időzítés. A domainregisztrációk 2026. február 17-én kezdődtek, napokkal az Irán elleni amerikai és izraeli támadások előtt, és július végéig tartottak. A The Hacker News szerint a kártevő terjesztése júliusig nyúlik vissza, a hamis Atlantic Council-portált pedig augusztus 13-tól használták.

„A kampány infrastruktúrája a háború naptárát követi”, írta Molina. Azt is megjegyezte, hogy a minták közötti egyik kapcsolat „csak a méreten alapul, mivel a VirusTotalon nincs példány a wsmsvc.b fájlból”, amely az egyik letöltött állomány. Nem tudni, hogy a támadások vezettek-e tényleges fertőzéshez.

Az Iru szerint a CBS Newsnak, az Atlantic Councilnak és a RAND Corporationnek semmi köze a kampányhoz.

## Mit jelent ez a vállalkozásodnak

A ClickFix-támadások azért működnek, mert az áldozat maga futtatja a kártékony parancsot, így az elkerülheti a letöltéseket és e-mail-mellékleteket figyelő védelmi eszközöket. Az Iru azt tanácsolja az agytrösztök, szakpolitikai szervezetek és médiumok biztonsági csapatainak, hogy kezeljenek kártékonyként minden meeting- vagy vendégfoglaló oldalt, amely parancs bemásolását kéri a Terminalba vagy a Futtatás mezőbe. Ugyanez a szabály minden cégre érvényes, valódi weboldalnak vagy ellenőrzésnek erre nincs szüksége. A neves szervezetektől érkező meghívókat kapó munkatársak gondosan ellenőrizzék a domaint, és kétség esetén egy ismert kapcsolattartón keresztül erősítsék meg a meghívást.

Forrás: [The Hacker News](https://thehackernews.com/2026/12/suspected-iranian-hackers-use-fake.html), [CyberScoop](https://cyberscoop.com/iranian-hackers-fake-cbs-news-atlantic-council-randapp-dotnetagent/)
