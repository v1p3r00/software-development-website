---
title: "Vegas Pro 2027.0.2: gyorsabb GPU-s export, javított MP4-fájlok"
description: "A Boris FX második karbantartó frissítése H.264- és AV1-hibákat, valamint összeomlásokat javít. A korábbi verziókkal készült videóidat érdemes átnézned."
cover: "/images/library/lib-creative-video-edit-2/cover.webp"
coverAlt: "Filmes hallgatók vágnak a munkaállomásaikon"
coverCredit: "Fotó: Faculty of Dramatic Arts in Belgrade / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Editing_Department_of_Faculty_of_Dramatic_Arts_in_Belgrade,_students_work_(1).jpg"
tags: [it-hírek, video-production, videóvágás, szoftverfrissítés]
date: 2026-12-29 07:01
image: /articles/vegas-pro-2027-0-2/share-hu.jpg
---

A Boris FX kiadta a Vegas Pro 2027.0.2-t Windowsra. Ez a videóvágó 2027-es változatának második karbantartó frissítése, amelyről a CineD 2026. december 27-én számolt be. Gyorsabb lett a videokártyával végzett export, és megszűnt egy hiba, amely miatt egyes kész MP4-videók akadoztak.

## Nézd át a korábbi MP4-fájljaidat

A legfontosabb javítás a kész fájlokat érinti. Egyes H.264-es MP4-exportokban rossz sorrendbe kerültek a képkockák, és ez bizonyos lejátszókban akadozásként jelent meg. Ugyanaz a videó az egyik programban hibátlannak tűnhetett, a másikban ugrált.

A CineD azt tanácsolja, hogy a 2027.0.0-s és a 2027.0.1-es verzióval exportált fájlokat több lejátszóban is ellenőrizd. Ha az ügyfeled már megkapott egy ilyen videót, nyisd meg újra, és szükség esetén exportáld az új verzióval.

## Gyorsabb export, hivatalos szám nélkül

A Boris FX szerint kevesebb a fölösleges adatmozgatás, amikor a videokártya végzi az exportot. Azt nem közölték, hogy ez mennyi időt takarít meg.

Egy felhasználó arról számolt be, hogy nem egészen 11 perces projektje 16 perc 17 másodperc helyett 10 perc 47 másodperc alatt készült el. A gépében Nvidia RTX 5090 dolgozott, az exportbeállításokról nincs adat. A CineD hangsúlyozza, hogy ez egyetlen, nem ellenőrzött eredmény, nálad egészen más számok is kijöhetnek.

## További javítások

- **AV1:** lejátszhatók a korábban hibás 10 és 12 bites 4K-fájlok, és nem hiányoznak vagy feketednek el képkockák a nagy felbontású videókban. Az AMD-s kódolás sem okoz téves méret- és képarányadatot.
- **Előnézet:** Nvidia hardveres dekódolásnál egyes H.264- és HEVC-felvételek fekete kockát mutattak, amikor az idővonalon ugrottál. Ez megszűnt.
- **Hang:** gyorsabb a VST3-bővítmények keresése, és nem fagy meg rövid időre a program, amikor VST-effektes hangot szerkesztesz.
- **Effektek:** javult a képstabilizálás, a beágyazott 32 bites projektek színeltolódása, és az a hiba is, amely miatt a Neat Video csak az első képkockát dolgozta fel.
- **Kötegelt munka:** újra működik a Batch Render szkript.

Több összeomlást és idővonalhibát is kijavítottak.

## Neat Video mellett légy óvatos

A Neat Video zajszűrő bővítménynek külön gondja volt a 2027-es kiadással. A Digital Production december 17-én azt írta, hogy a páros összeomolhat, vagy észrevétlenül hibás videót készíthet. A bővítmény fejlesztője a 6.1.6-os verziót ideiglenes megoldásnak szánta, és a Vegas Pro 2027 használóinak ajánlotta.

Ha mindkettőt használod, mindkettőt frissítsd, majd hasonlíts össze egy rövid új exportot az eredeti felvétellel. A cikkekből nem derül ki, hogy a 2027.0.2 után szükség van-e még a kerülőmegoldásra.

## Ár és elérhetőség

A frissítés a Boris FX Hubon keresztül tölthető le, élő előfizetéssel vagy frissítési és támogatási csomaggal jár. A 2026. októberi megjelenéskor a Vegas Pro havi 17,95, évi 99,95 vagy egyszeri 219,95 dollárba került. A Plus és az Ultimate drágább. A próbaidő 15 nap.

## Mit jelent ez a vállalkozásodnak

Egy hibás export észrevétlenül is eljuthat az ügyfélhez, mert a vágó gépén talán jól játszódik le. Legyen szabály, hogy minden végleges videót két különböző lejátszóban és telefonon is megnézel, mielőtt elküldöd.

Sürgős munka közepén ne frissíts. Fejezd be, mentsd el a projekt másolatát, telepítsd az új verziót, és készíts egy próbaexportot. Írd fel azt is, melyik fájl melyik programverzióval készült, így egy újabb hibánál gyorsan megtalálod az érintetteket.

Források: [CineD](https://www.cined.com/vegas-pro-2027-0-2-released-faster-gpu-exports-smoother-mp4-playback/), [Digital Production](https://digitalproduction.com/2026/12/17/neat-video-6-1-6-works-around-a-vegas-pro-2027-issue/)
