---
title: "Kémprogramok felderítését segítő naplózást kapott az Android"
description: "A veszélyeztetett felhasználóknak szánt Advanced Protection része."
cover: "/images/library/lib-security-cctv-2/cover.webp"
coverAlt: "Térfigyelő kamerák egy tető szélén"
coverCredit: "Fotó: Fourhazzy / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Closed-circuit_television_(CCTV)_cameras.jpg"
tags: [it-hírek, biztonság, Android, kémprogramok]
date: 2026-05-12 21:15
---

A Google elindította az Intrusion Loggingot, egy androidos funkciót, amely titkosított igazságügyi naplókat vezet, hogy a kémprogramok célpontjai utólag bizonyítani tudják a támadást. Az Android Advanced Protection Mode (fejlett védelmi mód) választható része, és az Amnesty Internationallel közösen fejlesztették. A TechCrunch 2026. május 12-én számolt be róla, ugyanazon a napon, amikor az Amnesty biztonsági laborja technikai útmutatót tett közzé.

## Mit naplóz

A telefon naponta egyszer naplót készít, és a felhasználó Google-fiókjában tárolja, a felhasználó által létrehozott kulccsal titkosítva. Csak a felhasználó tudja visszafejteni, sem a Google, sem harmadik fél nem. Fontos, hogy a napló a felhőben van, mert a kémprogramok gyakran törlik a nyomokat magán a készüléken.

Az Amnesty szerint a napló háromféle eseményt rögzít. A biztonsági események között vannak a feloldási kísérletek, az Android Debug Bridge (ADB) parancsai és fájlátvitelei, az alkalmazások telepítése és eltávolítása, valamint az alkalmazásfolyamatok indítása. A DNS-események azt mutatják, mely hostneveket melyik alkalmazás kérdezte le, és milyen IP-címeket kapott. A kapcsolati események az ezekre a címekre irányuló kapcsolatokat mutatják. A TechCrunch hozzáteszi, hogy a napló a törlési kísérleteket is rögzíti. Minden bejegyzés JSON-formátumú, időbélyeggel és az érintett alkalmazás nevével.

## Kinek szól

Az Advanced Protection Mode tavaly indult, és azoknak szól, akiket állami kémprogramok vagy rendőrségi igazságügyi eszközök fenyegetnek, például emberi jogi jogvédőknek, aktivistáknak, újságíróknak és ellenzékieknek. A TechCrunch az Apple Lockdown Mode-jához hasonlítja. Felidéz egy szerbiai esetet, amelyben a rendőrség egy Cellebrite-eszközzel feloldott egy telefont, majd kémprogramot telepített rá.

Az Amnesty, amely tervezési partnerként vett részt, szerint a funkció alapvető változást hoz az androidos eszközökről elérhető igazságügyi adatok mennyiségében és minőségében. Frissítette nyílt forrású eszközeit, az AndroidQF-et és az MVT-t, hogy a vizsgálók begyűjthessék és elemezhessék a naplókat. Útmutatója leírja, hogyan kapcsolható be a funkció a Beállítások, Biztonság és adatvédelem, Advanced Protection menüben, és hogyan tölthetők le és fejthetők vissza a naplók.

## Korlátok

A Google szerint a funkció jelenleg minden olyan készülékre érkezik, amelyen az Android 16 decemberi frissítése vagy újabb fut, egyelőre azonban csak Pixel telefonokon működik. Az Amnesty arra számít, hogy később más gyártók is követik. A készüléket Google-fiókhoz kell kötni. A naplókat nem lehet utólag begyűjteni, ezért a funkciónak már a támadás előtt bekapcsolva kell lennie. Mivel a naplók böngészési előzményeket és kapcsolatokat is tartalmaznak, az Amnesty hangsúlyozza, hogy csak biztonságos módon és a felhasználó tájékoztatott beleegyezésével szabad megosztani őket.

Erről írt még: [Amnesty International Security Lab](https://securitylab.amnesty.org/latest/2026/05/android-intrusion-logging-as-a-new-source-of-data-for-consensual-forensic-analysis/)

Forrás: [TechCrunch](https://techcrunch.com/2026/05/12/google-launches-new-android-security-feature-to-help-uncover-spyware-attacks/), 2026. május 12.
