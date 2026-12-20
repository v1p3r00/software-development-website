---
title: "A GNOME Beállítások már az alapértelmezett terminál kiválasztását is lehetővé teszi"
description: "A GNOME Beállításokba bekerült a Terminal Intent specifikáció támogatása, így a felhasználó eldöntheti, melyik terminál nyíljon meg."
cover: "/images/library/lib-keyboard-programmer/cover.webp"
coverAlt: "Klasszikus IBM Model M mechanikus billentyűzet"
coverCredit: "Fotó: Wilfredo Rodríguez (Wilfredor) / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:IBM_Model_M_Spanish_layout_Keyboard.jpg"
tags: [it-hírek, linux, nyílt forráskód, gnome]
date: 2026-12-20 07:04
image: /articles/gnome-settings-default-terminal/share-hu.jpg
---

A GNOME asztali környezet vezérlőpultjába, a GNOME Beállításokba bekerült a Terminal Intent specifikáció támogatása. A változtatással a felhasználók kiválaszthatják, melyik terminálemulátort használja a rendszer, amikor terminálos alkalmazást indít, számolt be róla december 19-én a Phoronix, a This Week in GNOME hírlevél 278. számára hivatkozva. Ezzel megszűnik egy régóta fennálló hiányosság az alapértelmezett alkalmazások beállításai között.

## Évek óta hiányzó beállítás

A GNOME régóta lehetővé teszi, hogy a Beállítások, Alkalmazások, Alapértelmezett alkalmazások menüpontban kiválasszuk a webböngészőt, a levelezőprogramot vagy a képnézegetőt. A terminál azonban nem szerepelt a listán. Ahogy az OMG! Ubuntu szeptemberben elmagyarázta, az asztali környezetek jelenleg a .desktop fájlokban deklarált MIME-típusok és URI-sémakezelők alapján keresik az alapértelmezett alkalmazások jelöltjeit. A böngésző jelzi, hogy webes hivatkozásokat kezel, a képnézegető, hogy képfájlokat nyit meg. A terminálemulátorok egyiket sem kezelik, így a beállítási panelnek nem volt mit felsorolnia.

Emiatt aki másik terminált telepített, például a Linuxra elérhető sok külső terminálalkalmazás egyikét, nem tudta egyszerű grafikus módon alapértelmezetté tenni. Ha az alkalmazásrácsról vagy fájlkezelőből parancssoros programot indított, továbbra is az a terminál nyílt meg, amelyet az asztali környezet várt. A felhasználók évek óta kérik a megoldást a GNOME hibakövetőiben és fórumain.

## Hogyan működnek az intentek

Az új megoldás az alkalmazás-intentekre, egy javasolt freedesktop-specifikációra épül. Az OMG! Ubuntu megfogalmazása szerint míg a MIME-típusok adatokat írnak le, a javasolt intentek képességeket deklarálnak. Egy alkalmazás tehát nem azt jelzi, milyen fájltípusokat nyit meg, hanem azt, hogy terminálként tud működni. A beállítási panel így felsorolhatja az összes ilyen képességű alkalmazást, és a felhasználó választhat közülük.

A Phoronix szerint a Terminal Intent specifikáció a Flatpakhoz kapcsolódik, és a GNOME és a KDE fejlesztői is tiszteletben tartják. Ez azért fontos, mert egy közös specifikáció esetén a terminálalkalmazásnak csak egyszer kell deklarálnia a képességét ahhoz, hogy különböző asztali környezetek felismerjék. Ugyanezt a mechanizmust más alkalmazástípusokra is javasolják, például fájlkezelőkre és számológépekre.

A funkciót szeptemberben Ignacy Kuchciński GNOME-fejlesztő villantotta fel először a Mastodonon. Az OMG! Ubuntu akkor azt írta, hogy a GNOME 51-be még nem kerül be, de a jövőre érkező GNOME 52-ben már benne lehet. A portál a hátralévő lépéseket is felsorolta: a specifikációt közzé kell tenni, a GLib-nek meg kell tanulnia olvasni a deklarációkat, az alkalmazások fejlesztőinek pedig fel kell venniük ezeket a programjaikba. A portál szerint a korábbi próbálkozások elakadtak, vagy újragondolást igényeltek.

## Mi következik

Mivel a Beállításokban a változtatás már bekerült a kódba, a lehetőség egy következő GNOME-kiadással juthat el a felhasználókhoz, bár a Phoronix nem nevezett meg verziót. Ahhoz, hogy a választás hasznos legyen, a terminálalkalmazásoknak is deklarálniuk kell az új intentet, így az elérhető terminálok listája attól függ, milyen gyorsan veszik át a fejlesztők. A disztribúciók akkor kapják meg a funkciót, amikor átállnak az azt tartalmazó GNOME-kiadásra.

## Mit jelent ez neked

Ha GNOME-ot használsz, és a disztribúciód alapértelmezett termináljánál jobban szeretsz egy másikat, a Beállításokban ugyanúgy beállíthatod alapértelmezettnek, ahogy a böngészőt. Amíg az új kiadás meg nem érkezik a disztribúciódba, a régi kerülőutak maradnak. A terminálemulátorok fejlesztőinek érdemes felvenniük a Terminal Intent deklarációt, hogy alkalmazásuk a GNOME és a KDE új listájában is megjelenjen.

Forrás: [Phoronix](https://www.phoronix.com/news/GNOME-Settings-Default-Terminal), [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/09/default-terminal-gnome-settings)
