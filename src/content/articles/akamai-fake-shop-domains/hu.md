---
title: "Órákon belül újraépítik a csalók a lekapcsolt hamis webshopokat"
description: "Az Akamai egy olyan csalást ír le, amely több mint 1200 hasonmás .shop domaint használt egyetlen IP-címen."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Hálózati switchek patchkábelekkel"
coverCredit: "Fotó: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [it-hírek, biztonság, kártevők]
date: 2026-10-30 07:45
---

Az online csalók órákon belül újraépíthetnek egy hamis webáruházat, miután azt leállították. Ez áll az Akamai Fraud and Abuse Report 2026 jelentésében. Az egyik ismertetett kiskereskedelmi csalás több mint 1200 megtévesztésig hasonló .shop domaint használt, amelyek mind egyetlen IP-címre mutattak. A jelentést Anamarija Pogorelec foglalta össze a Help Net Securityn 2026. október 30-án.

## Hamis boltok hálózata

A kiskereskedelmi csalás több mint 1200 domainje ugyanazt a HTML-t, JavaScriptet és fizetési oldalt használta, hogy bankkártyaszámokat, lejárati dátumokat és biztonsági kódokat gyűjtsön. Ha egy műveletet sok domainre osztanak szét, a csalóknak tartalékuk van. Ha egy oldalt letiltanak, a többi továbbra is ugyanabba a gyűjtőrendszerbe küldi az ellopott adatokat.

Az Akamai leírja, hogyan maradnak életben ezek a hálózatok:

- az üzemeltetők tömegesen regisztrálnak domaineket, és hetekig vagy hónapokig pihentetik őket, hogy tiszta hírnevet szerezzenek
- az oldalak az automatikus ellenőrzőknek ártalmatlan tartalmat, a valódi látogatóknak csaló oldalakat mutatnak a helyük és a böngészőjük alapján
- az adathalász oldalakat feltört, legitim weboldalakon rejtik el, hogy azok hírnevét kihasználják
- a helyettesítő oldalak órákon belül megjelennek, újrahasznosított adathalász készletekkel, tárhellyel és fizetési rendszerekkel

## Jegyek, alkalmazások és állások

Más csalások ugyanezt a mintát követték. Oldalak utánozták egy nagy sportesemény hivatalos jegy- és vendéglátási portáljait, és egyes fizetési oldalak útlevél- vagy személyiigazolvány-adatokat kértek, azt állítva, hogy a jegyek kézbesítéséhez kellenek. Egy fizetett közösségi médiahirdetés hamis alkalmazásboltba vezetett, ahol egy kártékony alkalmazás érzékeny adatokat gyűjtött, és visszaélt az eszköz engedélyeivel. Négy nagy közösségi hálózaton megjelent hamis állásajánlatok adathalász űrlapokra vezettek.

## Hamis és eltérített fiókok

A jelentés a fiókokkal való visszaélést is tárgyalja. A credential stuffing támadásoknál, vagyis a lopott belépési adatok tömeges kipróbálásakor, a csalók korábbi adatszivárgásokból származó jelszavakat próbálnak ki, majd megváltoztatják a fiók adatait és helyreállítási beállításait, hogy kizárják a valódi tulajdonost. Egy 2026. júliusi és augusztusi, 30 napos mintában az Akamai a rögzített bejelentkezési kísérletek 26,6%-át jelölte magas vagy kritikus kockázatúnak. Ennek a kockázatos forgalomnak 40%-a fiókellenőrzési kérés volt, amellyel a támadók azt tesztelhetik, tartozik-e fiók egy e-mail-címhez.

2025-ben a fióklétrehozási kísérletek 8,3%-a kapcsolódott feltételezett csaláshoz. A hamis fiókokat üdvözlő bónuszok többszöri felvételére, lopott kártyák kis vásárlásokkal való tesztelésére, korlátozott készletek felvásárlására és viszonteladók ellátására használják. Egy másik módszer, az SMS-pumpálás automatikus kérésekkel emelt díjas nemzetközi számokra küldet szöveges üzeneteket a szolgáltatásokkal, és egyes tisztességtelen szolgáltatók osztoznak a bevételen.

## Mit jelent

A vásárlóknak a fő tanulság az, hogy egy leállítás nem vet véget a csalásnak. Egy ismerősnek tűnő oldal új domainen ugyanaz a művelet lehet új néven. A pontos webcím ellenőrzése, az óvatosság a szokatlan domainekkel és hirdetésekkel szemben, és az, hogy jegyvásárláshoz soha ne adjunk ki személyazonosító okmányt, egyszerű védekezési módok. Az online vállalkozásoknak a jelentés azt mutatja, hogy a bejelentkezési és regisztrációs oldalak ma fő célpontok, és a kockázatos bejelentkezési minták és a hamis fiókok figyelése ugyanolyan fontos, mint a fizetési oldalak védelme.

Erről írt még az [Akamai](https://www.akamai.com/site/en/documents/state-of-the-internet/2026/digital-fraud-abuse-report-2026.pdf).

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/10/30/akamai-fake-account-abuse-report/), 2026. október 30.
