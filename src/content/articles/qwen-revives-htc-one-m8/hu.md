---
title: "Helyben futó Qwen4 MI-ügynök élesztett újra egy évek óta újrainduló HTC One M8-at egy Reddit-felhasználó szerint"
description: "Egy Reddit-felhasználó szerint a saját gépén futó Qwen4-35B-A3B modell ügynökként javította meg szoftveresen tönkrement HTC One M8-ját, és a wifi is újra működik."
cover: "/images/library/lib-mobile-smartphones/cover.webp"
coverAlt: "Öt okostelefon egymás mellett"
coverCredit: "Fotó: Kskhh / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:5_different_Smartphones.jpg"
tags: [it-hírek, mesterséges intelligencia, android, helyi llm]
date: 2026-12-13 07:15
image: /articles/qwen-revives-htc-one-m8/share-hu.jpg
---

Egy Reddit-felhasználó szerint egy helyben futtatott MI-modell keltette életre 12 éves HTC One M8 okostelefonját, amely évek óta újraindulási hurokban ragadt. Az r/LocalLLM közösségben közzétett bejegyzésről a Wccftech szombaton számolt be. Eszerint a Qwen4-35B-A3B modell cenzúrázatlan változata ügynökként végezte a munka nagy részét, a tulajdonos főként gombkombinációkat nyomott.

A történet egyetlen felhasználó beszámolója a Redditen, független forrás nem erősítette meg, és a cikk nem sorolja fel a pontos parancsokat vagy a használt flashelő eszközöket.

## 2015 óta használhatatlan

A Wccftech szerint a HTC One M8 2015 óta Android 5-ös újraindulási hurokban ragadt. A u/motsanity néven ismert felhasználó elmondta, hogy egy újabb ROM-ot telepített egy elavult firmware-re. Az eredmény egy szoftveresen tönkrement telefon lett, amely folyamatosan újraindult, és a wifi sem működött rajta.

Egy ilyen készülék megmentéséhez általában régi flashelő programokat, hozzájuk illő firmware-fájlokat és olyan fórumos útmutatókat kell felkutatni, amelyek talán már nem is érhetők el. A felhasználó ezt nem kézzel csinálta végig, hanem az egész problémát egy MI-ügynökre bízta.

## Milyen modell és hardver dolgozott

Az első próbálkozás a DeepSeek Flash modellel történt. A bejegyzés szerint ez nem volt hajlandó külső segédprogramokat vagy fizetős szoftvereszközöket letölteni.

A felhasználó ezután a Qwen4-35B-A3B cenzúrázatlan, Mixture-of-Experts felépítésű, Q4-re kvantált változatára váltott, amely a Polystratán futott a Hermes Agent ügynökkörnyezettel együtt. A gépben két RTX 5060 videokártya és 64 GB rendszermemória volt. A Wccftech szerint a modell 500 ezres kontextusablak mellett másodpercenként 75-105 tokent állított elő, nagyjából 45 GB memóriát használva.

A felhasználó a hardverprobléma teljes hátterét átadta a modellnek, és utasította, hogy ha nincs megfelelő eszköz, írjon sajátot. A rendszerpromptba azt a szabályt is beírta, hogy a modell az ismeretlen tényeket az interneten ellenőrizze, és ne találjon ki lépéseket.

## Az eredmény

A telefon firmware-e az Android 4.4.4-es változatról a HTC One M8 által támogatott legmagasabb kiadásra frissült, és a wifi is újra működik. A tulajdonos szerepe főként annyi volt, hogy a megfelelő pillanatban helyreállítási módba léptesse a telefont. „Az idő 95 százalékában ő dolgozik, én néha helyreállítási módba lépek, néha ezt is a qwen4 csinálja”, írta a felhasználó az MI-ügynökről.

A Wccftech hozzáteszi, hogy hasonló helyi modellek régebbi kártyákon is futtathatók: egy RTX 3060 némi hangolással nagyjából 77 tokent ér el másodpercenként. A lap szerint a helyi nyelvi modellek segíthetnek abban, hogy évtizedes eszközök tartalékként használhatók maradjanak.

## Mit jelent ez a vállalkozásodnak

Az eset egyedi beszámoló, de megmutatja, hová jutottak a fogyasztói videokártyán futó helyi modellek. Már képesek eszközök segítségével többlépéses technikai feladatokat megtervezni és végrehajtani úgy, hogy az adatok nem kerülnek felhőszolgáltatáshoz.

- A helyi modellek hasznosak lehetnek javításnál, diagnosztikánál és régi rendszerek kezelésénél, ahol az adatoknak házon belül kell maradniuk. Előbb nem kritikus feladatokon próbáld ki őket.
- Egy ügynök, amely eszközöket tölthet le és parancsokat futtathat egy csatlakoztatott készüléken, valódi hatalommal bír. Futtasd elkülönített környezetben, éles rendszerekhez és érzékeny hozzáférési adatokhoz való hozzáférés nélkül.
- Érdemes átvenni a felhasználó szabályát. Ha a modellt arra utasítod, hogy találgatás helyett ellenőrizze a tényeket, olcsón csökkentheted a kitalált lépések számát, de az eszközre író parancsokat akkor is nézze át ember.
- A modell védőkorlátainak eltávolítása, ahogy a cenzúrázatlan változatnál, a káros műveletek elleni védelmet is megszünteti. Ezt mérlegeld, mielőtt ilyen modellt munkára használsz.

Forrás: [Wccftech](https://wccftech.com/htc-one-m8-android-5-bootloop-revived-qwen4-35b-a3b/)
