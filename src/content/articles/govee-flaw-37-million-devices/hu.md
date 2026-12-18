---
title: "Egy hiba a Govee alkalmazásában 37 millió okosotthon-eszközt tett volna irányíthatóvá"
description: "Egy magát véletlen hekkernek nevező kutató bármely Govee-ügyfél fiókjába bekerülhetett, vízforralót kapcsolt be és lakcímeket látott. A Govee három nap alatt javított."
cover: "/images/library/lib-network-router/cover.webp"
coverAlt: "Wi-Fi router külső antennákkal"
coverCredit: "Fotó: Dinkun Chen / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:ASUS_Wi-Fi_ROUTER_TUF_6500.jpg"
tags: [it-hírek, biztonság, kütyük, okosotthon]
date: 2026-12-18 07:24
image: /articles/govee-flaw-37-million-devices/share-hu.jpg
---

A Govee okosotthon-alkalmazásának egy biztonsági hibája lehetővé tette, hogy valaki átvegye az irányítást más ügyfelek eszközei felett. A hibát megtaláló kutató szerint a Govee mind a 37 millió eszközét elérhette volna világszerte. Sammy Azdoufal, aki "véletlen hekkernek" és etikus kutatónak nevezi magát, jelentette a hibát a Govee-nak. A cég három napon belül megszüntette a probléma gyökerét, írta 2026. december 17-én a 9to5Mac a The Verge vizsgálatára hivatkozva.

## Hogyan működött

Azdoufal szerint "trivially easy" volt, vagyis gyerekjáték hozzáadnia magát bármely ügyfél Govee-fiókjához. Úgy fogalmazott, hogy akár egy 14 éves gyerek is meg tudta volna csinálni. A hozzáadás után az ügyfél eszközeit irányíthatta, és ki is zárhatta volna a felhasználókat a saját fiókjukból.

A hiba helyadatokat is kiszivárogtatott. A Govee a felhasználók földrajzi szélességét és hosszúságát gyűjti, hogy kiszámítsa a napkelte és a napnyugta idejét a világítási időzítésekhez. Azdoufal rájött, hogy ezeket a koordinátákat a Govee felhőjén keresztül le tudja kérdezni, ami megmutatja, hol lakik az ügyfél.

A megjelent cikkek ennél több technikai részletet nem közölnek.

## Bemutatók

A hatás szemléltetésére Azdoufal a The Verge egyik munkatársával dolgozott, aki Govee-termékeket használ. Nála:

- kiírta az "I See You" feliratot a kültéri Govee-lámpáival,
- lekapcsolta a kültéri világítását,
- bekapcsolt egy üres Govee elektromos vízforralót,
- elindította a kerti locsolót egy Govee Smart Water Timer segítségével,
- a felhőadatokból megtalálta a lakóhelyét.

A vízforraló példája mutatja, hogy az okosotthon-hibák nem csak az adatvédelemről szólnak. Egy üresen működő vízforraló vagy egy nyitva hagyott vízszelep fizikai kárt is okozhat.

## Nem az első eset

Azdoufal egy korábbi esetről is ismert. Amikor PS5-ös kontrollerrel akarta irányítani a saját robotporszívóját, nagyjából 7000, mások tulajdonában lévő robotporszívóhoz kapott hozzáférést.

## A Govee válasza

A Govee szerint három nap alatt kijavította a hiba gyökerét, kilenc nap alatt pedig a problémák többségét. A cég szerint semmi nem utal arra, hogy más is kihasználta volna a hibát. Elismeri ugyanakkor, hogy az összes fennmaradó problémát csak a jövő év első negyedévének végéig javítja ki. Hibavadász-jutalomról a cikkek nem írnak.

## Mit jelent ez a vállalkozásodnak

- **A fogyasztói IoT üzleti kockázat.** Irodákban, üzletekben és kiadó lakásokban gyakran fogyasztói fiókokon futnak az okoslámpák, konnektorok és vízforralók, kevés felügyelettel. Egy fiókátvétel fizikai eszközöket is érinthet.
- **A helyadat érzékeny.** A kényelmi funkciókhoz tárolt koordináták, például a napkeltéhez igazított időzítés, lakcímet árulhatnak el, ha a felhős API kiszivárogtatja őket.
- **Kérdezd meg a javítási időket.** A Govee-nak a következő negyedév végéig kell a teljes javításhoz. Aki ilyen eszközöket telepít, tudja, milyen gyorsan javít a gyártó.
- **Elkülönítés és felülvizsgálat.** Az okoseszközök legyenek külön hálózaton, és rendszeresen nézd át, kinek van hozzájuk hozzáférése.

## Mit jelent ez neked

A Govee szerint a hiba gyökere már javítva van. A tulajdonosoknak mégis érdemes átnézni, kinek van hozzáférése a Govee-fiókodhoz, és eltávolítani a már nem használt eszközöket.

Forrás: [9to5Mac](https://9to5mac.com/2026/12/17/accidental-hacker-took-over-govee-devices-could-have-controlled-37m-of-them/)
