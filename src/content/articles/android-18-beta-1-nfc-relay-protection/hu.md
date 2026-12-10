---
title: "Az Android 18 első bétája engedélyekkel védekezik az NFC-s továbbításos csalások ellen, és Rust nyelvű PNG-dekódert kap"
description: "A Google első Android 18 bétája új engedélyekhez köti a fizetési NFC-hozzáférést, Rustra cseréli a libpng-t a Skiában, és szigorítja a WebView alapbeállítását."
cover: "/images/library/lib-mobile-android/cover.webp"
coverAlt: "Három androidos okostelefon"
coverCredit: "Fotó: Samsung Galaxy Note 10 & Google / Wikimedia Commons, CC BY 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Android_phones.jpg"
tags: [it-hírek, android, biztonság]
date: 2026-12-10 07:34
---

A Google kiadta az Android 18 első bétáját, és több változtatása is olyan biztonsági problémákra reagál, amelyek az elmúlt években sok kárt okoztak az androidos felhasználóknak. A 2026. december 4-én megjelent frissítést Matthew McCullough, az Android Developer termékmenedzsmentért felelős alelnöke jelentette be. Új védelmet hoz az érintéses fizetések elleni NFC-s továbbításos (relay) támadásokkal szemben, a Skia grafikus motorban Rust nyelvű megvalósításra cseréli a C++-ban írt libpng könyvtárat, és megváltoztat egy olyan WebView-alapbeállítást, amely az alkalmazások adatait veszélyeztethette.

"Ma kiadjuk az Android 18 első bétáját, folytatva a munkát egy olyan platformon, amely az adatvédelmet, a biztonságot és a kifinomult teljesítményt helyezi előtérbe" (Today we're releasing the first Beta of Android 18, continuing our work to build a platform that prioritizes privacy, security, and refined performance), írta McCullough az Android Developers blogon. A Beta 1 a 38-as API-szintet jelenti, és az Android Beta programon keresztül a jogosult Pixel telefonokra, illetve az Android Studio emulátorképein keresztül érhető el.

## Lezárt fizetési NFC

Az NFC-s továbbításos csalás az érintéses kártyákról való lopás gyakori módszerévé vált. Az áldozat telefonján futó kártékony alkalmazás valós időben rögzíti a kártya adatait, és továbbítja a bűnözőknek, akik egy fizetési terminálon vagy NFC-képes ATM-nél játsszák vissza. A The Hacker News szerint az olyan androidos kártevőcsaládok, mint a WindRelay, erre a technikára épülnek.

Az Android 18 bevezeti azt, amit a Google "a pénzügyi alkalmazásazonosítók (AID-ek) részletes engedélyhez kötésének" (granular permission gating for financial Application Identifiers) nevez. A fizetéshez kapcsolódó NFC-funkciók két új, normál szintű engedély mögé kerülnek:

- `android.permission.NFC_PAYMENT_AID_CE` a Host Card Emulation szolgáltatásokhoz, amelyekkel a telefon fizetőkártyaként működhet.
- `android.permission.NFC_PAYMENT_AID_READER` az olvasó módú alkalmazásokhoz, amelyek külső fizetőkártyákkal kommunikálnak.

Egy új metódus, a `NfcAdapter.getAidsForPaymentPermission()` lekérdezhetővé teszi, mely védett fizetési AID-előtagokat kényszerít ki a platform. A cél az, hogy egy valódi fizetési szerep nélküli alkalmazás ne tudjon észrevétlenül kártyát olvasni vagy emulálni.

## Rust váltja a libpng-t a Skiában

A képfeldolgozás a memóriasérüléses hibák klasszikus forrása, mert az alkalmazások gyakran nem megbízható helyről származó képeket jelenítenek meg. Az Android 18-ban a Skia, vagyis az Android megjelenítésének nagy részét adó 2D grafikus könyvtár a libpng helyett Rust nyelvű PNG-megvalósítással dekódolja és kódolja a PNG fájlokat és az ICO fájlokba ágyazott PNG képeket.

A Google szerint a csere közvetlenül behelyettesíthető, és pixelre, illetve funkciókra is megegyezik az eredetivel, beleértve a NinePatch elemeket, a gainmapeket és a HDR-metaadatokat. McCullough szerint célja, hogy segítsen "megerősíteni az alkalmazásokat a memóriasérüléses sebezhetőségekkel szemben nem megbízható képadatok megjelenítésekor" (harden apps against memory-corruption vulnerabilities when rendering untrusted image data).

## WebView és más változások

Az Android 18-at célzó alkalmazásoknál a `WebSettings.getAllowContentAccess()` alapértéke igazról hamisra változik. "Ha az allowContentAccess ki van kapcsolva, a WebView minden content:// URI-hozzáférési kísérletet blokkol" (When allowContentAccess is disabled, WebView blocks all attempts to access content:// URIs), közölte a Google. Ez a `loadUrl()` hívásra, az iframe-ekre, a képekre, a `fetch()` függvényre és más webes API-kra is vonatkozik, így egy rosszindulatú weboldal nem használhatja ki az alkalmazás jogosultságait a helyi adatok elérésére. A 38-as API-szintet célzó alkalmazásoknál az implicit URI-engedélyek is korlátozva lesznek, ezt azonban a Beta 1 még nem kényszeríti ki.

A béta emellett folyamatonkénti puha memóriakorlátot hoz a háttérszolgáltatásoknak, alapértelmezetten bekapcsolja az időalapú szemétgyűjtést az ART futtatókörnyezetben, beépített kameracsempét ad a Photo Pickerhez, és finomítja az asztali ablakkezelést.

A Google kéthetente tervez béta frissítéseket, és 2027 februárjára célozza a platformstabilitást, amikor az API-k és az alkalmazásokat érintő viselkedés véglegessé válik. A blogbejegyzés szerint a végleges kiadás ezután "néhány hónappal" érkezik.

## Mit jelent ez a vállalkozásodnak

Ha bankként, fizetési szolgáltatóként vagy fintech alkalmazás fejlesztőjeként NFC-t használsz, érdemes már most tesztelned a folyamataidat a Beta 1-en. Ha az alkalmazásod Host Card Emulationt használ vagy fizetőkártyát olvas, deklarálnia kell az új engedélyeket, különben az új API-szintre váltás után a fizetési funkciók valószínűleg nem fognak működni.

Ha az alkalmazásod WebView-ban jelenít meg helyi fájlokat, ellenőrizd, hogy támaszkodik-e a content URI-hozzáférésre, és ha szükséged van rá, állítsd be kifejezetten. A Rust alapú PNG-dekóder minden más alkalmazásnál kódmódosítás nélkül ad védelmet. Ha androidos eszközparkot kezelsz, a fizetési védelem az Android 18 megjelenése után csökkentheti a kártyacsalások egyik útvonalát, a frissítést soha meg nem kapó régebbi telefonok azonban védtelenek maradnak.

Forrás: [Android Developers Blog](https://developer.android.com/about/versions/18/blog-beta1), [The Hacker News](https://thehackernews.com/2026/12/google-releases-android-18-beta-1-with.html)
