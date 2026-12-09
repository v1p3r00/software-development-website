---
title: "A Google AI Studio már teljes értékű Android-appokat épít Firebase-bejelentkezéssel és tárolással"
description: "Az AI Studio ágense Kotlin nyelvű Android-appokat ír Firestore-tárolással, Google-bejelentkezéssel és szerveroldali Gemini-kulcsokkal, és a Google Playre is feltölti őket."
cover: "/images/library/lib-code-screen/cover.webp"
coverAlt: "Programkód egy számítógép-monitoron"
coverCredit: "Fotó: Markus Spiske markusspiske / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg"
tags: [it-hírek, szoftver, ai, mobil]
date: 2026-12-09 07:22
---

A Google kibővítette a Google AI Studiót, böngészőben futó fejlesztői környezetét: mostantól Kotlin nyelvű, teljes értékű (full-stack) Android-alkalmazásokat is képes létrehozni. Az InfoQ december 8-i beszámolója és a Google Developers Blog szerint az AI Studio építőágense egy hétköznapi nyelven megírt kérés alapján adattárolást, felhasználói bejelentkezést és AI-funkciókat ad az alkalmazáshoz, és be is állítja az ehhez szükséges Google-szolgáltatásokat.

Eddig a generált appoknak egyértelmű korlátja volt. A Google megfogalmazásában korábban az AI Studióban készült Android-appok csak helyi, munkamenet-szintű tárolást használhattak. Az ágens most felismeri, ha a kérés tartós tárolást, bejelentkezést vagy generatív AI-t igényel, és bekapcsolja a megfelelő Firebase-szolgáltatásokat.

## Mit állít be az ágens

Három Firebase-szolgáltatás áll a frissítés középpontjában. A Cloud Firestore eszközök közötti tárolást ad, offline gyorsítótárral és automatikus szinkronizálással, amikor visszatér a kapcsolat. A Google példája szerint a felhasználó elkezdhet valamit egy Android-táblagépen, és pontosan ott folytathatja a telefonján, ahol abbahagyta. Az ágens az alkalmazás adatmodelljéhez illő Firebase biztonsági szabályokat is megírja.

A Firebase Authentication Google-bejelentkezést ad, felhasználónkénti jogosultsági szabályokkal és hozzáférési korlátokkal. A Firebase AI Logic a Gemini API-kulcsokat a szerveren tartja az APK helyett, a Firebase App Check pedig ellenőrzi, hogy a kérések valóban az eredeti alkalmazásból érkeznek. Az API-kulcsok mobilappba építése gyakori biztonsági hiba, így az alapértelmezett szerveroldali tárolás egy nyilvánvaló rést zár be az AI által generált kódban.

## Emulátor és közzététel

A beépített Android-emulátor gyorsabban indul, 1200p felbontású HD-videót streamel, és valós idejű hangot is lejátszik, így hangvezérelt appokat is lehet építeni és tesztelni a böngészős fejlesztői környezetben. A fejlesztők egy kattintással küldhetnek képernyőképet az ágensnek, használhatnak egyedi betűtípusokat és az Android CLI-t. A közzétételi panelen Google Play fejlesztői fiókot hozhatnak létre, és saját Google Play-könyvtárukba tölthetik fel az appot.

A bejelentések nem részletezik, mely Gemini-modellek működtetik az ágenst, és az árakról vagy a használati korlátokról sem szólnak.

## Reakciók

Rosário Pereira Fernandes Android-fejlesztő a LinkedInen azt írta, még mindig lenyűgözi, hogy percek alatt működő alkalmazás készülhet. Mások visszafogottabbak voltak. Egy felhasználó az X-en azt kérdezte, próbált-e már valaki az egyszerű létrehozó, olvasó, módosító és törlő (CRUD) appoknál bonyolultabbat. Egy másik arra emlékeztetett, hogy az új személyes Google Play fejlesztői fiókoknak továbbra is 14 napos zárt tesztet kell futtatniuk 12 tesztelővel, mielőtt éles hozzáférést kérhetnek, és ezt az AI nem gyorsítja fel.

## Mit jelent ez a vállalkozásodnak

A kisvállalkozások és termékcsapatok számára az AI Studio most lefedi egy egyszerű Android-app azon részeit, amelyekhez korábban backend-fejlesztő kellett: a fiókokat, a szinkronizált adatokat és a biztonságos AI-hívásokat. Gyors út prototípusokhoz és belső eszközökhöz. A nyilvános kiadásra szánt appoknál viszont továbbra is emberi ellenőrzés kell a generált kódhoz és a biztonsági szabályokhoz, az indulás ütemét pedig a Google Play tesztelési követelményei határozzák meg.

Forrás: [InfoQ](https://www.infoq.com/news/2026/12/google-ai-studio-full-stack-apps/), [Google Developers Blog](https://developers.googleblog.com/build-full-stack-android-apps-with-gemini-in-google-ai-studio/)
