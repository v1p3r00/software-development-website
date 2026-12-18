---
title: "Január végétől tiltja az Exchange Online az SMTP AUTH alapszintű hitelesítését"
description: "A Microsoft január végétől kapcsolja ki a jelszavas SMTP AUTH-t az Exchange Online-ban. Legfeljebb 50 postafiók kaphat haladékot 2027. március 31-ig."
cover: "/images/library/lib-hw-server-2/cover.webp"
coverAlt: "Kábelek egy szerver hátoldalán"
coverCredit: "Fotó: Jemimus / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Server_cabling_-_IMG_3460.jpg"
tags: [it-hírek, felhő, e-mail-biztonság]
date: 2026-12-18 07:19
image: /articles/exchange-online-smtp-basic-auth/share-hu.jpg
---

A Microsoft 2027 január végén kezdi kikapcsolni az alapszintű hitelesítést (Basic Authentication) az Exchange Online SMTP AUTH szolgáltatásában. Ezt az Exchange-csapat 2026. december 16-án megjelent emlékeztető bejegyzése közölte. Azok az alkalmazások és eszközök, amelyek még felhasználónévvel és jelszóval küldenek levelet, leállnak, amint a változás eléri a bérlőjüket. Egy új önkiszolgáló eszközzel a rendszergazdák legfeljebb 50 postafiókot menthetnek fel, de csak 2027. március 31-ig.

## Hosszú búcsú a jelszavas bejelentkezéstől

A Microsoft 2019-ben kezdte kivezetni az alapszintű hitelesítést az Exchange Online-ból. A tervet többször halasztották és átalakították, a 2022 szeptemberi frissítés már a csúszó határidőkről szólt. Amikor a többi protokollnál megszűnt az alapszintű hitelesítés, az SMTP AUTH kivétel maradt, mert rengeteg nyomtató, szkenner, üzleti alkalmazás és szkript ezen keresztül küld levelet.

2026 elején a Microsoft újra módosított. Az akkori terv szerint a meglévő bérlőknél 2026 december végétől alapértelmezetten kikapcsolt lett volna az SMTP AUTH alapszintű hitelesítése, szükség esetén visszakapcsolható maradt volna, a végleges megszüntetés dátumát pedig 2027 második felében jelentették volna be. A The Register beszámolója szerint a legújabb változás a kikényszerítés kezdetét decemberről 2027 január végére tolja.

Az alapszintű hitelesítés token helyett felhasználónevet és jelszót küld. Az SMTP-kliensek kapcsolatát TLS védi az átvitel során, de maga a módszer nem óvja a hitelesítő adatokat, és egy ellopott jelszó elég ahhoz, hogy valaki a fiók nevében levelezzen.

## Hogyan működik a bevezetés és a felmentés

Az Exchange-csapat szerint a bevezetés fokozatos lesz, nem egyszerre érint minden bérlőt és minden forgalmat. A felmentést mostantól egy önkiszolgáló diagnosztikai eszközzel lehet kérni a Microsoft 365 felügyeleti központban, ehhez globális rendszergazdai vagy Exchange-rendszergazdai szerepkör kell. Korábban ehhez a Microsoft ügyfélszolgálatát kellett megkeresni.

Az eszköz futtatásonként legfeljebb 10 postafiókcímet fogad, összesen legfeljebb 50 postafiókot. A felmentett fiókok 2027. március 31-ig használhatják tovább az alapszintű hitelesítést. A Microsoft arra is figyelmeztet, hogy a szokásos beállítások nem számítanak felmentésnek. Ha a SmtpClientAuthenticationDisabled értékét false-ra állítják, az nem tartja életben a postafiókot.

Azt, hogy mi fog leállni, az Exchange felügyeleti központ SMTP AUTH Clients Submission jelentése mutatja meg. Ez felsorolja azokat a fiókokat, amelyek még alapszintű hitelesítéssel küldenek levelet SMTP-n.

A Microsoft azt javasolja, hogy ahol lehet, az alkalmazások és eszközök térjenek át OAuth-alapú modern hitelesítésre. A végleges kivezetés dátumát az új bejegyzés nem közli. Egy hozzászólásra válaszolva a cég azt írta, hogy 2027. március 31. előtt további részleteket oszt meg.

## Sürgős segítség nem lesz

A Microsoft egyértelmű volt a támogatás kérdésében. A The Register által idézett nyilatkozat szerint ez egy tervezett szolgáltatásváltozás, amelyről az ügyfeleket bőven előre figyelmeztették. Ha egy ügyfélnél hirtelen leáll a levelezés, akár üzletileg kritikus üzenetekkel együtt, sürgős eszkalációt nem kérhet, mert a tiltás szándékos.

A The Register szerint a határidők változtak, az irány nem, az ideiglenes felmentés pedig csak időt ad, tartós megoldást nem.

## Mit jelent ez a vállalkozásodnak

- Nézd meg most az SMTP AUTH Clients Submission jelentést. A multifunkciós nyomtatók, szkennerek, megfigyelő rendszerek, ERP-k és régi szkriptek tipikusan SMTP AUTH-t használnak.
- Amit lehet, állíts át OAuth-ra. Azoknál az eszközöknél, amelyek erre nem képesek, márciusig tervezz cserét vagy más küldési módot.
- Az 50 postafiókos felmentést csak átmenetnek használd, 2027. március 31-én lejár.
- Ne várd meg, hogy a kollégák hiányzó számlákat vagy riasztásokat jelezzenek. A Microsoft ezeket nem kezeli sürgős hibaként.
- Szólj azoknak, akik az érintett eszközöket és alkalmazásokat üzemeltetik. A postafiók gazdája és a szkenner beállítója gyakran nem ugyanaz az ember.

## Mi jön ezután

A kikényszerítés január végén indul és szakaszosan terjed. A felmentések 2027. március 31-én járnak le, a Microsoft pedig addig ígér további tájékoztatást, köztük a végleges kivezetés menetrendjéről.

Forrás: [The Register](https://www.theregister.com/saas/2026/12/17/happy-new-year-exchange-online-to-start-blocking-smtp-basic-auth-in-january/5317272), [Microsoft Exchange Team Blog](https://techcommunity.microsoft.com/blog/exchange/reminder-smtp-auth-basic-authentication-will-be-disabled-by-default-soon/4583078)
