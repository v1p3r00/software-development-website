---
title: "A Patchwork hackercsoport 123 szervezetet vett célba a BADNEWS hátsó kapuval"
description: "A Group-IB szerint az indiai kötődésű kémcsoport főként pakisztáni kormányzati szerveket támadott, feltört postafiókokból küldött e-mailekkel."
cover: "/images/library/lib-security-hacker-conf/cover.webp"
coverAlt: "Csapatok egy capture-the-flag hackerversenyen a DEF CON-on"
coverCredit: "Fotó: Tony Webster / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:DARPA_Cyber_Grand_Challenge_CTF_(Capture_the_Flag)_at_DEF_CON_24.jpg"
tags: [it-hírek, biztonság, kémkedés]
date: 2026-12-08 07:09
---

A Patchwork néven ismert kiberkémcsoport 123 szervezetet vett célba adathalász kampányokban, amelyekkel régóta használt BADNEWS hátsó kapuját juttatja a gépekre. Ezt a Group-IB kutatása állapítja meg, amelyről a The Hacker News 2026. december 7-én írt. A célpontok közül több mint 100 Pakisztánban van, és nagyjából háromötödük szövetségi vagy tartományi kormányzati szerv.

A Patchwork indiai kötődésű támadócsoport, más néven Chinastrats, Dropping Elephant, Louse, Operation Hangover, Quilted Tiger és Zinc Emerson.

## Kiket támadtak

A pakisztáni kormányzati szerveken túl magáncégek, internetszolgáltatók és távközlési cégek is szerepelnek a listán. Kínában egyetemeket, kutatóintézeteket, repülőgépipari és energetikai vállalatokat támadott a csoport, Srí Lankán pedig a fegyveres erők tagjait.

## Hogyan működnek a támadások

Az adathalász e-mailek valódi, korábban feltört postafiókokból érkeznek, ezért nehezebb kiszúrni őket. Szokásos üzleti levélnek álcázzák őket, például éves közgyűlési anyagok beküldésének.

Minden üzenethez jelszóval védett RAR-archívum tartozik mellékletként vagy linkként, a jelszó pedig ott van a levélben. Az archívumban egy kártékony Windows-parancsikon (LNK) található. Megnyitáskor álcázott PowerShell-kódot futtat, amely:

- egy csalidokumentumot jelenít meg az áldozatnak,
- letölt egy legitim futtatható fájlt és egy kártékony DLL-t,
- létrehoz egy percenként futó ütemezett feladatot.

A legitim program ezután betölti a DLL-t (DLL side-loading), amely visszafejti a BADNEWS kártevőt, és a memóriában futtatja. Az ütemezett feladatok Google- és Microsoft-frissítőnek álcázzák magukat, például GoogleUpdateTask és MicrosoftEdgeUpdateTask néven.

## A BADNEWS hátsó kapu

A BADNEWS rendszerinformációkat gyűjt, és HTTPS-en keresztül kommunikál a vezérlőszerverrel. Parancsokat futtathat a cmd.exe-n keresztül, fájlokat tölthet fel és le, programokat indíthat, képernyőképeket készíthet és naplózhatja a billentyűleütéseket. A The Hacker News szerint a kártevőt 2015 óta kizárólag a Patchwork használja. A nevét onnan kapta, hogy RSS-hírcsatornákon, fórumokon, blogokon és dinamikus DNS-en keresztül találja meg a vezérlőszervereit. A Forcepoint 2016-ban úgy írta le, hogy „képes tetszőleges parancsok futtatására, képernyőképek készítésére, önfrissítésre”.

A Patchwork eszköztárában szerepel még a Quasar RAT, a Brute Ratel C4, az xRAT, az NDiskMonitor, az EyeShell, a PGoShell, a Protego és a VajraSpy.

## Amit a nyitva hagyott munkakönyvtárak elárultak

A Group-IB a támadók nyilvánosan elérhető munkakönyvtárait is megtalálta. Az egyik fájl, a creds_huge.txt 65 postafiókot és 1200 jelszót tartalmazott, egy másik, a creds_focus.txt 20 postafiókot és 400 jelszót. Mindkettő jelszószórásos (password spraying) támadásokra utal.

Egy második könyvtárban felderítő szkriptek, webmail-, SSH- és adatbázis-belépések elleni támadóeszközök, valamint a Roundcube, a Zimbra és más interneten elérhető rendszerek kihasználására szolgáló kódok voltak. A Group-IB szerint a támadók HTTP PUT kéréssel, WebDAV-on és alkalmazások feltöltő űrlapjain keresztül próbáltak PHP és JSP webshelleket feltölteni. A Cisco Smart Install funkcióval hálózati eszközök konfigurációs adatait is megszerezték.

## Egy szomszédos kampány

A The Hacker News a Bitter nevű, szintén dél-ázsiai fókuszú csoport tevékenységéről is beszámolt, amelyet Manlinghua néven is ismernek. A 360 Advanced Threat Research Institute szerint a Bitter 2026. október 28. és november 17. között egy meg nem nevezett kínai szervezetet támadott. Távoli asztali kapcsolatot, a Microsoft OneDrive-ot utánzó VerifiedUpdaterTaskMachine nevű ütemezett feladatot és hátsó kapukat használt, és megpróbált továbbterjedni a hálózatban.

## Mit jelent ez a vállalkozásodnak

A legtöbb szervezet nem célpontja állami kötődésű kémkedésnek, de a kampányban használt technikák gyakoriak, és olcsón lehet védekezni ellenük.

- Gyanakodj a jelszóval védett archívumokra az e-mailekben, különösen ha a jelszó ugyanabban a levélben van. Sok levélszűrő nem lát beléjük.
- Tiltsd le vagy figyeld az e-mailből érkező LNK fájlokat és az általuk indított PowerShellt.
- Nézd át a percenként futó, illetve szokatlan helyről böngészőfrissítőnek kiadott ütemezett feladatokat.
- Védd a postafiókokat MFA-val és zárolási szabályokkal. A Patchwork jelszólistái mutatják, hogy a webmail elleni jelszószórás továbbra is működő belépési pont.
- Frissítsd gyorsan az interneten elérhető levelezőszervereket, például a Roundcube-ot és a Zimbrát, és kapcsold ki a Cisco Smart Installt, ahol nincs rá szükség.

Forrás: [The Hacker News](https://thehackernews.com/2026/12/patchwork-hackers-target-123.html), [Group-IB](https://www.group-ib.com/blog/patchwork-exposed/)
