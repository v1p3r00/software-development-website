---
title: "Az Apache HTTP Server 2.4.72 kritikus mod_http2 hibát javít, amely a fordított DNS-lekérdezést végző szervereket érinti"
description: "A CVE-2026-137827 halommemória-sérülést és akár távoli kódfuttatást okozhat. A kiadás összesen 14 biztonsági hibát javít."
cover: "/images/library/lib-security-cctv-2/cover.webp"
coverAlt: "Térfigyelő kamerák egy tető szélén"
coverCredit: "Fotó: Fourhazzy / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Closed-circuit_television_(CCTV)_cameras.jpg"
tags: [it-hírek, biztonság, apache]
date: 2026-12-11 07:32
image: /articles/apache-mod-http2-critical-flaw/share-hu.jpg
---

Az Apache Software Foundation szerdán, december 9-én kiadta az Apache HTTP Server 2.4.72-es verzióját, amely kritikus sebezhetőséget javít a mod_http2 modulban, ez kezeli a HTTP/2 forgalmat. A CVE-2026-137827 azonosítójú hiba révén egy távoli támadó megrongálhatja a halommemóriát és összeomlaszthatja a szerver egyik gyermekfolyamatát, ami távoli kódfuttatáshoz is vezethet. A 2.4.17-től a 2.4.71-ig terjedő verziók érintettek, de csak azokon a szervereken, ahol a HTTP/2 be van kapcsolva, és a szerver fordított DNS-lekérdezést végez a kliensek címére.

A projekt biztonsági közleménye szerint a hibát hiányzó szinkronizáció okozza a mod_http2-ben, és "párhuzamos HTTP/2 kérésekkel lehet kiváltani olyan erőforrásra, amely a kliens címének fordított DNS-lekérdezését igényli" (via concurrent HTTP/2 requests to a resource that requires a reverse DNS lookup of the client address). A hibát Bartlomiej Dmitruk, a striga.ai munkatársa jelentette az Apache csapatának november 24-én.

## Kik érintettek

A feltételek szűkítik a kockázatot, de a rendszergazdák ne higgyék magukat automatikusan biztonságban. Az Apache alapból csak HTTP/1.1-et kínál, amíg egy Protocols direktíva hozzá nem adja a HTTP/2-t, sok tárhelybeállítás azonban bekapcsolja. A HostnameLookups direktíva alapértéke Off, a The Hacker News viszont rámutat, hogy egy olyan hozzáférési szabály, mint a "Require host", akkor is fordított DNS-lekérdezést indít, ha a HostnameLookups ki van kapcsolva. A közlemény maga is a "Require host" és a "HostnameLookups On" beállítást hozza példának az érintett konfigurációkra.

A közlemény arra is figyelmeztet, hogy "a mod_http2 összes GitHubról származó kiadása érintett" (All releases of mod_http2 from GitHub are affected by this issue). Az önálló modul GitHub-tárolóját tulajdonosa júniusban archiválta, javított önálló kiadást pedig nem neveztek meg.

A beszámolók idején nem volt nyilvános exploitkód, és támadásokról sem érkezett hír. A Netcraft novemberi felmérése nagyjából 2,66 millió, internetről elérhető gépen találta meg az Apache-ot, ez a mért gépek 16,77 százaléka. Hogy ezek közül mennyi fut sebezhető konfigurációval, nem tudni.

## További tizenhárom javítás

A 2.4.72 összesen 14 sebezhetőséget javít: egy kritikusat, négy fontosat, négy közepeset és öt alacsony súlyosságút. A fontosak közé tartozik a CVE-2026-130807, egy use-after-free hiba a mod_ssl-ben, amelyet hitelesítés nélküli kliens válthat ki azzal, hogy TLS-protokollhibát küld egy olyan HTTP/2 kapcsolaton, amelyen még folyamatban vannak kérések. Ez összeomlaszthat egy gyermekfolyamatot, és akár kódfuttatást is lehetővé tehet, ráadásul nem függ a fordított DNS-től. Simon Scannell és Anthony Weems, a Google Cloud Vulnerability Research kutatói, valamint Adam Kues, az Assetnote munkatársa találta meg.

Egy másik fontos hiba, a CVE-2026-121991 szintén use-after-free a mod_ssl-ben, és összeomlást vagy egy nem ellenőrzött kliens-tanúsítvány elfogadását okozhatja. Két további fontos mod_http2 hiba gyermekfolyamatok összeomlasztását teszi lehetővé. A közepes és alacsony súlyosságú javítások között van egy HTTP/2-t és TLS 1.2-t érintő, helyszintű hitelesítés-megkerülés, a gyorsítótárazott hitelesítés versenyhelyzetei, amelyek valószínűségi alapon megkerülhetik a Basic és Digest hitelesítést, egy hibás jogosultság-ellenőrzés a mod_authnz_ldap modulban, valamint egy helyi jogosultságkiterjesztés a htcacheclean eszközben.

Egy hónapon belül ez már a második kritikus mod_http2 javítás. November 11-én az Apache a CVE-2026-119618-as hibát javította, amely hitelesítés nélküli kódfuttatást tett lehetővé HTTP/2-t használó szervereken. Ennek felfedezését az Anthropic OSS Scanner eszközének és a Google Cloud Vulnerability Researchnek tulajdonították. Dmitruk egy májusban javított, korábbi kritikus HTTP/2 hiba felfedezésében is részt vett.

## Hogyan javítsd

A projekt a 2.4.72-es verzióra való frissítést javasolja, átmeneti megoldást a közlemény nem ad. A HTTP/2 kikapcsolása megszünteti az utat ehhez a konkrét hibához, de nem helyettesíti a frissítést, mert a kiadás más javításai a HTTP/2-től független kódot érintenek. A "Require host" szabályok eltávolítása megállítja a lekérdezéseket, de egyben egy hozzáférés-szabályozást is megszüntet, ezért előbb egyenértékű szabályt kell bevezetni.

Linuxon érdemes figyelni a disztribúciós csomagokat. A The Hacker News szerint a Debian 12-höz már volt javított csomag (2.4.72-1~deb12u1), a Debian 13 viszont még sebezhetőként szerepelt.

## Mit jelent ez a vállalkozásodnak

Az Apache továbbra is rengeteg céges weboldalt, intranetet és fordított proxyt szolgál ki. Nézd meg, mely szervereid futtatnak 2.4.17 és 2.4.71 közötti verziót bekapcsolt HTTP/2-vel, keress rá a konfigurációkban a "Require host" és a "HostnameLookups On" beállításra, és ütemezd elsőbbséggel a frissítést vagy a disztribúciós csomag telepítését. Ha a mod_http2-t a GitHubról használod, át kell térned a 2.4.72-vel szállított modulra.

Forrás: [The Hacker News](https://thehackernews.com/2026/12/apache-patches-critical-http2-flaw-that.html), [Apache HTTP Server biztonsági közlemények](https://httpd.apache.org/security/vulnerabilities_24.html)
