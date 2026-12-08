---
title: "Régi protokollokat dob ki és posztkvantum-támogatást kap az OpenSSL 4.0"
description: "A 2015-ben elavulttá nyilvánított SSLv3 eltűnt."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Linuxos és szabad szoftveres matricák és kitűzők egy asztalon"
coverCredit: "Fotó: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-hírek, linux, nyílt forráskód, kriptográfia]
date: 2026-04-14 19:15
---

Az OpenSSL projekt kiadta az OpenSSL 4.0.0-t, a széles körben használt kriptográfiai könyvtár új főverzióját. Eltávolítja az SSLv3-at és az engine API-t, bevezeti az Encrypted Client Hellót, és hosszú listányi API-változást hoz, amelyet a fejlesztőknek ellenőrizniük kell. A Help Net Security 2026. április 14-én számolt be a kiadásról.

## Mi került ki

Az OpenSSL 4.0 sok régi kódot takarít ki:

- az SSLv3 támogatását, amelyet 2015-ben elavulttá nyilvánítottak, és a 2016-os OpenSSL 1.1.0 óta alapból ki volt kapcsolva
- az SSLv2 Client Hello támogatását
- a teljes engine API-t, a hardveres és alternatív kriptográfiai megvalósítások régi bővítményfelületét, amelyet az OpenSSL 3.0-ban a providerek váltottak fel
- az elavult egyedi EVP_CIPHER, EVP_MD, EVP_PKEY és EVP_PKEY_ASN1 metódusokat
- az elavult, rögzített verziójú SSL/TLS metódusfüggvényeket
- az ERR_get_state(), ERR_remove_state() és ERR_remove_thread_state() hibafüggvényeket
- a 3.0 óta hibás BIO_f_reliable()-t, csere nélkül
- a c_rehash szkriptet, helyette az `openssl rehash` használható
- a darwin-i386 és darwin-ppc fordítási célokat

Az elavult elliptikus görbék a TLS-ben és az explicit EC-görbék fordításkor alapból ki vannak kapcsolva, de konfigurációs opciókkal visszakapcsolhatók.

## Mi az új

A legfontosabb újdonság az RFC 9849-ben definiált Encrypted Client Hello (ECH). Az ECH titkosítja a TLS-kapcsolat első üzenetét, benne annak a szervernek a nevével, amelyet a kliens el akar érni, így a hálózatot passzívan figyelők nem látják, melyik oldalt keresik fel.

További újdonságok:

- a curveSM2MLKEM768 hibrid, kvantumbiztos kulcscsere-csoport, amely a kínai SM2 görbét kombinálja az ML-KEM-mel
- az ML-DSA-MU kivonatoló algoritmus és a NIST SP 800-185 szerinti cSHAKE
- egyeztetett FFDHE kulcscsere TLS 1.2-ben az RFC 7919 szerint
- `-defer_tests` opció az `openssl fipsinstall` parancshoz a FIPS önellenőrzések elhalasztására
- Windowson választás a Visual C++ futtatókörnyezet statikus és dinamikus csatolása között

## Változások a fejlesztőknek

Az ASN1_STRING mostantól átlátszatlan típus, és sok függvény szignatúrája, köztük egyes X.509 függvényeké, const minősítőt kapott. Az X509_cmp_time() családot az X509_check_certificate_times() váltja. A libcrypto már nem az atexit()-tel takarít: az OPENSSL_cleanup() egy globális destruktorban fut, vagy alapból egyáltalán nem. Szigorú X.509 ellenőrzésnél kötelező a kibocsátói kulcsazonosító ellenőrzése, és szigorúbb a CRL-ellenőrzés. A FIPS provider alsó határokat kényszerít ki a PKCS5_PBKDF2_HMAC-nál.

## Mit jelent

A legtöbb felhasználóhoz az OpenSSL 4.0 idővel az operációs rendszerek frissítéseivel érkezik meg. A fejlesztőkre és a disztribúciók karbantartóira viszont valódi átírási munka vár, különösen, ha a kódjuk még engine-ekre vagy mostantól átlátszatlan struktúrákra épül. Az eltávolítások a könyvtár támadási felületét is csökkentik.

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/04/14/openssl-4-0-0-released/), 2026. április 14.
