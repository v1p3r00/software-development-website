---
title: "Két kémprogramhoz köti az ESET a Sednit ukrán katonák elleni kémkedését"
description: "A BeardShell és a Covenant legalább 2024 áprilisa óta használatban van."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Hálózati switchek patchkábelekkel"
coverCredit: "Fotó: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [it-hírek, biztonság, APT]
date: 2026-03-10 13:15
---

Az orosz állami hátterű Sednit hackercsoport legalább 2024 áprilisa óta kémkedik ukrán katonák után egy két implantátumra, a BeardShellre és a Covenantra épülő eszközkészlettel, a szlovák ESET biztonsági cég kutatása szerint. A Help Net Security 2026. március 10-én számolt be az eredményekről. Mindkét implantátum más felhőtárhely-szolgáltatót használ a kommunikációhoz, így a művelet akkor is folytatódhat, ha az egyik csatornát leállítják.

## Ki a Sednit

A Sednit, más néven APT28 vagy Fancy Bear, az egyik legismertebb orosz kiberkémcsoport. Az amerikai igazságügyi minisztérium 2016-ban a GRU, az orosz katonai hírszerzés 26165-ös egységéhez kötötte.

## A kezdet: SlimAgent

A nyomozás 2024 áprilisáig nyúlik vissza, amikor az ukrán számítógépes vészhelyzeti csapat, a CERT-UA egy SlimAgent nevű eszközt talált egy ukrán kormányzati számítógépen. A SlimAgent rögzíti a billentyűleütéseket, képernyőképeket készít és begyűjti a vágólap tartalmát.

Az ESET régebbi, hasonló mintákat is talált, amelyeket már 2018-ban bevetettek két európai ország kormányzati szervei ellen. A kutatók szerint a SlimAgent az Xagent billentyűnaplózó moduljából fejlődhetett ki. Az Xagent hátsó ajtót a Sednit több mint hat évig kizárólagosan használta.

## BeardShell

A BeardShellt ugyanazon az ukrán gépen találták 2024-ben. PowerShell-parancsokat futtat egy .NET futtatókörnyezetben, és az Icedrive felhőtárhelyet használja vezérlőcsatornaként, így a forgalma hétköznapi felhőhasználatnak tűnik. Az ESET nagy bizonyossággal a Sednithez köti a BeardShellt, mert ritka, más Sednit-eszközökben is látott álcázási technikát használ, és a SlimAgenttel együtt bukkant fel. Az implantátumot 2025-ben és 2026-ban is használták, főleg ukrán katonák elleni hosszú távú műveletekben.

## Covenant

A Covenant egy nyílt forrású .NET keretrendszer a behatolás utáni szakaszra, több mint 90 beépített feladattal, például adatlopással, a célpont megfigyelésével és a hálózaton belüli továbblépéssel. A Sednit 2023 óta módosított változatát használja fő kémimplantátumként. A BeardShell tartalékként szolgál arra az esetre, ha a Covenant felhős infrastruktúráját leállítják.

Az ESET 2025-ben a Covenant által használt felhőtárhelyeket elemezve olyan gépeket talált, amelyeket több mint hat hónapja megfigyeltek. A CERT-UA szerint a Sednit 2026 januárjában a Covenantot célzott adathalász kampányokban vetette be, amelyek a CVE-2026-21509 azonosítójú sebezhetőséget használták ki.

## Folytonosság a csapatban

Az ESET szerint az eszközök kódban és technikákban is osztoznak a Sednit 2010-es évekbeli kártevőivel, ami arra utal, hogy ugyanannak a fejlesztőcsapatnak legalább egy része még mindig dolgozik.

## Miért fontos

A legitim felhőtárhely vezérlőcsatornaként való használata megnehezíti az észlelést, mert az ilyen szolgáltatások teljes tiltása gyakran nem lehetséges. A réteges felépítés, amelyben tartalék implantátum vár a fő kiesése esetére, megmutatja, mennyi energiát fektet a Sednit az ukrán katonai célpontokhoz való hosszú távú hozzáférésbe. A védekezők az ESET eredményei alapján mindkét implantátumot és felhőforgalmukat kereshetik.

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/03/10/sednit-espionage-toolkit-stealing-data/), 2026. március 10.
