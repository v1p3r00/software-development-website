---
title: "Bírálják a Microsoftot, amiért megfenyegetett egy biztonsági kutatót"
description: "A nyilvános vita újra felvetette, ki felel a szoftverek biztonságáért."
cover: "/images/library/lib-security-locks/cover.webp"
coverAlt: "Zárnyitó szerszámok készlete"
coverCredit: "Fotó: Lukkojaska / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Rake_Lock_Picks.png"
tags: [it-hírek, biztonság, sérülékenységek]
date: 2026-05-29 20:15
---

A Microsoft éles kritikát kapott a biztonsági szakmától, miután arra utalt, hogy egy Windows nulladik napi exploitokat közzétevő kutató ellen a Digital Crimes Unit nevű egysége léphet fel. A TechCrunch 2026. május 29-én arról írt, hogy a terület ismert szereplői túlzónak és katasztrofálisnak nevezték a cég álláspontját.

## A sebezhetőségek

A Nightmare Eclipse álnevet használó kutató több hét alatt egy sor Windows Defender- és BitLocker-hibát hozott nyilvánosságra. Köztük van a BlueHammer (CVE-2026-33825), a RedSun (CVE-2026-41091), az UnDefend (CVE-2026-45498) és a YellowKey (CVE-2026-45585). Mindegyikhez exploitkód is tartozott, amelyet egy blogon, valamint a GitHubon és a GitLabon tett közzé, még a javítások előtt. A TechCrunch szerint a hibák egy részét azóta valódi támadásokban is kihasználták.

A kutató szerint a nyilvánosság elé lépést a Microsoft rossz bánásmódja előzte meg, többek között az, hogy elveszítette hozzáférését a Microsoft Security Response Center (MSRC) fiókjához. A TechCrunch nem ismerte a vita részleteit. Mindkét kódtároló fiókot azóta letiltották.

## A Microsoft álláspontja

Az MSRC május 27-én blogbejegyzést tett közzé az összehangolt sebezhetőség-közzétételről. Ebben a RedSun, az UnDefend, a BlueHammer és a YellowKey mellett két további hibát, a GreenPlasmát és a MiniPlasmát is olyanként említette, amelyet előzetes egyeztetés nélkül hoztak nyilvánosságra. A cég határozottan ellenzi az ilyen lépéseket, és szerinte javítatlan hibákhoz tartozó proof-of-concept kód kiadása soha nem indokolt.

A felháborodást kiváltó mondat ezután jött: a Digital Crimes Unit továbbra is eljárásokat indít ezekkel a szereplőkkel és a bűnös tevékenységüket segítőkkel szemben. A Microsoft azt is írta, hogy a kutatói portálján keresztül szívesen fogad bejelentéseket, a korábbi kapcsolattól és a hírnévtől függetlenül. A TechCrunchnak a cég nem nyilatkozott tovább.

## A reakciók

Katie Moussouris, a Luta Security alapítója, aki a Microsoft első hibavadász-programjait építette fel, a megfogalmazást kifogásolta. A TechCrunchnak azt mondta, már a „felelős” közzététel kifejezés használata is első hibapont volt nála, a Digital Crimes Unit említését pedig túlzásnak nevezte. Moussouris 2010-ben éppen azért segített a Microsoftnak bevezetni az „összehangolt közzététel” kifejezést, hogy eltávolodjanak a terhelt „felelős” szótól.

Kevin Beaumont, a Microsoft korábbi munkatársa és ismert biztonsági kutató blogbejegyzésében úgy fogalmazott, hogy a cég álláspontja egy saját maga által okozott katasztrófa. Azt is kérdezte, hogy nulladik napi hibákhoz proof-of-concept exploit készítése és terjesztése mostantól bűncselekménynek számít-e.

## Régi vita

Az ügy újranyitja azt a régi vitát, hogy ki viseli a hibakeresés költségét. A kutatók a 2009-es „No More Free Bugs” kampány óta érvelnek azzal, hogy a gyártók ingyenes munkából profitálnak, ezért nem diktálhatják a feltételeket. A gyártók szerint a működő exploitok közzététele a javítás előtt az ügyfeleiket veszélyezteti. A hibák valódiságát egyik fél sem vitatja: a Microsoft mind a négyhez CVE-bejegyzést adott ki.

Erről írt még: [MSRC Blog](https://www.microsoft.com/en-us/msrc/blog/2026/05/a-shared-responsibility-protecting-customers-through-coordinated-vulnerability-disclosure), [DoublePulsar](https://doublepulsar.com/microsofts-stance-on-zero-day-exploits-is-a-dumpster-fire-of-their-own-making-0946117940a4)

Forrás: [TechCrunch](https://techcrunch.com/2026/05/29/microsoft-under-fire-for-threatening-security-researcher-with-criminal-investigation/), 2026. május 29.
