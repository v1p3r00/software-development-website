---
title: "Kiadta az Anthropic a Rattle-t, a Rusthoz hasonló nyelvet, amely az x86-os gépi kódig bizonyítja a helyességet"
description: "A Rattle a fordításba építi a formális bizonyítást, és AI által írt szoftverre készült. Az Anthropic auditálatlan kutatási előzetesnek nevezi, amelyet nem tart karban."
cover: "/images/library/lib-keyboard-programmer-2/cover.webp"
coverAlt: "Programozáshoz használt osztott, ergonomikus billentyűzet"
coverCredit: "Fotó: Trougnouf / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Split_keyboard_(IMG_20210503_145935).jpg"
tags: [it-hírek, programozás, ai]
date: 2026-12-21 07:42
image: /articles/anthropic-rattle-verified-language/share-hu.jpg
---

Az Anthropic közzétette a Rattle-t, egy Rusthoz hasonló programozási nyelvet, amely a fordítási folyamatba építi a formális ellenőrzést, írta december 19-én a The New Stack. A kód Apache 2.0 licenccel érhető el a GitHubon. Az Anthropic kutatási előzetesnek nevezi, amelyet nem tart karban és amelyhez nem fogad el hozzájárulásokat, és óva int az éles használattól.

## Hogyan működik a Rattle

A projekt leírása szerint a Rattle függő típusos nyelv általános célú programokhoz, amelyek helyessége végponttól végpontig bizonyított, egészen a célprocesszoron futó futtatható állomány bájtjaiig. A függvényekhez előfeltételek és utófeltételek tartoznak, ezeket az AnTT nyelven kell megírni. Az AnTT függő típuselmélet és bizonyításellenőrző, amelyet az Anthropic ugyanabban a tárhelyben ad ki.

A fordító formális szemantikát ad a Rattle köztes reprezentációjának, a MIR-nek. A szerződésekből a MIR-re vonatkozó bizonyítási kötelezettségek lesznek. Ezután ellenőrzött backendek fordítják le a MIR-t x86-os Linux futtatható állománnyá, és mindegyiknek meg kell őriznie a program jelentését. Ha egy bizonyítás nem sikerül, a build leáll, hacsak a fejlesztő a Bazelben vagy egy külön kapcsolóval ki nem kapcsolja az ellenőrzést.

A tervezés abból indul ki, hogy a kód és a bizonyítások nagy részét nyelvi modellek írják majd. A The New Stack szerint a kiadás két Agent Skillt is tartalmaz, rattle és antt néven, amelyek abban segítik az AI-ügynököket, hogy az implementációt a bizonyítással együtt állítsák elő. Gyakorlati haszon a sebesség is: ha a hívó bizonyította, hogy az index érvényes, a vektor elérő függvénye kihagyhatja a futásidejű határellenőrzést.

## Ellenőrzött zlib és más számok

A fő bemutató egy ellenőrzött zlib. Három implementáció felel meg ugyanannak a nagyjából 500 soros specifikációnak, és az egyik bizonyított, beágyazott AVX-512 assemblyt használ. Az implementációk a Bazelen keresztül cserélhetők anélkül, hogy a rájuk épülő bizonyításokhoz hozzá kellene nyúlni. Az előzetes méréseken egy AMD EPYC 9R45 processzoron, 42 tesztfájllal az ellenőrzött zlib nagyjából 1,5-szer gyorsabban tömörítette ki a teljes fájlokat, mint a libdeflate. A The New Stack megjegyzi, hogy a streaming és az előre beállított szótárak hiánya korlátozza az összehasonlítást.

Az Anthropic céljai között szerepel, hogy a debug buildek tízszer gyorsabbak legyenek a Rustnál, az inkrementális buildek pedig 100 ezredmásodperc alatt elkészüljenek a szerkesztéstől a binárisig. A leírás ezeket célként, nem mért eredményként tünteti fel. Egy sugárkövető programról is azt állítja, hogy előzetes mérések szerint felveszi a versenyt az ipari eszközökkel több millió alakzatot tartalmazó jeleneteken.

A Rattle az Anthropic októberi kutatására épít, amelyben a Claude a Theorem nevű céggel együtt több mint 100 nyílt forráskódú könyvtárban igazolt assembly szintű biztonsági tulajdonságokat.

## Ismert korlátok

Az Anthropic több hiányosságot is felsorol. A Rattle forráskódot MIR-ré alakító frontendet megbízhatónak tekintik, de nem ellenőrzik, mert a felszíni nyelvnek még nincs definiált szemantikája, így az csendben hibásan fordíthat. A bizonyítások egy x86- és Linux-modellnél érnek véget, amelyet valódi hardveren tesztelnek, de nem bizonyítanak. Elavult AnTT-gyorsítótárak korábban hamis állításokat is átengedtek, bár a Bazellel ilyen esetről a cég nem tud. Egyelőre csak egyetlen, glibc nélküli x86-64-es Linux felhasználói folyamat támogatott, és a bizonyítások nem zárják ki az erőforrás-kimerítést vagy az időzítésen alapuló oldalcsatornákat. A leírás szerint a Rattle biztonsági auditon nem esett át.

A The New Stack egy folyamatkockázatra is figyelmeztet: ahol ügynökök olvasztják be a pull requesteket, ott egy szerződés gyengítése könnyű alternatívája lehet a hiba javításának. A portál jelzi, hogy tulajdonosa, az Insight Partners befektetője az Anthropicnak.

## Mit jelent ez a vállalkozásodnak

A Rattle nem olyan eszköz, amelyet ma érdemes bevezetni. Jól mutatja viszont, merre tart az AI-alapú programozás: ha egyre több kódot gépek írnak, a csapatok gép által ellenőrzött garanciákat is akarnak majd, nem csak teszteket. A biztonságkritikus szoftvert fejlesztő cégeknek érdemes figyelniük az ilyen formális ellenőrzési munkákat, mert a következő években ezek alakíthatják, hogyan vizsgálják és fogadják el az AI által generált kódot.

Forrás: [The New Stack](https://thenewstack.io/anthropic-rattle-verified-language/), [GitHub: anthropics/rattle](https://github.com/anthropics/rattle)
