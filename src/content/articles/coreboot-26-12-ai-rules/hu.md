---
title: "Új AMD EPYC alaplapokat támogat a coreboot 26.12, és tilos benne az AI-t szerzőként feltüntetni"
description: "A nyílt forráskódú firmware 33 új alaplapot és gépet ismer. Az AI-jal írt kódot már nem kell megjelölni, a felelősség azé, aki aláírja a módosítást."
cover: "/images/library/lib-hw-motherboard/cover.webp"
coverAlt: "Számítógép-alaplap közelről"
coverCredit: "Fotó: Lenharth Systems / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Computer_Motherboard_Closeup.jpg"
tags: [it-hírek, linux, firmware]
date: 2026-12-26 07:08
image: /articles/coreboot-26-12-ai-rules/share-hu.jpg
---

December 24-én megjelent a nyílt forráskódú coreboot firmware 26.12-es verziója. Több AMD EPYC szerveralaplapon fut, először támogatja az Ampere Altra szerverprocesszorokat, és módosultak az AI segítségével írt hozzájárulások szabályai is.

A firmware az első szoftver, amely a számítógép bekapcsolásakor elindul. Előkészíti a memóriát és a többi hardvert, majd elindítja az operációs rendszert. A coreboot nyílt alternatívája annak a zárt BIOS-nak vagy UEFI-nek, amelyet a legtöbb gyártó a gépeihez ad.

## Új szabályok az AI-ra

A projekt közlése szerint pontosították az AI segítségével készült hozzájárulások szabályzatát. Három dolog változik:

- A módosítások leírásában nem lehet olyan sor, amely AI-eszközt, ügynököt, modellt vagy szolgáltatót nevez meg vagy tüntet fel közreműködőként. Ezt automatikus ellenőrzés figyeli.
- Megszűnt az a korábbi előírás, hogy az ilyen módosításokat `AI-generated` címkével kell megjelölni. A felelősség az aláíró szerzőé.
- Egy AI-ügynök válaszolhat az egyes ellenőri megjegyzésekre annyit, hogy „Done” vagy „Ack”, de csak azután, hogy a fejlesztő mindegyiket jóváhagyta. Minden más választ embernek kell írnia.

A projekt tovább egyeztet az AI használatáról, a szabályok tehát még változhatnak.

## Szerverek: EPYC és Ampere

Az AMD EPYC Turin processzorok támogatása már a több foglalatos rendszerekre is kiterjed. A coreboot fut a kereskedelmi forgalomban kapható ASRock Rack TURIND8UD alaplapon, valamint az AMD két referencialapján, az egyfoglalatos Puricón és a kétfoglalatos Titanite-on.

Az Ampere Altra és Altra Max ARM-os szerverprocesszor, az első támogatott alaplap az ADLINK Alva. Ezek nem új chipek, a Phoronix szerint hat éve jelentek meg. A működő firmware-hez az Ampere saját összetevője, az alaplap beállításai és egy megbízható aláírókulcs is kell. Ezek nélkül a fordítás figyelmeztet, hogy a lemezkép nem fog elindulni.

## Laptopok és régebbi gépek

A Phoronix 33 újonnan támogatott alaplapot és gépet sorol fel. Köztük van a Framework Laptop 13 a 11. és a 12. generációs Intel processzorokkal, a Star Labs StarBook Mk VIII, több Google Chromebook-alaplap, valamint olyan régebbi gépek, mint a Lenovo ThinkPad T61 és T560 vagy a Dell Precision M4800.

Windowshoz is érkeztek javítások, például egyes alaplapoknál a beágyazott vezérlő jelzéseinek kezelésében. A biztonság terén a fejlesztők folytatták a külső adatokat feldolgozó kód átvizsgálását, egyetlen eszközben körülbelül tizenöt hibát javítottak. Tizenhárom Intel chipcsaládnál a gép már leáll az indulás közben, ha a processzor beállításának egy fontos lépése nem sikerül.

## A projekt számokban

A 26.09-es és a 26.12-es verzió között 116 szerző 1137 módosítást készített, közülük 28-an először vettek részt a munkában. 2026 egészében több mint 200 ember több mint 4000 módosítást küldött be. A következő verzió, a 27.03, 2027. március közepén várható.

## Mit jelent ez a vállalkozásodnak

Ha nyílt firmware-rel működő szervert vagy laptopot vennél, nézd meg, hogy pontosan az a modell szerepel-e a listán. A firmware házi cseréje után a gép akár el sem indul, ezért munkagépen mentés és visszaállítási lehetőség nélkül ne próbálkozz vele.

Az AI-szabályok a szoftverfejlesztő csapatoknak is hasznosak. Az elv egyszerű: a kódért az felel, aki beküldi, bármilyen eszköz segített is a megírásában. Ha a cégednél erről még nincs írott szabály, a corebooté rövid kiindulópont lehet.

Források: [coreboot](https://blogs.coreboot.org/blog/2026/12/24/announcing-coreboot-26-12/), [Phoronix](https://www.phoronix.com/news/Coreboot-26.12-Released)
