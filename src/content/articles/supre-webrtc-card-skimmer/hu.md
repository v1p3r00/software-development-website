---
title: "Hat hétig lopta a kártyaadatokat egy kód a Supré webshopjában, több mint 32 000 vásárló lehet érintett"
description: "Az ausztrál divatlánc szerint a kódot eltávolították. Egy külső eszközön át került az oldalra, és november 10-től december 24-ig működött."
cover: "/images/library/lib-security-cctv/cover.webp"
coverAlt: "Térfigyelő kamera egy oszlopon"
coverCredit: "Fotó: Holzklöppel / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Surveillance_camera_in_K%C3%B6nigsdorf.jpg"
tags: [it-hírek, security, ecommerce, card-skimming]
date: 2026-12-27 07:22
image: /articles/supre-webrtc-card-skimmer/share-hu.jpg
---

Az ausztrál Supré divatlánc több mint 32 000 vásárlójának lophatták el a kártyaadatait a cég saját fizetési oldalán. A kártevő kód 2026. november 10. és december 24. között működött, írja a The Hacker News az ABC Newsra hivatkozva. A cég szóvivője szerint azóta eltávolították.

A szám a lehetséges érintetteket jelöli, nem a bizonyított lopásokat.

## Mit látott a vásárló

Az SSBCrack News szerint a kód hamis mezőkkel takarta el a valódi kártyamezőket. A vásárló beírta az adatait, a hamis ablak bezárult, majd megjelent az igazi fizetési űrlap. Legfeljebb az tűnhetett fel, hogy a bolt kétszer kérte ugyanazt.

A támadók ezeket gyűjthették be:

- kártyaszám, lejárati dátum és biztonsági kód
- név, e-mail-cím és telefonszám
- postai cím

A lap szerint semmi sem utal arra, hogy ez a módszer az Apple Payjel, Google Payjel vagy PayPallal fizetőket is érintette volna.

## Egy külső eszközön át jutott be

Az SSBCrack News szerint a Supré oldalát nem közvetlenül törték fel. A kód a SkyGlue-n keresztül érkezett, amely egy másik cég weboldalfigyelő eszköze, és a bolt oldalain futott. A Supré kikapcsolta, és azt közölte, hogy belső és független szakemberek is biztonságosnak találták az oldalt.

A Sansec biztonsági cég és az Ohey kutatói egy KghRtc vagy QuickFetch néven követett csoporthoz kötik a támadást. A Sansec szerint október óta világszerte több tucat kereskedő járt hasonlóan. A The Hacker News szerint a csoport jellemzően nyilvános kódtárakon, akadálymentesítő bővítményeken, hirdetési és elemző szkripteken, valamint hamis Google Tag Manager-tárolókon át jut be.

## Miért volt nehéz észrevenni

A csoport WebRTC-n viszi ki az adatokat, azon a böngészős technológián, amelyet a videóhívások is használnak. Matt Kirkland kutató szerint emiatt a lopott kártyák meg sem jelennek a szokásos webes naplókban.

Aki csak a hagyományos webes kéréseket figyeli, könnyen lemarad róla. Scott Helme kutató és a Sansec december 23-án dokumentálta a Supré esetét, egy nappal azelőtt, hogy a kód eltűnt.

## Az Electrolux is érintett egy másik esetben

Az Electrolux letiltotta az online fizetést ausztrál webhelyein, miután egy másik adatlopó kódot, az RTCGnaw-t találták meg rajtuk. Helme szerint ez körülbelül négy hónapig volt jelen, és szeptember 8-ra mind az öt érintett oldalra felkerült. Köztük van az Electrolux, a Westinghouse és az AEG boltja.

## Mit jelent ez neked

Ha november 10. és december 24. között kártyával fizettél a Supré oldalán, nézd át a számlatörténetedet, és kérdezd meg a bankodat a kártyacseréről. A biztonsági kódot is elvihették, ezért nem érdemes az első gyanús terhelésre várni. Adathalász üzenetekre is számíts, mert az elérhetőségek is kikerülhettek.

Online vásárláskor a digitális tárcával, például az Apple Payjel vagy a Google Payjel nem kell beírnod a kártyaszámot az oldalon. Ha egy bolt kétszer kéri ugyanazt a kártyaadatot, állj meg.

Ha webshopod van, írd össze a fizetési oldalon betöltődő összes külső szkriptet, és vedd ki azt, amelyik a fizetéshez nem kell. Kérdezd meg a fejlesztődet, hogy a megfigyelés a WebRTC-kapcsolatokra is kiterjed-e.

Források: [The Hacker News](https://thehackernews.com/2026/12/webrtc-skimmer-may-have-stolen-32000.html), [SSBCrack News](https://news.ssbcrack.com/hackers-stole-credit-card-details-from-supre-shoppers-for-six-weeks-through-fake-checkout-attack/)
