---
title: "A Ledger sürgeti a Taproot-felhasználókat, hogy mentsék a bitcoinjaikat egy aláírási hiba miatt"
description: "A Ledger SDK véletlenszám-kezelésének torzítása sok aláírás után kiszivárogtathatja a privát kulcsot. Az érintett Taproot-számlák tulajdonosainak át kell vinniük a pénzüket."
cover: "/images/library/lib-crypto-2/cover.webp"
coverAlt: "Bitcoin érmét tesznek egy pénztárcába"
coverCredit: "Fotó: CryptoWallet.com Images / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Bitcoin_Medallion_in_Wallet.jpg"
tags: [it-hírek, biztonság, kripto, hardveres tárcák]
date: 2026-12-13 07:48
image: /articles/ledger-taproot-signing-flaw/share-hu.jpg
---

A Ledger hardveres tárcagyártó pénteken arra kérte felhasználói egy részét, hogy vigyék át kriptovagyonukat, miután megerősítette: egy szoftverhiba miatt a támadó kiszámíthatja a privát kulcsot, ha az már elég sok tranzakciót aláírt. Az érintettek a Bitcoin Taproot-számlák, amelyekről 2.6.0-nál régebbi Ledger Bitcoin alkalmazással küldtek pénzt, valamint hét másik alkalmazás: a Kaspa, a Qtum, az Acre, a Babylon Vault, a Core, a Hashi és a Solar.

A cég szerint a helyreállító kifejezések (seed) nem érintettek, és a hiba nem a Secure Element chip hardveres véletlenszám-generátorában van.

## Mi romlott el

A probléma forrása a Ledger közös SDK-jának egyik véletlenszám-API-ja. Amikor az SDK a Secure Element véletlen kimenetét az aláíráshoz szükséges számtartományba alakította, ezt egyenetlenül tette. A The Hacker News által idézett közlés szerint „a torzítás kicsi, de ugyanazzal a kulccsal tett elég aláírás után kihasználható a kulcs visszanyerésére”. Azt, hogy pontosan hány aláírás kell ehhez, a Ledger nem árulta el.

A Galaxy Research becslése szerint nagyjából 55 aláírt bemenet után válik kitetté egy cím kulcsa. A Cointelegraph beszámolója alapján a Galaxy mintegy 52 ezer olyan Taproot-címet talált, amely legalább ennyit aláírt, és ezeken összesen 1211 BTC van. A kutatók szerint a hiba „szinte biztosan” a Ledger Bitcoin alkalmazására jellemző, nem magára a Bitcoinra.

A natív SegWit (bc1q), a beágyazott SegWit, a legacy számlák és a csak fogadásra használt Taproot-számlák nincsenek veszélyben.

## Gyanús kiürítések és egy csendes novemberi javítás

A lehetséges visszaélések számai még változnak. A Ledger ideiglenes adata szerint körülbelül 1 BTC értékű tranzakció „összeegyeztethető lehetséges kihasználással”. A Galaxy Research 25 kivétet számolt 5,67 BTC értékben, ugyanaznap korábban még 22-t és 1,1 BTC-t. A Bitquery 22 kiürített Taproot-címet talált 1,19 BTC-vel a figyelmeztetést megelőző tíz napban. A The Hacker News hangsúlyozza, hogy a módszerek eltérnek, a számok átfedhetnek, és a blokklánc önmagában nem bizonyít lopást.

Az ügyre Robert Clarke, a Satflow társalapítója hívta fel a figyelmet az X-en a hét elején, miután olyanoknak segített, akiknek kiürült a Taproot-számlája. A Ledger nagyjából 11 órával később erősítette meg a hibát.

A javítás ennél régebbi. A Taproot-aláírásba a BIP-340 szerint extra véletlenséget vivő kódmódosítást október 8-án javasolták nyilvánosan a GitHubon, és október 19-én olvasztották be. A november 12-i dátumú 2.6.0-s verzióba került, de a változásnapló nem említi. A Ledger a Cointelegraphnak azt mondta, hogy a frissítés „általános biztonsági megerősítés volt, nem válasz egy esetleges kihasználásra”. Arról nem nyilatkozott, mikor szerzett tudomást a gyengeségről, és kártalanít-e bárkit.

## Mit kell tenniük a felhasználóknak

- Nano S Plus, Nano X, Nano Gen5, Flex vagy Stax eszközön régi alkalmazással küldő Taproot-számlák: frissítsenek a Bitcoin app 2.6.0-ra a Ledger Wallet alkalmazásban (ha kell, előbb Ledger OS-frissítéssel), majd vigyék át a pénzt. A Ledger új helyreállító kifejezést javasol, de legalább másik számlára vagy bc1q címre kell utalni. Ugyanazon Taproot-számla következő címe nem elég.
- Nano S tulajdonosok: utaljanak natív SegWit (bc1q) számlára gyors megerősítést biztosító díjjal, és ne használják tovább a Taprootot a régi számlán.
- Ordinals, inscriptionök és Runes: ezeket kell először új helyreállító kifejezéshez tartozó, ezeket támogató tárcába vinni.
- A hét másik alkalmazás felhasználói: telepítsék a Ledger OS-frissítést, telepítsék újra az appokat, és a sokat használt címekről vigyék át a pénzt új számlára.

A frissítés önmagában nem véd egy már aláíró címet, mert a korábbi aláírások nyilvánosak.

## Mit jelent ez a vállalkozásodnak

Ha a cég Ledger Taproot-számlán tart bitcoint, most érdemes átnézni az aláírási előzményeket, és minden többször használt címről áthelyezni a pénzt. A frissítés csak az első lépés. Minden célcímet az eszköz kijelzőjén kell ellenőrizni. A Ledger közlése szerint soha nem küld közvetlen üzenetet vagy frissítési linket, és nem kéri a 24 szavas kifejezést, így minden ilyen megkeresés adathalászat. Tanulság az is, hogy a változásnapló nem mindig árul el egy biztonsági javítást, ezért a gyártó biztonsági csatornáit közvetlenül érdemes követni.

Forrás: [The Hacker News](https://thehackernews.com/2026/12/ledger-urges-affected-users-to-move.html), [Cointelegraph](https://cointelegraph.com/news/ledger-bitcoin-taproot-flaw-patched-november)
