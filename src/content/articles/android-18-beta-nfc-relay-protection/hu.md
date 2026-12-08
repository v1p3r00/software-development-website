---
title: "Külön NFC-engedélyekkel véd a fizetési csalások ellen az Android 18 bétája"
description: "Más engedély kell a kártyát olvasó appoknak és a kártyát emuláló szolgáltatásoknak. A grafikai rendszerbe Rust-alapú PNG-kodek került."
cover: "/images/library/lib-security-cctv/cover.webp"
coverAlt: "Térfigyelő kamera egy oszlopon"
coverCredit: "Fotó: Holzklöppel / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Surveillance_camera_in_K%C3%B6nigsdorf.jpg"
tags: [it-hírek, biztonság, mobil]
date: 2026-12-05 22:15
---

A Google kiadta az Android 18 első bétáját, és az egyik fő biztonsági változás az érintéses fizetéssel elkövetett csalások ellen irányul. A fizetőkártyákat NFC-n olvasó alkalmazásoknak és a kártyát emuláló szolgáltatásoknak mostantól külön engedély kell. A Help Net Security munkatársa, Anamarija Pogorelec 2026. december 7-én írt a kiadásról.

## Kettéválasztott NFC-engedélyek

Eddig ugyanaz az NFC-hozzáférés fedte le a kártya olvasását és a kártyának való kiadást. A Google szerint a szétválasztás a relay phishing ellen irányul. Ilyenkor az áldozatot ráveszik, hogy a kártyáját a telefonjához érintse, a kártya adatait pedig élőben továbbítják egy bűnöző eszközére egy fizetési terminálnál vagy NFC-s bankautomatánál, ami csalárd tranzakciókhoz vezet. Külön engedélyekkel egy csak olvasásra szoruló alkalmazás nem tud kártyaként viselkedni, és fordítva.

## Rustban írt PNG-dekóder

Az első béta egy Rustban írt PNG-kodeket is hoz az Android grafikai rendszerébe. Matthew McCullough, az Android fejlesztői termékmenedzsmentért felelős alelnöke szerint ez megerősíti az alkalmazásokat a memóriasérüléses sebezhetőségekkel szemben, amikor nem megbízható képadatot jelenítenek meg. A képdekóderek gyakori célpontok, mert külső forrásból származó fájlokat dolgoznak fel.

## További adatvédelmi változások

A kiadás több más területen is szigorít. A Photo Picker helymegosztási kapcsolója most a fényképek egy másik lekérési módjára is vonatkozik, így a felhasználó eldöntheti, megosztja-e a helyadatot. Az Android 18-at célzó alkalmazásoknak egyes megosztási és kamerás folyamatokban kifejezetten engedélyezniük kell a fájlhozzáférést. A WebView-ban alapból ki van kapcsolva az Android tartalom-URI-k elérése, így egy rosszindulatú weboldal nem használhatja a gazdaalkalmazás jogait adatok olvasására. A beépített intelligens szolgáltatások szigorúbb homokozóban futnak, és korlátozott, mennyire rejthetik el a mikrofon és a kamera jelzőit.

## Fejlesztőknek

További változás a háttérszolgáltatások puha memóriakorlátja, az alapértelmezetten időalapú szemétgyűjtés, a HEIF-fotók eszközön történő JPEG-átalakítása a Photo Pickerben, és egy eszközön futó webalkalmazás-telepítő, amellyel a böngészők telepíthetik a támogatott webalkalmazásokat. Az asztali ablakok a kijelző elforgatásakor is megtartják a helyüket.

A béta a támogatott Pixel telefonokon és az Android Emulatorban fut. A Google nagyjából kéthetente ad ki frissítést, a platformstabilitást 2027 februárjára tervezi. A részletek a Google [fejlesztői blogbejegyzésében](https://developer.android.com/blog/posts/the-first-beta-of-android-18) olvashatók.

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/12/07/google-android-18-beta-1-released/), 2026. december 7.
