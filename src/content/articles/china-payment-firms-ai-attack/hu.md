---
title: "AI-val támadták több mint 50 kínai fizetési cég banki kapcsolatait a Caixin szerint"
description: "A támadók a hírek szerint a cégek ügyviteli rendszerén át küldtek utalási megbízást a bankoknak. A legutóbbi hullám szenteste jött, egy cég kára ismert."
cover: "/images/library/lib-business-stock-2/cover.webp"
coverAlt: "A frankfurti tőzsde kereskedési terme"
coverCredit: "Fotó: Ank Kumar / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Frankfurt_Stock_Exchange_(Ank_Kumar,_Infosys)_01.jpg"
tags: [it-hírek, security, fintech]
date: 2026-12-28 07:44
image: /articles/china-payment-firms-ai-attack/share-hu.jpg
---

Hackerek AI-eszközökkel támadtak közvetlen banki kapcsolattal rendelkező számlákat több mint 50 kínai fizetési cégnél. Erről a Caixin gazdasági magazin írt december 26-án. A legutóbbi hullám december 24-én éjjel érkezett. Egyes vállalati számlákról pénzt is elutaltak, a Caixin egyik forrása szerint több millió jüant, ami több százezer dollárnak felel meg.

A részletek a Caixintól és meg nem nevezett forrásaitól származnak. A TechCrunch és a Reuters átvette a hírt. Az érintett cégek nevét nem hozták nyilvánosságra.

## Hogyan zajlott a támadás

A nagyobb cégek gyakran közvetlenül a bankjukhoz kötik a belső rendszereiket. A könyvelőprogramban jóváhagyott számlából így magától lesz utalási megbízás, és senkinek sem kell belépnie a netbankba. Kínában ezt közvetlen bank-vállalat kapcsolatnak hívják.

A Caixin szerint a támadók ennek a vállalati oldalát célozták meg:

- Sebezhetőségeken át jutottak be a cégek ERP-rendszerébe, amely a könyvelést és a beszerzést kezeli, valamint az irodai rendszerekbe.
- Módosították az ott futó kódot.
- Utalási megbízásokat küldtek a bankoknak, amelyek a cég megbízásának tűntek.

Az érintett kapcsolatok többsége a Kingdee és a Yonyou szoftverére épül. Ez a két nagy kínai ERP-szállító. Ez még nem bizonyítja, hogy a termékeik hibásak. A TechCrunch megjegyzi, hogy nem tisztázott a szoftveres sebezhetőségek szerepe, és azt sem tudni, milyen AI-eszközöket használtak a támadók.

## Egy közvetítő volt a gyenge pont

Egy cégről tudni, hogy pénzt veszített. A kapcsolatát egy sanghaji fizetési cég ügynöke adta, amelyet a Caixin „negyedik félnek” nevez. Ezek a fizetési cég és az ügyfél között álló közvetítők.

A UnionPay egyik forrása megerősítette a Caixinnak, hogy egy ilyen negyedik fél kapcsolatát törték fel. Hozzátette, hogy a közvetlen tranzakciók nem mennek át a UnionPay rendszerén, hanem a cég és a bankja között zajlanak.

Egy iparági forrás szerint az engedélyes fizetési cégeknek a bankokéval azonos biztonsági szintet kell tartaniuk. A negyedik feleknél ez kevésbé egyértelmű.

## Egy nagyobb hullám része

A Caixin szerint ez az első ilyen eset Kína szárazföldi részén azóta, hogy szeptember végén világszerte megszaporodtak a pénzügyi rendszerek elleni, AI-val segített támadások. A hírek szerint a kínai pénzügyi hatóságok erősebb védelmet kértek.

A térség más országaiban is jelentettek eseteket karácsony körül. A dél-koreai vámhivatal [feltehetően AI-val segített támadásról](/hu/articles/south-korea-customs-ai-hack/) számolt be, amely nagyjából 860 ezer utast érinthet. Szingapúrban [az NHG Health rendszeréből](/hu/articles/singapore-nhg-health-breach/) körülbelül 1,1 millió ember adataihoz fértek hozzá. Nincs közzétett bizonyíték arra, hogy az esetek összefüggnek.

## Mit jelent ez a vállalkozásodnak

Az európai cégek is összekötik az ügyviteli szoftverüket a bankkal, API-n vagy automatikus fájlcserén keresztül. Ezzel az úttal bárhol vissza lehet élni, AI-val és anélkül is.

- **Kérj második jóváhagyást.** Egy megadott összeg felett és minden új kedvezményezettnél ember erősítse meg az utalást a banknál, az ERP-rendszeren kívül.
- **Állíts be limitet a banknál.** A napi keret és az engedélyezett kedvezményezettek listája akkor is véd, ha a saját szerveredet már átvették.
- **Tudd meg, ki üzemelteti a kapcsolatot.** Kérdezd meg a szállítódat, dolgozik-e benne másik cég, ki módosíthatja a kódot, és hogyan naplózzák a változásokat.
- **Frissítsd és zárd el az ERP-rendszert.** Az internetről csak VPN-nel és többlépcsős belépéssel legyen elérhető.
- **Figyelj az ünnepekre.** A támadás december 24-én éjjel jött, amikor kevesen dolgoznak. Kapcsold be az utalási értesítéseket, és döntsétek el előre, ki reagál.

Ha ismeretlen utalást látsz, először a bankot hívd, és csak utána keresd az okot. Egy utalás megállításának esélye gyorsan csökken.

Források: [Caixin a Sina oldalán](https://3g.sina.com.cn/news/detail/5380483986752176.html), [TechCrunch](https://techcrunch.com/2026/12/27/asia-pacific-ends-2026-on-high-cyber-alert/)
