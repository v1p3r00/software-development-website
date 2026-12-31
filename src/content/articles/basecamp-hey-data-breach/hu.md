---
title: "76 000 fiók adataihoz fértek hozzá a Basecamp és a HEY fejlesztőjénél"
description: "A 37signals tévedésből nyilvános kódban tett közzé egy belső kulcsot, amely több mint egy évig elérhető volt. Jelszavak nem kerültek ki."
cover: "/images/library/lib-security-locks/cover.webp"
coverAlt: "Zárnyitó szerszámok készlete"
coverCredit: "Fotó: Lukkojaska / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Rake_Lock_Picks.png"
tags: [it-hírek, security, data-breach]
date: 2026-12-31 07:46
image: /articles/basecamp-hey-data-breach/share-hu.jpg
---

Valaki mintegy 76 000 ügyfélfiók adatait olvasta ki a 37signals rendszeréből, közölte a cég 2026. december 30-án. A 37signals fejleszti a Basecamp projektkezelőt és a HEY levelezőszolgáltatást. Az illető a cég egyik saját belső kulcsát használta, amelyet a 37signals korábban tévedésből nyilvános kódban tett közzé. Az eset a Basecampet, a HEY-t, a Fizzyt és a cég régebbi termékeit érinti.

„Ez a mi hibánk volt, és nagyon sajnáljuk” - írja a cég a közleményében.

## Milyen adatokról van szó

Minden érintett fióknál kiolvasták a tulajdonos nevét és e-mail-címét, a fiók nevét, a csomagot és a megnyitás dátumát. Egyes fiókoknál ennél többet is:

- a számlázási címet, a megújítás dátumát, a számlák keltét és összegét
- a bankkártya típusát, utolsó négy számjegyét és lejáratát
- a számlák fogadására megadott további e-mail-címet és a számlákra kért megjegyzéseket
- azt, hogy mikor használták utoljára a fiókot, és mennyi tárhelyet foglal
- a csapat rövid belső megjegyzését a fiókról

A 37signals szerint a jelszavakhoz, a teljes kártyaszámokhoz és az ügyfelek által a termékekben tárolt tartalmakhoz nem fértek hozzá. A kikerült kártyaadatok terheléshez nem elegendők. A cég nem talált módosítást az ügyfelek fiókjaiban.

## Több mint egy évig volt nyilvános a kulcs

A kulcs több mint egy éven át bárki számára látható volt. A 37signals december 30-án, még a hozzáférés napján letiltotta.

A naplók csak nagyjából egy hónapra nyúlnak vissza. Ezek szerint december 30. előtt senki sem használta a kulcsot a cégen kívül. A régebbi időszakot viszont már nem lehet ellenőrizni, ezért a 37signals nem zárja ki, hogy korábban is történt hozzáférés. Nagyjából egy évről tehát nincs adat.

A cég azóta lecserélte a kulcsot, és szűkítette, honnan használhatók a számlázási rendszer kulcsai. Az adatvédelmi hatóságokat is értesíti.

## Kit értesítenek

A 37signals e-mailt küld az érintett fiókok tulajdonosainak. A levél tárgya nagyjából ennyi: „Kikerültek a Basecamp-fiókod adatai”, természetesen angolul. A HEY egyes korábbi felhasználóihoz ez nem fog eljutni, mert a régi címük már megszűnt. Ők a privacy@37signals.com címen kérdezhetik meg, milyen adatukat érintette az eset.

A fiókokban semmit sem kell módosítani. A cég viszont hamis levelekre figyelmeztet, és hangsúlyozza, hogy e-mailben soha nem kér jelszót vagy kártyaszámot.

## Mit jelent ez a vállalkozásodnak

Ha a céged Basecampet vagy HEY-t használ, számíts hihető csaló levelekre. Aki ismeri a csomagodat, az utolsó számlád összegét és a kártyád utolsó négy számjegyét, meggyőző fizetési felszólítást tud írni. Szólj annak, aki nálatok a számlákat kezeli, és a szolgáltatást mindig a cím beírásával nyisd meg, ne levélben kapott linkről.

A kiváltó okot bármelyik fejlesztőcsapat elkövetheti:

- **Keress kulcsokat a kódodban.** Nézd át titokkereső eszközzel a nyilvános és a privát tárolókat, az előzményeikkel együtt.
- **A kiszivárgott kulcsot azonnal cseréld le.** Kevés, ha törlöd a kódból, mert addigra másolat készülhetett róla.
- **Szűkítsd a kulcsok jogait.** Egy kulcs csak a szükséges adatokat érje el, és csak ismert szerverekről.
- **Őrizd tovább a naplókat.** Itt az egyhavi napló a legfontosabb kérdésre nem adott választ.

Forrás: [37signals](https://37signals.com/notice/2026-12-30), [9to5Mac](https://9to5mac.com/2026/12/30/basecamp-and-hey-maker-discloses-data-breach-affecting-76000-accounts/)
