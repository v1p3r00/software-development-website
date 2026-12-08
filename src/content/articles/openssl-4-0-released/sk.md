---
title: "OpenSSL 4.0 ruší staré protokoly a pridáva postkvantovú podporu"
description: "SSLv3, zastaraný od roku 2015, je preč."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Nálepky a odznaky o Linuxe a slobodnom softvéri na stole"
coverCredit: "Foto: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-správy, linux, open source, kryptografia]
date: 2026-04-14 19:15
---

Projekt OpenSSL vydal OpenSSL 4.0.0, novú hlavnú verziu široko používanej kryptografickej knižnice. Odstraňuje SSLv3 a rozhranie engine, pridáva Encrypted Client Hello a prináša dlhý zoznam zmien API, ktoré budú musieť vývojári skontrolovať. Help Net Security o vydaní informoval 14. apríla 2026.

## Čo bolo odstránené

OpenSSL 4.0 odstraňuje množstvo starého kódu:

- podporu SSLv3, ktoré bolo zastarané v roku 2015 a od OpenSSL 1.1.0 z roku 2016 predvolene vypnuté
- podporu SSLv2 Client Hello
- celé rozhranie engine, staré rozhranie pre hardvérové a alternatívne kryptografické implementácie, ktoré v OpenSSL 3.0 nahradili providery
- zastarané vlastné metódy EVP_CIPHER, EVP_MD, EVP_PKEY a EVP_PKEY_ASN1
- zastarané funkcie metód SSL/TLS s pevnou verziou
- chybové funkcie ERR_get_state(), ERR_remove_state() a ERR_remove_thread_state()
- BIO_f_reliable(), nefunkčnú od verzie 3.0, bez náhrady
- skript c_rehash, ktorý nahrádza `openssl rehash`
- ciele zostavenia darwin-i386 a darwin-ppc

Zastarané eliptické krivky v TLS a explicitné krivky EC sú pri kompilácii predvolene vypnuté, dajú sa však znova zapnúť konfiguračnými voľbami.

## Čo je nové

Hlavnou novinkou je Encrypted Client Hello (ECH) podľa RFC 9849. ECH šifruje prvú správu spojenia TLS vrátane názvu servera, ku ktorému sa klient chce pripojiť, takže pasívni pozorovatelia v sieti už nevidia, ktorú stránku používateľ navštevuje.

Ďalšie novinky:

- hybridná postkvantová skupina výmeny kľúčov curveSM2MLKEM768, ktorá kombinuje čínsku krivku SM2 s ML-KEM
- algoritmus ML-DSA-MU a cSHAKE podľa NIST SP 800-185
- dohodnutá výmena kľúčov FFDHE v TLS 1.2 podľa RFC 7919
- voľba `-defer_tests` pre `openssl fipsinstall` na odloženie samotestov FIPS
- vo Windows možnosť voliť statické alebo dynamické linkovanie runtime Visual C++

## Zmeny pre vývojárov

ASN1_STRING je teraz nepriehľadný typ a mnohé podpisy funkcií vrátane niektorých funkcií X.509 dostali kvalifikátor const. Rodina X509_cmp_time() je zastaraná v prospech X509_check_certificate_times(). libcrypto už neupratuje cez atexit(): OPENSSL_cleanup() sa spúšťa v globálnom deštruktore alebo predvolene vôbec. Pri prísnej kontrole X.509 sa vynucuje overenie identifikátora kľúča autority a overovanie CRL je prísnejšie. Provider FIPS vynucuje dolné hranice pre PKCS5_PBKDF2_HMAC.

## Čo to znamená

Väčšine používateľov sa OpenSSL 4.0 dostane postupne cez aktualizácie operačných systémov. Vývojárov a správcov distribúcií však čaká skutočná práca s prenosom kódu, najmä ak ich kód stále závisí od engine alebo od štruktúr, ktoré sú teraz nepriehľadné. Odstránenia zároveň zmenšujú útočnú plochu knižnice.

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/04/14/openssl-4-0-0-released/), 14. apríla 2026
