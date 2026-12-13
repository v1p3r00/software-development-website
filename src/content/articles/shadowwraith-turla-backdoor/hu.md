---
title: "A Microsoft bemutatta a ShadowWraith nevű .NET-hátsóajtót, amely az orosz Turla kémcsoporthoz köthető"
description: "A Microsoft szerint a ShadowWraith memóriában fordít és futtat C#-kódot, és a Storm-2453 használja, amely valószínűleg a Secret Blizzard, azaz a Turla alcsoportja."
cover: "/images/library/lib-security-hacker-conf-2/cover.webp"
coverAlt: "Munkaasztalok egy hackerkonferencia versenyterében"
coverCredit: "Fotó: ArnoldReinhold / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Contest_area_Def_Con_24.agr.jpg"
tags: [it-hírek, biztonság, kártevő, microsoft]
date: 2026-12-13 07:32
image: /articles/shadowwraith-turla-backdoor/share-hu.jpg
---

A Microsoft Threat Intelligence technikai elemzést közölt a ShadowWraith nevű Windows-hátsóajtóról, amely C#-forráskódot kap az üzemeltetőitől, majd azt a fertőzött gépen a memóriában lefordítja és lefuttatja. A csütörtökön, december 11-én megjelent jelentés a kártevőt a Storm-2453 nevű csoporthoz köti, amelyről a Microsoft „közepes bizonyossággal” úgy véli, hogy a Secret Blizzard egyik alcsoportja. A Secret Blizzard a Microsoft elnevezése arra az orosz állami kémcsoportra, amelyet más kutatók Turla néven ismernek.

A jelentés a FrostyMorph nevű obfuszkációs eszközzel is foglalkozik, amely a Secret Blizzard más kártevőit védi. Ehhez a Microsoft ingyenes visszafejtő eszközt is közzétett a GitHubon.

## Hogyan működik a ShadowWraith

Az elemzés egyetlen mintán alapul, egy 64 bites .NET futtatható állományon. Legfontosabb tulajdonsága a rugalmasság. Az üzemeltetők küldhetnek egy C#-kódblokkot egyszeri lefordításra és futtatásra, vagy kérhetik, hogy a hátsóajtó modulként fordítsa le, amely a memóriában marad és többször is használható. Mivel a kódnak soha nem kell külön eszközként a lemezre kerülnie, ez megnehezíti az észlelést.

További parancsokkal módosítható egy modul lekérdezési gyakorisága, hozzáadhatók vagy törölhetők vezérlőszerverek, leállítható a futás, illetve eltávolítható maga az implantátum és a nyomai. A konfiguráció XML formátumú, és vagy egy rögzített útvonalon lévő fájlból, vagy a programba épített titkosított példányból töltődik be. A Microsoft szerint eddig csak a beépített példányt használták, de elképzelhető, hogy az üzemeltetők később fájlt töltenek be. Egy konfiguráció több vezérlőszervert is tartalmazhat.

A forgalom jól védett. Minden kimenő üzenetet új, 32 bájtos AES-kulccsal titkosít, ezt a kulcsot pedig a konfigurációban szereplő nyilvános RSA-kulccsal csomagolja be. Az üzenet hash-értékét aláírja, hogy a szerver ellenőrizni tudja az implantátumot. Küldés előtt egy második, konfigurálható obfuszkációs réteget is alkalmaz, a vizsgált mintákban XOR-t, majd HTTP POST kérésben továbbítja az adatot.

## Kik állnak mögötte, és kik a célpontok

„A Secret Blizzard orosz állami szereplő széles körben használ kifinomult, egyedi, .NET-alapú kémkedési keretrendszereket”, írja a Microsoft. Az amerikai CISA 2023 májusában a csoport Snake nevű kártevőjét az orosz FSZB 16. központjának egyik egységéhez kötötte.

A Microsoft szerint a Storm-2453 főként ázsiai és közel-keleti hálózatokat támad. Egy másik alcsoport, amely a Kazuar hátsóajtóhoz köthető, Európára, Ázsiára és Dél-Amerikára összpontosít. Mindkettő aktívan támadja Ukrajnát, ahol a Secret Blizzard jelenlegi tevékenységének nagy része zajlik. A csoport jellemző célpontjai a külügyminisztériumok, nagykövetségek, kormányhivatalok, védelmi minisztériumok és hadiipari cégek, az ellopott adatok között pedig dokumentumok, PDF-ek és e-mailek vannak.

A Kazuar-alcsoport a Microsoft által FrostyStash néven említett keretrendszert használja, amelyet a Google júniusban STOCKSTAY néven hozott nyilvánosságra. A FrostyMorph, amelyet a Google K1MORPHER-nek hív, elrejti a FrostyStash és a Kazuar szövegeit és konstansait, a dekódoló kulcsot pedig a .NET-szerelvény metaadataiban tárolt GUID-ból állítja elő. A Microsoft visszafejtő eszközéhez .NET 10 SDK kell, a leírás szerint pedig csak elszigetelt környezetben szabad futtatni.

A jelentések nem árulják el, mikor észlelték először a ShadowWraitht, hogyan jut el a gépekre, és hány szervezetet érint.

## Mit jelent ez a vállalkozásodnak

A jelentés nem nevez meg szoftveres sebezhetőséget, így nincs mit javítani. A válasz az észlelés és a rendszerek megerősítése. A legtöbb cég nem szerepel a Secret Blizzard célpontjai között, de a kormányzattal, diplomáciával vagy védelmi szektorral dolgozó szervezeteknek, a beszállítókat is beleértve, érdemes odafigyelniük.

- Ellenőrizd, hogy a Microsoft Defender jelzi-e a Backdoor:Win64/ShadowWraith.A!dha és a Backdoor:MSIL/ShadowWraith.B!dha mintákat, és figyeld a Defender for Endpoint „Secret Blizzard actor activity detected” riasztását.
- A Microsoft javasolja a hálózatvédelem, a módosítás elleni védelem, a blokkoló módú EDR, a felhőalapú és valós idejű védelem, valamint a támadási felületet csökkentő szabályok bekapcsolását.
- Tűzfalszabállyal korlátozd a nyilvános hálózatok felé irányuló kimenő RDP-kapcsolatokat.
- Keress szokatlan, memóriában végzett .NET-fordítást olyan gépeken, ahol fejlesztőeszközöknek nem kellene futniuk.

Forrás: [Microsoft Security Blog](https://www.microsoft.com/en-us/security/blog/2026/12/11/shadowwraith-frostymorph-reverse-engineering-secret-blizzards-net-arsenal/), [The Hacker News](https://thehackernews.com/2026/12/microsoft-details-shadowwraith-windows.html)
