---
title: "Íves chipvezetékeket készített egyetlen High-NA EUV levilágítással a Samsung, az imec és az ASML"
description: "A vezetékek 18 nanométerenként követik egymást. Az imec tervezési tanulmánya 2,5 százalékkal magasabb órajelet vár, kész chipen ezt még nem mérték."
cover: "/images/library/lib-hw-wafer/cover.webp"
coverAlt: "Szilíciumszelet szivárványos tükröződéssel"
coverCredit: "Fotó: Enrique Jiménez / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Silicon_Wafer_20190210.jpg"
tags: [it-hírek, hardware]
date: 2027-01-01 07:13
image: /articles/high-na-euv-curved-wiring/share-hu.jpg
---

Íves fémvezetékeket készített chipekhez az imec kutatóközpont, a Samsung Electronics és az ASML, mégpedig egyetlen levilágítással egy High-NA EUV géppel. A vonalak 18 nanométerenként ismétlődnek. A partnerek 2026. december 14-én, az IEDM chipkonferencián jelentették be az eredményt, a Tom's Hardware pedig december 31-én elemezte részletesebben.

Az imec kapcsolódó tervezési tanulmánya szerint egy ilyen vezetékezésű processzorblokk nagyjából 2,5 százalékkal gyorsabban futhat. A szám egy terv szimulációjából származik, kész chipen senki sem mérte meg.

## Miért jó, ha ível a vezeték

Egy chipben több mint egy tucat réteg fémvezeték köti össze a tranzisztorokat. A legfejlettebb chipeknél a legalsó rétegek szinte kizárólag egyenes, párhuzamos vonalakból állnak, mert ilyen apró méretben ezt a legkönnyebb levilágítani. Ha egy jelnek oldalra, a szomszédos sávba kell jutnia, fel kell mennie egy másik rétegbe, majd vissza. Minden ilyen függőleges átkötés, szaknyelven via, növeli az ellenállást és helyet foglal.

Az íves vezeték egyszerűen odakanyarodik, ahová kell. Az imec a legalsó fémrétegben hasonlította össze az íves és az egyenes elrendezést, és ezeket a különbségeket találta:

- **11 százalékkal több szabad hely** a következő rétegben az áramköri blokkok összekötésére.
- **9 százalékkal kevesebb fém** a 3. és a 13. réteg között.
- **13 százalékkal kevesebb via** a 2. és a 12. réteg között.
- **Nagyjából 3 százalékkal kisebb** ellenállás és kapacitás a Tom's Hardware szerint.

Kisebb ellenállás és kapacitás mellett gyorsabban terjed a jel, innen jön a becsült 2,5 százalék. A tesztterv egy Arm Cortex-M0, vagyis egy nagyon kicsi processzormag volt az imec A10 eljárásán, amely az 1 nm-es osztályba tartozik.

## Mit ad hozzá a High-NA

Az EUV gépek extrém ultraibolya fénnyel rajzolják fel a chipek mintáit. Ilyet a világon csak a holland ASML gyárt. Az NA a numerikus apertúra rövidítése, és azt jelzi, mennyi fényt gyűjt össze az optika. A mai EUV gépeknél ez 0,33, a High-NA gépeknél 0,55, így finomabb részletekre képesek.

Nélkülük a gyártók egy sűrű réteget gyakran több levilágításra bontanak, és ezeket pontosan egymáshoz kell igazítaniuk. Egyetlen levilágításnál kevesebb a lépés és a hibalehetőség. A gépek viszont nagyon drágák, ezért a chipgyártók bizonyítékot akarnak arra, hogy a megspórolt lépések megérik az árukat.

## Az elektromos mérés

A csapat ruténiumból is készített tesztvonalakat. Ez a fém a nagyon keskeny vezetékeknél jobban használható, mint a réz. A partnerek szerint a mérések szakadás és rövidzárlat nélküli vonalakat mutattak, és ez az első elektromosan is működő bemutató ilyen sűrűségnél. A Tom's Hardware hozzáteszi, hogy a vonalak 100 mikrométer hosszúak voltak, és a jó eredmények aránya a szilíciumlapka különböző részein eltért.

Nem mindenkit győztek meg. Egy elemző, aki lithos_graphein néven ír az X-en, két rövidzárlatnak és egy szakadásnak tűnő pontra hívta fel a figyelmet az imec által közölt mikroszkópos képen. Egy másik megfigyelő szerint a vonalvégek 5-7 nanométerrel rövidebbek a tervezettnél. Ezek egyetlen kép értelmezései, az elektromos eredményeket nem cáfolják.

## Mikor lehet belőle termék

Ez kutatás, terméket senki sem jelentett be. Nem világos, hogy az eljárás eléri-e a tömeggyártáshoz szükséges kihozatalt. Egy működő tesztszerkezet messze van egy több milliárd tranzisztoros processzortól, ahol minden rétegnek sikerülnie kell.

A tervezőprogramoknak is alkalmazkodniuk kell. Az eszközök és a szabályok évek óta az egyenes vonalakra épülnek, az íves formák ellenőrzése pedig több számítást igényel. A mostani eredmény annyit üzen a chipgyártóknak, hogy ekkora méretben egy lépésben is készíthető íves vezeték.

## Mit jelent ez neked

A 2027-ben kapható telefonokon és laptopokon ez nem változtat. A 2-3 százalékos javulás kevésnek hangzik, de egy új chipgeneráció sok ilyen lépésből áll össze. Együtt döntik el, milyen gyors egy készülék, és meddig bírja az akkumulátora.

Forrás: [imec](https://www.imec-int.com/en/press/samsung-imec-and-asml-demonstrate-high-na-euv-single-patterning-curvilinear-metal-layouts), [Tom's Hardware](https://www.tomshardware.com/tech-industry/semiconductors/high-na-euv-unlocks-curved-chip-interconnects-that-improve-chip-frequencies-early-imec-design-study-demonstrates-2-5-percent-frequency-gain-on-1nm-class-process)
