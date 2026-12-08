---
title: "Csillagokat mutat a sudo jelszó beírásakor az Ubuntu 26.04"
description: "A Canonical a sudo-rs foltozásával véget vet a 40 éves néma bevitelnek."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Vékony laptop Linux Mint asztallal"
coverCredit: "Fotó: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-hírek, linux, disztribúciók, biztonság]
date: 2026-02-27 00:45
---

Az Ubuntu 26.04 LTS minden begépelt karakterért egy csillagot mutat a sudo jelszókérésénél, és ezzel szakít azzal a régi unixos szokással, hogy gépeléskor semmilyen visszajelzés nem jelenik meg. Az OMG! Ubuntu 2026. február 26-án számolt be a változásról. A Canonical a sudo-rs projekt egyik javítását vette át, amely alapértelmezetten bekapcsolja a jelszó-visszajelzést.

## Mi változott

Az Ubuntu a 25.10-es kiadásban cserélte le a klasszikus sudót a sudo-rs-re, az eszköz Rust nyelven újraírt változatára. Az a kiadás még néma jelszókérést használt. A 26.04-ben a sudo jelszókérésénél minden karakter helyén egy csillag jelenik meg a sudoers pwfeedback opciója révén, amely mostantól alapból be van kapcsolva. A klasszikus sudo csomagot, a sudo-ws-t ez nem érinti, az a régi módon működik.

## Miért volt évtizedekig néma a sudo

A visszajelzés teljes elrejtése biztonsági intézkedés volt: aki a felhasználó válla fölött néz, ne tudja megszámolni a leütéseket, és így megbecsülni a jelszó hosszát.

A sudo-rs fejlesztői szerint ennek biztonsági haszna elenyésző, a néma jelszókérés pedig több embert zavar meg, mint amennyinek segít. Az új felhasználók számára a sudo gyakran az első program, amely gépelés közben semmit sem mutat, és sokan azt hiszik, hogy elromlott a billentyűzet. Az OMG! Ubuntu arra is rámutatott, hogy a legtöbb embernél a sudo jelszava megegyezik a bejelentkezési jelszóval, amely a grafikus bejelentkezőképernyőn pöttyökként amúgy is látszik bárki előtt. A lap szerint az Ubuntu fejlesztői egyetértenek a sudo-rs érvelésével.

## Ellenvetések

Nem mindenki örült a változásnak. Egy felhasználó hibajegyet nyitott a Launchpadon, amelyben azt írta, hogy a csillagok megtörik a felhasználónál is régebbi biztonsági gyakorlatot. Az Ubuntu a jegyet "Won't Fix" státuszba tette, vagyis nem változtat. A sudo-rs projekt sem módosított álláspontján, és megjegyezte, hogy Linuxon kevés jelszómező rejt el alapból minden visszajelzést.

## Hogyan lehet kikapcsolni

Aki a néma jelszókérést szereti, visszaállíthatja. A sudo visudo paranccsal kell megnyitni a sudoers fájlt, és hozzáadni a Defaults !pwfeedback sort. Mentés után a sudo gépelés közben ismét semmit sem mutat.

## Mikor érkezik

A változás az Ubuntu 26.04 LTS része, amelynek kódneve Resolute Raccoon, és 2026. április 23-án jelenik meg. Mivel hosszú távú támogatású kiadásról van szó, az új viselkedés a következő években sok frissítő szerverre és asztali gépre eljut, ezért kapott ez a kis változás szokatlanul nagy figyelmet.
Erről írt még: [Launchpad 2142721-es hibajegy](https://bugs.launchpad.net/ubuntu/+source/rust-sudo-rs/+bug/2142721)

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/02/ubuntu-26-04-sudo-password-asterisks), 2026. február 26.
