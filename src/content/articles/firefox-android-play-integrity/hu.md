---
title: "Play Integrity-ellenőrzést kapott az androidos Firefox, ami az egyedi ROM-okat érinti"
description: "A Mozilla a tokennel a szerveroldali AI-funkciók használatát korlátozza."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Vékony laptop Linux Mint asztallal"
coverCredit: "Fotó: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-hírek, linux, nyílt forráskód, mobil]
date: 2026-06-10 00:15
---

A Mozilla támogatást adott a Firefox Androidra készült változatához a Google Play Integrity API-jához, ami egyes funkciókat korlátozhat az egyedi ROM-ot vagy rootolt telefont használóknál. Az OMG! Ubuntu 2026. június 9-én arról írt, hogy az ellenőrzést a Firefox szerveroldali MI-eszközeihez, például a Smart Window-hoz való hozzáférés szabályozására használják.

## Mi változott

Egy lezárt Mozilla-hibajegy szerint a Firefox Android kódbázisába bekerült egy `lib-integrity-googleplay` nevű könyvtár. Ez Play Integrity tokent kér a Google-tól, amelyet a Firefox továbbít a Mozilla MLPA (Machine Learning Proxy) szerverének.

A token kapuként működik a szervereken futó MI-funkciókhoz. Az OMG! Ubuntu szerint a cél a terhelés korlátozása: így csak a Google által tanúsított eszközökön futó, módosítatlan, Play áruházból telepített Firefox használhatja a Mozilla számítási infrastruktúráját. A Google saját dokumentációja szerint a fejlesztők az API-val ellenőrizhetik, hogy a felhasználói műveletek és kérések a módosítatlan alkalmazásukból érkeznek.

Maga a Smart Window külső MI-modellekre épül. A kérések egy Mozilla-szerveren keresztül jutnak tovább, így minden kérés pénzbe kerül a Mozillának, ami megmagyarázza a visszaélések kiszűrése iránti érdeklődést.

## Kit érint

A változás nem akadályozza meg, hogy a Firefoxot nem tanúsított vagy rootolt eszközökre telepítsék és ott használják. Az OMG! Ubuntu hangsúlyozza, hogy ez nem jelenti azt, hogy a Firefox nem telepíthető vagy nem futtatható rajtuk. Az ilyen eszközök felhasználói azonban esetleg nem érhetik el az összes MI-funkciót.

A Play Integrity arról ismert, hogy az egyedi ROM-ok felhasználóit kizárja a banki alkalmazásokból. Az olyan projektek, mint a GrapheneOS és a LineageOS, amelyek az Android nyílt forráskódjára épülnek, és Google Play szolgáltatások nélkül érkeznek, aggodalmukat fejezték ki a változás miatt.

## Bírálat

Az OMG! Ubuntu szerint a lépés megütközést keltett a szabad és nyílt forrású közösségben. Sokan éppen azért használják a Firefoxot Androidon, mert nyílt, adatvédelemre összpontosító alternatívája a Chrome-nak, és a funkciók Google-tanúsításhoz kötése nehezen fér össze ezzel a képpel. A változás egy olyan év után jön, amelyben a Mozilla új vezetése az egész projekt MI felé fordulását jelentette be, és több szponzorált tartalmat és üzleti integrációt adott a böngészőhöz.

Léteznek más eszköz-hitelesítési API-k is, de az OMG! Ubuntu szerint ugyanolyan szigorúak. Egy másik hibajegyben a Mozilla korábban jelezte, hogy nyitott az alternatívák vizsgálatára.

Az eredeti változtatás a [Mozilla hibakövetőjében](https://bugzilla.mozilla.org/show_bug.cgi?id=2015109) olvasható.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/06/mozilla-firefox-android-google-play-integrity), 2026. június 9.
