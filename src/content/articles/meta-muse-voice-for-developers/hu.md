---
title: "A Meta megnyitja a fejlesztők előtt a Muse asszisztens hangmodelljét"
description: "A Muse Realtime Voice a Meta API-n, a LiveKiten és a Pipecaten érhető el, több mint 200 hanggal, percenként 2 centes áron."
cover: "/images/library/lib-ai-gpu/cover.webp"
coverAlt: "Grafikus processzor egy videokártyán"
coverCredit: "Fotó: Marco123456789~enwiki / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_G94_GPU_9600_GT.jpg"
tags: [it-hírek, mesterséges-intelligencia, hangalapú-asszisztensek]
date: 2026-12-18 07:29
image: /articles/meta-muse-voice-for-developers/share-hu.jpg
---

A Meta külső fejlesztők számára is elérhetővé tette a Muse Realtime Voice modellt, azt a beszédből beszédet készítő rendszert, amely a Muse asszisztens hangalapú beszélgetéseit működteti. A cég 2026. december 17-én jelentette be a lépést. A modell a Meta Model API-n, valamint két ismert hangügynök-keretrendszeren, a LiveKiten és a Pipecaten keresztül érhető el. A hangért percenként 2 centet kér a Meta, az érvelési részt külön számlázza.

## Nem új modell

A TechCrunch szerint a Muse Realtime Voice az indulás óta működteti a Muse asszisztenst, különböző eszközök segítségével. A felhasználók a 9to5Mac szerint már most is ezzel beszélnek, amikor az Apple CarPlay "Call Muse" funkcióját vagy az Apple Watch-on futó Meta AI asszisztenst használják. Az újdonság az, hogy mostantól más cégek is beépíthetik ugyanezt a hangréteget a saját alkalmazásaikba.

A TechCrunch úgy írja le a modellt, hogy gyors válaszokra és alacsony szintű érvelésre készült. Ez magyarázza a kettéosztott árazást is: a hangmodell viszi a beszélgetést, a nehezebb gondolkodást pedig más rendszerek végzik. A Meta részéről Alexandr Wang az X-en bejelentette, hogy a Meta a Muse Realtime Voice-t az API-ba is elhozza. Egy másik mondatában olyan beszélgetős beszédmodellnek nevezte, amely érvelő és ügynöki szöveges háttérrendszereknek adja tovább a feladatokat.

## Hogyan használható

A fő elv a munkamegosztás. A Muse kezeli a hangos beszélgetést, a fejlesztő saját MI-ügynöke pedig a háttérben elvégzi a tényleges munkát. A Meta bemutatójában egy légitársaság asszisztense tovább beszélget a telefonálóval, miközben ellenőrzi a jegyszabályokat és másik járatot keres. Így a hívónak nem kell csendben várnia.

A fejlesztők több mint 200 előre beállított hang közül választhatnak, ezek személyisége és stílusa állítható. Azt is meg lehet adni, mennyi ideig szünetelhet a felhasználó egy mondat közepén, mielőtt az asszisztens megszólal. Ez telefonos ügyfélszolgálatoknál fontos, ahol az emberek gyakran megállnak gondolkodni vagy kikeresni egy ügyfélszámot.

A sajtóanyagokban nem szerepel a támogatott nyelvek listája, és a díjszabási oldalra mutató linken túl a használati korlátokról sincs részlet.

## Verseny

A hangügynökök piaca zsúfolt. A TechCrunch a Google Gemini 4 Live és az OpenAI GPT-Live-1 modelljét nevezi meg közvetlen vetélytársként. A Google azóta már lépett is: ezen a héten a Gemini Live 1 nevű modellre cserélte a Gemini 4 Live-ot. A Meta arra számít, hogy az alacsony ár és az erős benchmarkeredmények esélyt adnak neki, a TechCrunch szerint pedig a Muse alkalmazás népszerűsége is húzhatja a fejlesztői terméket. Konkrét benchmarkszámokat egyik cikk sem közöl.

## Mit jelent ez a vállalkozásodnak

- **Könnyen tervezhető költség.** Percenként 2 centtel egy 5 perces ügyfélszolgálati hívás hangdíja 10 cent, az érvelési költség nélkül. Egy próbaprojekt így egyszerűen beárazható.
- **A saját logika maradhat.** Mivel a Muse a te háttérrendszerednek adja át a munkát, a meglévő ügynökök, CRM-lekérdezések és foglalási rendszerek a helyükön maradhatnak.
- **Kisebb fejlesztési teher.** Aki már LiveKitre vagy Pipecatre épít, a teljes folyamat átírása nélkül kipróbálhatja a modellt.
- **Előbb a részletek.** A nyelvi támogatást, az adatkezelést és a korlátokat érdemes a Meta dokumentációjában ellenőrizni, mielőtt ügyfelek elé kerül a szolgáltatás.

## Mi következik

A Meta technikai blogbejegyzést és díjszabási oldalt is közzétett. A következő fontos jelek a független benchmarkok, a nyelvi támogatás és az lesz, milyen gyorsan veszik fel a nagy hangplatformok a Muse-t a Google és az OpenAI mellé.

Forrás: [TechCrunch](https://techcrunch.com/2026/12/17/metas-muse-wants-to-be-the-voice-of-your-app/), [9to5Mac](https://9to5mac.com/2026/12/17/meta-muse-realtime-voice-developers/)
