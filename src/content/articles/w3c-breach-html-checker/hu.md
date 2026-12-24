---
title: "Feltörték a W3C-t a HTML-ellenőrzőjén keresztül, minden fiók jelszavát visszaállították"
description: "A Nu HTML Checker kritikus hibája jelszóhashekhez, levelekhez és forráskódhoz nyitott utat. Ha te is futtatod az eszközt, telepítsd a 26.12.22-es verziót."
cover: "/images/library/lib-code-screen/cover.webp"
coverAlt: "Programkód egy számítógép-monitoron"
coverCredit: "Fotó: Markus Spiske markusspiske / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg"
tags: [it-hírek, security, web-development]
date: 2026-12-24 07:43
image: /articles/w3c-breach-html-checker/share-hu.jpg
---

Egy támadó december 19-én a nyilvános HTML-ellenőrzőn keresztül betört a webes szabványokat kidolgozó W3C rendszereibe. Körülbelül 32 órán át mozgott a belső szerverek között. A W3C december 21-én hozta nyilvánosságra az esetet, és az összes W3C-fiók jelszavát visszaállította.

## Hogyan zajlott a támadás

A belépési pont a Nu HTML Checker volt, az ellenőrző mögött futó nyílt forráskódú program. A támadó egy hibáját kihasználva parancsokat futtatott a W3C szerverein. Az ott talált SSH-kulcsokkal és jelszavakkal további rendszerekbe is bejutott. Olyan hozzáféréseket is szerzett, amelyekre a konfigurációs és a biztonsági mentési rendszer épül.

December 20-án egy riasztás olyan hozzáférési tokenre figyelmeztetett, amelyet nem a W3C hozott létre. A csapat ezután leállította az érintett szolgáltatásokat, visszavonta az ellopott kulcsokat, és letiltotta a támadó címeit. A W3C szerint budapesti idő szerint december 20-án 17:40 óta nem láttak támadói tevékenységet.

## Mihez fértek hozzá

A W3C mindent kiszivárgottnak tekint, amit a támadó olvashatott. Ide tartoznak:

- a W3C-fiókok hashelt jelszavai, amelyeket le is másoltak
- a tagok és résztvevők adatait tartalmazó belső adatbázisok
- a munkatársak és az igazgatóság levelei, egyes postafiókokat elolvastak vagy lemásoltak
- belső dokumentumok, támogatási jegyek, forráskód és konfiguráció

A jelszavakat nem olvasható formában tárolták, de a hasheket a támadó a saját gépén is próbálhatja feltörni. A W3C nem közölte, hány fiók vagy postafiók érintett.

A támadó fizetéssel, bankokkal és kriptovalutával kapcsolatos szavakra keresett a levelekben, ami anyagi indítékra utal. Visszaélésre eddig nincs bizonyíték. A W3C azt is közölte, hogy átnézte a specifikációkat és a közzétett dokumentumokat, és egyik sem változott meg.

## A hiba másokat is érint

A Nu HTML Checker saját szerveren is futtatható, ezért a gond nem csak a W3C-é. A hiba kritikus besorolású, 9,8-as CVSS-pontszámmal, és a kihasználásához bejelentkezés sem kell. Az azonosítója GHSA-h42g-x9f9-rgvr, CVE-száma nincs.

A szolgáltatás bármilyen címről elfogadott ellenőrző sémát, amelyet egy kérésben megadtak neki. Egy erre a célra írt séma aztán rendszerparancsokat hívhatott meg, vagy fájlokat olvashatott a szerveren. A 26.12.22-es verzió bezárja a rést. Csak az indításkor betöltött sémákat fogadja el, a Schematron formátumot pedig már nem támogatja.

A The Hacker News szerint a vnu.jar, a vnu.war, az npm-csomag és a Docker-kép webszolgáltatásként futtatva parancsvégrehajtásra adott lehetőséget. A Maven-csomag alapbeállításával fájlokat lehetett olvasni, a parancsokat viszont a rendszer elutasította. A parancssori változat önmagában nem érintett, kivéve, ha egy másik program megbízhatatlan felhasználóktól kapott sémacímet ad át neki.

## Mi következik

A HTML-ellenőrző addig nem érhető el, amíg ki nem javítják, és jobban el nem választják a többi rendszertől. A W3C óvatosságból öt további szolgáltatást is felfüggesztett, köztük a CSS-ellenőrzőt és a linkellenőrzőt. A szervezet lecseréli a hozzáféréseit, megkezdte a hatóságok értesítését, és a vizsgálat végén részletesebb jelentést ígér.

## Mit jelent ez neked

Ha van W3C-fiókod, állíts be új jelszót a hivatalos fiók-helyreállító oldalon. Cseréld le mindenhol, ahol ugyanazt használtad. Légy óvatos az olyan, látszólag a W3C-től érkező levelekkel, amelyek sürgős fizetést kérnek vagy új bankszámlaszámot közölnek, akkor is, ha valódi levelezésből idéznek. A W3C e-mailben soha nem kéri a jelszavadat.

Ha webszolgáltatásként futtatod az ellenőrzőt, még ma frissíts a 26.12.22-es verzióra, és számolj azzal, hogy a szervert feltörhették. Cserélj le minden hozzáférést, amelyet a program felhasználói fiókja olvashatott. A tiszta napló nem bizonyíték, mert a POST-kérések tartalma gyakran nem kerül bele.

Ha a fejlesztési folyamatod a W3C nyilvános ellenőrzőjére épül, most hibára számíts. Egy helyben futó, frissített parancssori változat kiválthatja.

Források: [W3C](https://www.w3.org/blog/2026/security-incident-of-19-20-december-2026/), [The Hacker News](https://thehackernews.com/2026/12/hacker-breaches-w3c-via-critical-html.html)
