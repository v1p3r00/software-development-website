---
title: "Januárban kvantumbiztos kapcsolatot kap az Android 12 és minden újabb verzió"
description: "A támogatott telefonok olyan kulcscserét részesítenek előnyben, amely a jövő kvantumszámítógépei ellen is véd. A felhasználónak nincs teendője."
cover: "/images/library/lib-co-google-hq/cover.webp"
coverAlt: "A Google központja a kaliforniai Mountain View-ban"
coverCredit: "Fotó: Asoundd / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Googleplex_HQ_(cropped).jpg"
tags: [it-hírek, security, gadgets]
date: 2027-01-01 07:33
image: /articles/android-post-quantum-tls/share-hu.jpg
---

A Google felkészíti az Android biztonságos internetkapcsolatait a jövő kvantumszámítógépeire. A változás 2027 januárjának végéig jut el az Android 12-es vagy újabb rendszerű, támogatott készülékekre, közölte a cég 2026. december végén. A felhasználóknak semmit sem kell átállítaniuk.

A frissítés a TLS-t érinti, vagyis azt a technológiát, amelyet a böngésző lakatjele mutat. Az alkalmazások is ezt használják, amikor bankkal, webshoppal vagy üzenetküldő szerverrel kommunikálnak.

## Mi változik a telefonon

Amikor a telefon biztonságos kapcsolatot nyit, először egy titkos kulcsban állapodik meg a szerverrel. Az Android a TLS 1.3-nál ezentúl az X25519MLKEM768 nevű hibrid módszert részesíti előnyben. Ez két részből áll:

- X25519, a széles körben használt hagyományos módszer
- ML-KEM-768, az amerikai NIST által szabványosított posztkvantum algoritmus

A párosítás előnye egyszerű. A támadónak mindkét részt fel kellene törnie ahhoz, hogy megszerezze a kulcsot.

Az új módszert a szervernek is támogatnia kell. Ha nem tudja, az Android hagyományos megoldásra vált. Itt is módosul a sorrend: a telefon először a P-384-et próbálja, utána az X25519-et, végül a P-256-ot.

## Miért most lép a Google

A legnagyobb aggodalmat az a támadás okozza, amelynél valaki most rögzíti a titkosított forgalmat, és addig tárolja, amíg nem lesz olyan számítógép, amely kinyitja. Az üzenetek, az egészségügyi adatok és az üzleti titkok tíz év múlva is értékesek lehetnek.

A nyomást az amerikai AI-laborok friss matematikai felfedezései is növelték. Az amerikai hivatalok 2026. december 30-án megneveztek több régebbi vagy kisebb nyilvános kulcsú algoritmust, amelyet le kell cserélni. A P-256 is azok közé tartozik, amelyeknél gyorsabb átállást kérnek.

## A tanúsítványok következnek

A kulcscsere csak a feladat fele. A telefonnak azt is ellenőriznie kell, hogy valóban az igazi szerverrel beszél-e, erre valók a tanúsítványok. A Google több lépést tervez:

- Az Android fokozatosan megvonja a bizalmat azoktól a nyilvános hitelesítésszolgáltatóktól, amelyek gyökér- vagy köztes tanúsítványa ECDSA P-256-ot használ. Ezzel a Chrome-ot követi, amely 2027. március 15-én kezdi.
- A 9to5Google szerint a weboldalak saját P-256-os tanúsítványait továbbra is elfogadja.
- 2027 elején jön a céges hálózatokban hasznos, privát ML-DSA tanúsítványok támogatása.
- 2027 későbbi részében Merkle-fás tanúsítványokra épülő posztkvantum tanúsítványtár érkezik. Ez a formátum a nagy méretű posztkvantum aláírások mellett is kicsiben tartaná a tanúsítványokat.

## Mit ellenőrizzenek a fejlesztők

Az az alkalmazás van a legkönnyebb helyzetben, amelyik az Android alapértelmezett hálózati beállításait használja. A Google ezeket javasolja:

- Nézd meg, hogy a szerverek, a terheléselosztók és a CDN kezelik-e a TLS 1.3-at, és azt is, ha az első üzenet több csomagban érkezik.
- A tanúsítványlánc ne függjön P-256-os hitelesítésszolgáltatótól.
- Kerüld a tanúsítvány olyan rögzítését, amely megakadályozná a szolgáltatóváltást.
- Cseréld le a nagyon régi könyvtárakat, például az OkHttp 3.12-nél korábbi verzióit.
- Jelentkezz be egy tesztkészülékkel a Google rendszerszolgáltatásainak nyilvános bétájába, és januárban próbáld ki a változást.

Az egyedi kapcsolódási kódra külön figyelj, mert az nem feltétlenül követi az új alapbeállításokat.

## Mit jelent ez neked

Ha Android 12-es vagy újabb telefonod van, telepítsd a felkínált frissítéseket, és az alkalmazásokat is tartsd naprakészen. Kapcsolót nem kell keresned, és valószínűleg semmilyen különbséget nem veszel észre.

A Google támogatott készülékekről beszél, ezért nem biztos, hogy minden modell megkapja a változást. A megjelent cikkekben nincs készüléklista. Az Android 11-es és régebbi telefonok ebből kimaradnak.

Ha januárban egy alkalmazás nem tud csatlakozni, először frissítsd. Ha ez nem segít, jelezd a fejlesztőnek. Ismeretlen oldalról ne telepíts módosított változatot.

Ha a cégednek saját alkalmazása van, most érdemes tesztelni. Kérdezd meg a fejlesztőt, ki felel a szerverért és a tanúsítványokért, és mikor ellenőrizték utoljára a kapcsolatot. Egy frissítés utáni belépési hiba többe kerül, mint egy óra tesztelés.

Forrás: [The Hacker News](https://thehackernews.com/2026/12/google-rolls-out-post-quantum-tls.html), [9to5Google](https://9to5google.com/2026/12/30/android-quantum-era-security-updates/)
