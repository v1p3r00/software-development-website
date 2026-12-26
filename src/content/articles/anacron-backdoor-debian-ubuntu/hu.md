---
title: "Egyéves hátsó ajtót talált a Google az Anacronban, a Debian és az Ubuntu 26.10 is érintett"
description: "Az Anacron 2.3-46 és 2.3-53 közötti verzióiban rejtett kód futtathat rootként egy támadói fájlt. A Debian a 2.3-53.1-ben kivette. Mutatjuk, mit ellenőrizz."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Vékony laptop Linux Mint asztallal"
coverCredit: "Fotó: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-hírek, security, linux]
date: 2026-12-26 07:49
image: /articles/anacron-backdoor-debian-ubuntu/share-hu.jpg
---

A Google biztonsági csapata hátsó ajtót talált az Anacronban. Ez egy kis linuxos program, amely az időzített feladatokat futtatja olyan gépeken, amelyek nincsenek állandóan bekapcsolva. A rejtett kód 2025 decemberében került a Debian csomagjába, és nagyjából egy évig ott maradt. A Google munkatársa, Charlie Schaezlein az oss-security levelezőlistán jelentette be, december 23-i keltezésű üzenetben.

A hiba azonosítója CVE-2026-159651, súlyossága 7,0 a 10-es skálán. A Debian eltávolította a kódot, és kiadta a 2.3-53.1-es verziót. Az Ubuntu december 25-én tette közzé a javítását.

## Mely verziók érintettek

Schaezlein levele szerint a Debian csomagjainak átvizsgálása közben bukkantak rá a hátsó ajtóra, amely az Anacron 2.3-46 és 2.3-53 közötti verzióiban van benne.

A The Hacker News szerint az Ubuntu kiadásai közül a 26.10 tartalmazza, 2.3-50ubuntu1 csomagverzióval. Matthew Garrett biztonsági fejlesztő azt írja, hogy a kód a Debian Testingbe is eljutott, és valószínűleg más, Debianra épülő rendszerekbe is. A megjelent ellenőrzési útmutatók a Kali Linuxot is az átnézendő rendszerek közé sorolják, az Ubuntu hosszú támogatású (LTS) kiadásait viszont nem tartják érintettnek.

## Mit csinál a hátsó ajtó

A rejtett kód egy pontosan meghatározott méretű fájlra vár az ideiglenes mappában, és a fájl ujjlenyomatát összeveti egy, a programban tárolt értékkel. Ha egyeznek, rootként futtatja a fájlt, vagyis azzal a fiókkal, amely a teljes rendszer felett rendelkezik.

Az ellenőrzésen egyetlen konkrét fájl megy át, és a támadói oldalon kívül senki sem tudja, mi van benne. A Google feltételezése szerint egy kis betöltő, amely további kódot futtatna. Garrett úgy írja le a hibát, hogy azzal egy már helyi hozzáféréssel rendelkező támadó szerezhet magasabb jogokat. A jelek szerint a gépet nem nyitja meg közvetlenül az internet felől.

Nincs nyilvános bizonyíték arra, hogy a hátsó ajtót használták is. Azt sem tudni, ki áll mögötte. Lukasz Olejnik kutató az X-en azt írta, hogy senki sem tudja, ki tette be, és azt sem, hogy éltek-e vele.

## Hogyan került be

A kód 2025. december 16-án érkezett, egy hibajavítás részeként. A hibát körülbelül egy hónappal korábban ugyanaz jelentette be, aki a javítást írta. A módosításnak elvileg az Anacron fájljainak ellenőrzését kellett volna bevezetnie. Garrett megjegyzi, hogy a befogadás előtt más is átnézte, és szerinte nem ésszerű a csomag karbantartóját hibáztatni.

Az eset az XZ Utils 2024 márciusában felfedezett hátsó ajtaját idézi. Garrett fontos különbséget lát. Ezúttal a kód a nyilvános forráskódtárban volt, ezért az XZ után bevezetett védelmek nem fogták volna meg. Kipróbálta azt is, hogy a módosítást odaadja egy középkategóriás AI-modellnek, és az gyanúsnak jelölte.

## Mit tegyél most

- Nézd meg a telepített verziót a `dpkg -l anacron` paranccsal. Ha nem talál ilyen csomagot, az a gép nem érintett.
- Ha a verzió 2.3-46 és 2.3-53 közötti, telepítsd a disztribúciód frissítéseit, majd ellenőrizd újra. A javított verzió Debianon a 2.3-53.1, Ubuntu 26.10-en a 2.3-50ubuntu1.1.
- Ha még nincs frissítés, fontold meg a csomag eltávolítását, de előbb nézd meg, mely időzített feladatok épülnek rá.
- A közösen használt gépekkel kezdd, ahol több ember vagy szolgáltatás is létrehozhat fájlokat.

Salvatore Bonaccorso, a Debian karbantartója megerősítette a lépést. Közlése szerint továbbra sem tudni, mi lett volna a futtatott kód, de a bevitt módosítást visszavonták.

## Mit jelent ez a vállalkozásodnak

Az Anacron jellemzően asztali gépeken és laptopokon fut, ezért a fejlesztői gépeket nézd meg először. A Debian tesztkiadását futtató tesztszervereket és buildgépeket is érdemes ellenőrizni. Ha minden gépről van naprakész csomaglistád, ez néhány perces munka.

A frissítés bezárja a rést, de azt nem mutatja meg, hogy korábban kihasználta-e valaki. Az érzékeny hozzáféréssel rendelkező gépeken nézd át a legutóbbi belépéseket és az időzített feladatokat is.

Források: [oss-security](https://www.openwall.com/lists/oss-security/2026/12/24/12), [The Hacker News](https://thehackernews.com/2026/12/google-uncovers-linux-backdoor-hidden.html), [Matthew Garrett](https://codon.org.uk/~mjg59/blog/p/anacron-was-backdoored-what-now/), [Nacionale](https://www.nacionale.com/en/articles/is-ubuntu-affected-anacron-backdoor-cve-2026-159651-debian-kali-how-to-check), [Computing for Geeks](https://computingforgeeks.com/anacron-backdoor-debian-check-fix/), [Ubuntu USN-9926-1](https://ubuntu.com/security/notices/USN-9926-1)
