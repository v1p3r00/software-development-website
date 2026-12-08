---
title: "Nem talált hátsó ajtót két drónban a DJI által megrendelt audit"
description: "Az OnDefend csak alacsony kockázatú hibákat jelzett az Air 3S és a Matrice 4E esetében, miközben a DJI megtámadja FCC-listázását."
cover: "/images/library/lib-creative-photographer-2/cover.webp"
coverAlt: "Fényképezőgépet tartó fotós"
coverCredit: "Fotó: CCØ BAY / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Photographer-camera.jpg"
tags: [it-hírek, kreatív eszközök, drónok, biztonság]
date: 2026-05-29 13:15
---

A DJI megbízásából készült biztonsági audit nem talált hátsó kaput, és arra utaló jelet sem, hogy adatok hagynák el az Egyesült Államokat a cég két drónjánál. A CineD 2026. május 29-én számolt be a floridai Jacksonville-ben működő OnDefend kiberbiztonsági cég eredményeiről. A DJI ezekkel az eredményekkel próbál lekerülni az amerikai Szövetségi Hírközlési Bizottság (FCC) úgynevezett Covered Listjéről.

## Mit vizsgáltak

Az OnDefend, amelynek csapatában korábbi amerikai katonai és kormányzati szakemberek is dolgoznak, két terméket vizsgált: a fogyasztói DJI Air 3S-t az RC 2 vezérlővel és a DJI Fly alkalmazással, valamint az ipari DJI Matrice 4E-t az RC Plus 2 Enterprise vezérlővel és a Pilot 2 alkalmazással. A munka 2025 októberétől 2026 márciusáig tartott. Mindkét modellből két példányt teszteltek beltérben és kültéren. Az OnDefend szerint a fogyasztói példányokat a DJI értesítése nélkül, kiskereskedelemben vásárolta.

A tesztek kiterjedtek a jailbreakkel és a firmware módosításával szembeni ellenállásra, a megmagyarázatlan rádiókibocsátásra, az ellátási lánc manipulálására és az engedély nélküli hardvermódosításokra, valamint a drónok és alkalmazások hálózati forgalmára. Az OnDefend a DJI Local Data Mode üzemmódját is ellenőrizte. Ez megakadályozta, hogy az alkalmazás adatai az internetre jussanak, és a normál módra visszaváltás után sem szivárogtak ki korábbi repülési adatok, a vezérlő operációs rendszere és más alkalmazásai azonban továbbra is kapcsolódhatnak.

## Az eredmények

Az audit nem talált kritikus, magas vagy közepes kockázatú problémát. Tíz alacsony kockázatú megállapítást és tizenhárom kisebb észrevételt sorolt fel. Ezek között szerepelt URL-ekben látható hitelesítési token a DJI Fly és a Pilot 2 alkalmazásban, gyenge TLS-beállítás, tárolt cross-site scripting hiba a DJI Fly-ban, szolgáltatásmegtagadásos probléma egy nyitott porton, path traversal hiba a FlyShare-ben és egy alapértelmezett, közös Wi-Fi-jelszó, amelyet a DJI azóta javított.

Az amerikai címekre feloldódó forgalomban az Alibaba és a Tencent tartalomkiszolgáló hálózatai is megjelentek, a Google, az Amazon és a Mozilla mellett. Az OnDefend azt javasolta, hogy a forgalmat egyértelműbben amerikai infrastruktúrára tereljék, az amerikai modellekből távolítsák el a 4G-modemekhez szánt antennaszerkezeteket, a pilóták valódi elszigeteléshez bontsák a vezérlő Wi-Fi-kapcsolatát, és a DJI Trust Center útmutatója igazodjon a termékek tényleges működéséhez.

## Az FCC-tilalom

Az FCC 2025. december 22-én felvette Covered Listjére a DJI-t, az Autelt és gyakorlatilag minden külföldön gyártott drónt. A lépés megakadályozza az új berendezések engedélyezését, de a már használatban lévő drónokat nem tiltja le. A döntés a 2025-ös amerikai védelmi felhatalmazási törvény (NDAA) 1709. cikke alapján a Fehér Ház által összehívott tárcaközi testület megállapítását követte.

A DJI fellebbez. A CineD szerint Adam Welsh, a DJI globális szakpolitikai vezetője azzal érvel, hogy a szakpolitikát tényekre kell alapozni, és a technikai bizonyítékok nem támasztják alá a listára vétel mögötti aggályokat. A DJI a beadványára érkezett több mint 3000 nyilvános észrevételre hivatkozik, és azt kéri, hogy az FCC vegye figyelembe az OnDefend eredményeit.

## A fenntartások

A CineD maga is a DJI által engedélyezett, mindössze két modellre kiterjedő auditként írja le a munkát. Ez arról szól, mennyire biztonságosak ezek a platformok, nem pedig a korlátozás mögötti szakpolitikai érvekről. Nyitott kérdés, hogy az FCC újragondolja-e a döntést.

Forrás: [CineD](https://www.cined.com/dji-drone-security-audit-finds-no-backdoors-or-data-leaving-the-us-its-case-against-the-fcc-ban/), 2026. május 29.
