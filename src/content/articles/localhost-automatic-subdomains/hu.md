---
title: "Bármilyen .localhost végű cím a saját gépedre mutat, a hosts fájlhoz sem kell nyúlnod"
description: "Egy rövid blogbejegyzés emlékeztette a fejlesztőket egy hasznos fogásra. A legtöbb böngészőben működik, de van néhány kivétel, amelyről érdemes tudni."
cover: "/images/library/lib-code-screen/cover.webp"
coverAlt: "Programkód egy számítógép-monitoron"
coverCredit: "Fotó: Markus Spiske markusspiske / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg"
tags: [it-hírek, programming, web-development]
date: 2027-01-02 07:09
image: /articles/localhost-automatic-subdomains/share-hu.jpg
---

Webfejlesztőként beállítás nélkül használhatsz olyan címeket a saját gépeden, mint az `anything.localhost`. Erről Michal Charemza fejlesztő írt rövid blogbejegyzést 2027. január 1-jén, amely nagy érdeklődést keltett a Hacker Newson. Az ilyen nevek a `127.0.0.1` címre, vagyis a saját gépedre vezetnek, és ez a hosszabbakra is igaz, például a `many.nested.subdomains.localhost` címre.

A lehetőség nem új, sok fejlesztő mégis kézzel szerkeszti az `/etc/hosts` fájlt ugyanezért.

## Mire jó

Sok projekt több webhelyből áll. Egy webáruháznak lehet nyilvános oldala, adminfelülete és API-ja, mindegyik külön domainen. Ha mind a sima `localhost` alatt fut, csak a portszámuk különbözik, és ez nem hasonlít az éles rendszerre.

Aldomainekkel fejlesztés közben is beszédes neveket használhatsz:

```
http://shop.localhost:3000
http://admin.localhost:3000
http://api.localhost:8080
```

A portot továbbra is ki kell írnod, hacsak a szervered nem a szabványos porton fut. A név csak a gépedig vezet el. Azt, hogy melyik névre melyik projekt válaszol, a webszerver vagy a reverse proxy dönti el.

## A böngésző biztonságosnak tekinti

Egyes böngészőfunkciók csak biztonságos oldalon működnek, ami általában HTTPS-t jelent. Charemza arra hívja fel a figyelmet, hogy a böngészők a `.localhost` címeket sima HTTP-vel is biztonságosként kezelik. Így tanúsítvány készítése nélkül is kipróbálhatod ezeket a funkciókat.

A név hosszú távon is biztonsággal használható. A Microsoft ASP.NET Core dokumentációja szerint a `.localhost` végződést az RFC 2606 és az RFC 6761 szabvány helyi használatra tartja fenn. Nyilvános domainként senki nem jegyezheti be. A kitalált végződésekkel ez már okozott gondot, amikor később valódi domainek lettek belőlük.

## Hol akadhat el

A blogbejegyzés nem említ korlátokat, pedig vannak:

- **Safari régebbi macOS-en.** A Microsoft dokumentációja szerint a Safari nem támogatja ezeket a neveket. A WebKit hibajegye pontosabb: egy fejlesztő visszajelzése szerint macOS 26-on már működnek, macOS 15.7-en viszont még nem.
- **Böngészőn kívüli programok.** A Microsoft szerint néhány program átlagos domainnek nézi a `shop.localhost` nevet, és a DNS-szervertől kérdezi le. Ha az nem ismeri, a kapcsolat nem jön létre.

A második eset zavaró lehet. A cím megnyílik Chrome-ban, közben egy szkript, egy adatbázis-kezelő vagy egy mobilalkalmazás ugyanazon a gépen azt írja, hogy nincs ilyen gép. Ilyenkor maradj a `localhost` névnél, vagy mégis vedd fel a nevet a hosts fájlba.

A konténerekre is figyelj. Egy Docker-konténeren belül a `localhost` magát a konténert jelenti, nem a gépedet. Az egyik konténerben futó szolgáltatás így nem találja meg a másikat, erre a konténerhálózat szolgáltatásnevei valók.

A fejlesztői szerver biztonsági okból el is utasíthatja az ismeretlen gépnevet. Keresd meg a beállításai között az engedélyezett gépnevek listáját.

## A keretrendszerek is támogatják

Az ASP.NET Core a .NET 10 óta kezeli ezeket a neveket. Új projektet a `--localhost-tld` kapcsolóval hozhatsz létre, és az például a `myapp.dev.localhost` címen fut majd. A `dev` tagnak oka van. A Microsoft fejlesztői tanúsítványa a `*.dev.localhost` címekre szól, mert közvetlenül egy legfelső szintű névre nem érvényes a helyettesítő karakteres tanúsítvány.

## Mit jelent ez a vállalkozásodnak

Ha weboldalt vagy alkalmazást fejlesztetsz, ez az apró szokás olyan hibákat előzhet meg, amelyek csak az indulás után derülnének ki. A sütik, a bejelentkezés és az aldomainek közötti linkek jobban hasonlítanak az éles működésre, ha a tesztkörnyezet is aldomaineket használ.

Egy új kolléga is könnyebben kezd, mert eggyel kevesebb fájlt kell szerkesztenie a gépén. A választott neveket írjátok be a projekt README fájljába a portokkal együtt, és jelezzétek a régebbi Macekre és a parancssori eszközökre vonatkozó kivételeket is.

Ne használj `.localhost` címet olyasmihez, amit másnak is meg kell nyitnia. Az ő gépén ugyanez a cím a saját gépére vezet.

Forrás: [Michal Charemza](https://charemza.name/blog/posts/development/tips/subdomains-of-localhost/), [Microsoft Learn](https://learn.microsoft.com/aspnet/core/test/localhost-tld), [WebKit Bugzilla](https://bugs.webkit.org/show_bug.cgi?id=160504)
