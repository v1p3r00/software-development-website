---
title: "Több mint 21 ezer hibát javítottak ki az Anthropic AI-szkennerének jelzései nyomán"
description: "Október óta a nagyjából 85 ezer bejelentés negyedét intézték el, a javítás medián ideje 6,6 nap. A curl alkotója szerint a találatok többsége nem biztonsági hiba."
cover: "/images/library/lib-reverse-engineering/cover.webp"
coverAlt: "Elektronikus áramköri lap közelről"
coverCredit: "Fotó: Martin Brown / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:A2_MODULE_CIRCUIT_BOARD_-_NARA_-_17426419.jpg"
tags: [it-hírek, security, open-source]
date: 2026-12-26 07:39
image: /articles/anthropic-oss-scanner-21000-fixes/share-hu.jpg
---

A nyílt forráskódú szoftverek karbantartói 21 337 olyan hibát javítottak ki, amelyet az Anthropic OSS Scanner nevű eszköze jelzett az októberi indulás óta. Az AI-cég a héten tette közzé az adatokat. December 15-ig 85 077 bejelentést küldtek ki, vagyis körülbelül a negyedüket intézték el.

## Hogyan működik a szkenner

Az OSS Scanner ingyenes, de a projekteknek maguknak kell jelentkezniük. Egy AI-modell rendszeresen átnézi a résztvevők kódját, majd jelentést küld a karbantartóknak, gyakran javítási javaslattal együtt. A SecurityWeek szerint ezeket a találatokat kiküldés előtt senki nem ellenőrzi kézzel.

A SecurityWeek azt írja, hogy december közepéig közel 600 projekt csatlakozott. A The Hacker News több mint 1800 olyan projektről ír, amely már csatlakozott vagy jelezte, hogy szeretne.

Nem minden bejelentés szól sérülékenységről. A számban hétköznapi programhibák és a kód megerősítésére tett javaslatok is benne vannak.

## A számok

- **Kritikus vagy magas súlyosság:** 12 253 bejelentés, ebből 4378 kijavítva, azaz 36 százalék
- **A javítás medián ideje:** összesen 6,6 nap, a legsúlyosabb találatoknál 4,7 nap
- **Teszt ugyanazon a kódon:** a decemberi változat 734 sérülékenységet talált, az eredeti 369-et
- **Külső ellenőrzés:** 100 friss, súlyos találatból 99-et tartottak a szakértők alkalmasnak a koordinált közzétételre, a maradék egy is valódi, de már nyilvános hiba volt

Az Anthropic a javítások minőségét is összevetette. Azt állítja, hogy a Claude modell által írt és elfogadott javítások 85 százaléka úgy oldotta meg a gondot, hogy nem okozott újat. A karbantartók saját javításainál ez az arány 62 százalék. Ez a cég saját elemzése a saját termékéről, és az Anthropic is elismeri, hogy a nehéz hibákat a fejlesztők inkább maguk javítanák.

Az eredmény nem ismételhető meg pontosan. Az Anthropic szerint ugyanaz a változat ugyanazon a kódon két futás között nagyjából 11 százalékos eltérést mutathat.

## Bírálat a curl alkotójától

Daniel Stenberg, a széles körben használt curl adatátviteli eszköz alkotója novemberben kedvezőtlenebb tapasztalatokról írt. A curl karbantartói 45 jelzett lehetséges sérülékenységből csak 5-öt ismertek el biztonsági hibának. A találatok többsége hétköznapi programhiba volt, és szinte mindet maga az Anthropic is alacsony súlyosságúnak minősítette.

Stenberg azt is megírta, hogy az AI egyik javaslata éppen azt a sérülékenységet hozta volna létre, amelyet meg kellett volna előznie.

## Néhány hibát már támadnak

A szkenner a Drupal tartalomkezelőben is talált két sérülékenységet, ezek a CVE-2026-132165 és a CVE-2026-154269. A SecurityWeek szerint azóta mindkettőt támadták. A hiba megtalálása tehát csak a munka fele. A javításnak el is kell jutnia azokhoz a weboldalakhoz, amelyek a szoftvert használják.

Az Anthropic tervei szerint a projektek kiszűrhetik majd a kevésbé súlyos találatokat, és szüneteltethetik a vizsgálatot, amíg ledolgozzák a hátralékot. A jelentések a GitHub privát biztonsági értesítésein keresztül is megérkezhetnek, és a karbantartók figyelmeztetést kérhetnek a felhasznált összetevők hibáiról.

## Mit jelent ez a vállalkozásodnak

A weboldaladban vagy az alkalmazásodban szinte biztosan van nyílt forráskódú összetevő. Ha gyorsabban kerülnek elő a hibák, a frissítések is sűrűbben jönnek, a nyilvános javítások pedig a támadóknak is megmutatják, hol érdemes keresni.

Írd össze, milyen összetevőket használsz, és jelöld ki, ki felel a frissítésükért. A kritikus frissítések kerüljenek fel néhány napon belül, gyors teszt és mentés után. Ha Drupalon fut az oldalad, most nézd meg, hogy a fenti két sérülékenység javítva van-e nálad. Ha a saját kódodon használsz AI-szkennert, minden javaslatot nézzen át egy fejlesztő, mielőtt élesbe kerül.

Források: [SecurityWeek](https://www.securityweek.com/open-source-projects-fix-21000-issues-reported-by-anthropics-ai-scanner/), [The Hacker News](https://thehackernews.com/2026/12/anthropic-says-open-source-maintainers.html)
