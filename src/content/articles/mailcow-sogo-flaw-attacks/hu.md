---
title: "SOGo-hibán át támadják a mailcow levelezőszervereket, a 2026-12b javítja"
description: "A webmail hibájával jelszó nélkül a szerver összes postafiókjához hozzá lehet férni. A javítás csak a december 28-án kiadott mailcow 2026-12b-ben van benne."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Vékony laptop Linux Mint asztallal"
coverCredit: "Fotó: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-hírek, security, email]
date: 2026-12-30 07:13
image: /articles/mailcow-sogo-flaw-attacks/share-hu.jpg
---

Támadásokra figyelmeztetnek a mailcow fejlesztői. A mailcow ingyenes csomag, amellyel saját levelezőszervert üzemeltethetsz, a támadók pedig a benne lévő SOGo webmail- és naptárszolgáltatást célozzák. A javított mailcow 2026-12b 2026. december 28-án jelent meg. A hibával egy támadó jelszó nélkül a szerver összes postafiókjához hozzáférhet.

A SOGo alapból be van kapcsolva a mailcow-ban, ezért a figyelmeztetés szinte mindenkinek szól, aki használja és még nem frissített.

## Mit tesz lehetővé a hiba

Egy kívülálló fájlokat olvashat a SOGo konténerében, vagyis a rendszer azon elkülönített részében, ahol a webmail fut. Ezek között van a leveleket tároló Dovecot program belső mesterjelszava is. Akinél ez megvan, a szerver bármelyik felhasználójaként beléphet.

A hibának még nincs CVE-azonosítója. A mailcow nem közölte, milyenek voltak a jelentett támadások, hány szervert értek, és elolvastak-e leveleket. Olyan listát sem adott, amely alapján a naplókban nyomokat lehetne keresni.

A hibát és az átmeneti védelmi szabályokat egy TeamAggroDEV nevet használó kutató küldte be.

## A verziószám nem segít

A sebezhető és a javított csomagban is a SOGo 5.12.14 van, ezért a SOGo verziójából nem derül ki semmi. A különbség a konténerképekben látszik:

- sogo-mailcow: az 5.12.14-1 sebezhető, az 5.12.14-2 javított
- dovecot-mailcow: a 2.3.21.1-7 az új, a 2.3.21.1-6 a régi

A december 16-i 2026-12 és a december 17-i 2026-12a kiadásban nincs benne a javítás. A figyelmeztetés a régebbi telepítésekre is vonatkozik.

## Hogyan javítsd

- Futtasd a `./update.sh` parancsot a `mailcow-dockerized` mappában, így megkapod a 2026-12b-t.
- Ha kézzel állítottad be a `DOVECOT_MASTER_PASS` értékét a `mailcow.conf` fájlban, frissítés után cseréld le, és érvényesítsd a `docker compose up -d` paranccsal. Ha sosem állítottad be, ezzel nincs dolgod, mert a mailcow a Dovecot minden újraindításakor új belső jelszót készít.
- Ha most nem tudsz frissíteni, kapcsold ki a SOGo-t a `mailcow.conf` fájlban a `SKIP_SOGO=y` sorral, majd futtasd a `docker compose up -d` parancsot. Amíg vissza nem kapcsolod, nem megy a webmail, sem a naptár, a névjegyek és az ActiveSync szinkronizálása. A projekt három nginx-szabályt is kínál másik átmeneti megoldásként.

A frissítés után a belső jelszót csak magáról a szerverről és a SOGo konténeréből fogadja el a rendszer, így egy tolvaj kevesebbre menne vele.

## A mailcow-n kívüli SOGo-hoz nincs hivatalos javítás

A The Hacker News felhívja a figyelmet arra, hogy a SOPE javításai december 9. óta nyilvánosak a GitHubon. A SOPE az a keretrendszer, amelyre a SOGo épül. Ez 19 nappal korábban volt, mint ahogy a javítás bekerült a mailcow-ba. A SOGo-t karbantartó Alinto még nem adott ki ezekkel új verziót. A legfrissebb kiadása a november 24-i 5.12.14, így aki mailcow nélkül futtat SOGo-t, annak nincs mit telepítenie.

## Mit jelent ez a vállalkozásodnak

A postafiók a legtöbb más fiókod kulcsa, mert oda érkeznek a jelszó-visszaállító linkek. Ha a céged vagy az informatikusod mailcow-t üzemeltet, kérdezd meg még ma, melyik kiadás fut. Az egyetlen jó válasz a 2026-12b vagy újabb.

Ha a szerver a frissítés előtt elérhető volt az internetről, cseréld le a legfontosabb postafiókok jelszavát, és nézd át a továbbítási szabályokat. Ellenőrizd a banki, a domainregisztrációs és a közösségi fiókok legutóbbi belépéseit is. Ha máshol használsz SOGo-t, fontold meg, hogy a javított kiadásig csak VPN-en át legyen elérhető.

Forrás: [The Hacker News](https://thehackernews.com/2026/12/mailcow-warns-of-attacks-targeting-sogo.html)
