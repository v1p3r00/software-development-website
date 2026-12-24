---
title: "Egyetlen nap alatt 548 CVE-t adott ki a Linux-kernel projekt, köztük egy 14 éves TUN-hibát"
description: "A csomag 71 százalékkal nagyobb, mint az előző két hét együtt. Támadásról nincs hír, de a megosztott szervereken több régi hibára is figyelni kell."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop képernyője, terminálablakban Linux rendszerfrissítés fut"
coverCredit: "Fotó: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-hírek, linux, security]
date: 2026-12-24 07:28
image: /articles/linux-548-cves-one-day/share-hu.jpg
---

A Linux-kernel projekt egyetlen nap alatt 548 biztonsági azonosítót tett közzé, számolt be róla december 23-án a The Hacker News. Ez nagyjából 71 százalékkal több, mint az előző két hét együttvéve, amikor december 8. és 21. között 320 bejelentés érkezett. A legismertebb tétel a TUN hálózati meghajtó hibája, amely 14 éve van jelen a kernelben.

A szám inkább adminisztrációt jelez, mint veszélyt. A kernel csapata akkor oszt ki CVE-t, amikor a javítás bekerül egy stabil ágba, ezért a dátum a számozás napját mutatja, és nem a hiba felfedezését. A lap által kiemelt négy hiba egyikéhez sem kötöttek támadást.

## A négy fontos hiba

A **CVE-2026-146388** a virtuális hálózati csatolókat létrehozó TUN meghajtóban van. A 2012 szeptemberében megjelent Linux 3.6-ig nyúlik vissza. Ahol a rendszer engedi a szükséges névtereket és virtuális eszközöket, ott egy jogosultság nélküli helyi felhasználó tetszőleges kernelmemóriát olvashat ki. A hibát Juan Agustin Niccolini jelentette, és a javítást is Niccolini írta. A folt november 28-án érkezett be, és december 7-én fogadták el.

A **CVE-2026-146391** rokon hiba a TAP meghajtóban, és még régebbi, a 2.6.34-es kernelig megy vissza. Nehezebb kihasználni, mert a támadónak hálózati rendszergazdai jog kell az eszköz névterében.

A **CVE-2026-157425** az iSCSI-n tárhelyet kínáló linuxos gépeket érinti. Egy be nem jelentkezett kliens a bejelentkezés időzítési hibáját kihasználva összeomlaszthatja a szervert. A hiba a 4.12-es verzió óta létezik.

A **CVE-2026-157519** a perf teljesítménymérő eszközben van. Jogosultság nélküli felhasználók az eseményszámlálókból következtethetnek a kernelmemória tartalmára.

## Melyik verzióban van javítás

A Linux 7.4 mind a négy javítást tartalmazza. A régebbi ágakban az első javított kiadás a 7.3.10, a 6.18.69, a 6.12.123, a 6.6.166 és a 6.1.196. A perf hibájához a 6.6-os és a 6.1-es ágban nem szerepel javított verzió.

Az 5.15-ös és az 5.10-es ág támogatása a kernel.orgon véget ért. Aki még ezeket futtatja, a disztribúció készítőjétől várhat javítást.

A TUN és a TAP hibájával még nem végeztek teljesen. Sasha Levin, a stabil ágak egyik karbantartója további zárolási javítást állított sorba a 6.1-es, 6.6-os, 6.12-es és 6.18-as ághoz, de ez a cikk megjelenéséig nem került be kiadott kernelbe.

Hogy mennyit késhet az utolsó lépés, azt a Debian példája mutatja. Akkor még csak az unstable ágban voltak benne a javítások. A Debian 12 és 13 biztonsági kernele továbbra is sebezhető volt a TUN- és az iSCSI-hibával szemben.

## Megszokottá váltak a nagy csomagok

A The Hacker News csak december 3-án 624 üzenetet számolt össze a kernel bejelentési listáján, a december 7-ig tartó két hétben pedig 2306 CVE-t. A Security Online a december 14. és 20. közötti hétre egy másik, 312 hibát tartalmazó csomagot ismertetett. A lap szerint ebből 90 a hálózati kódot és a hálózati meghajtókat érinti, és 39 közlemény említ MI-alapú kódolási segédet vagy nyelvi modellt.

## Mit jelent ez a vállalkozásodnak

Az 548 tételt senki sem tudja egyenként kiértékelni, és nem is kell. Három lépéssel a kockázat nagy részét kezeled:

- A disztribúciód biztonsági közleményeit kövesd, ne az eredeti kernel verziószámát. Egy régebbi számú disztribúciós kernelben már benne lehet a javítás.
- Az iSCSI-portálokat csak az engedélyezett gépek érjék el, amíg nincs fent a javítás. Ehhez a hibához nem közöltek kerülő megoldást.
- Vedd előre a megosztott szervereket, a konténereket futtató gépeket és minden olyan rendszert, ahol többen futtathatnak kódot. A TUN-hiba itt számít a legtöbbet.

A csomag telepítése önmagában kevés. Az új kernel csak újraindítás után lép életbe, ezért tervezz be karbantartási időt. A `uname -r` paranccsal nézheted meg, valójában melyik verzió fut.

Források: [The Hacker News](https://thehackernews.com/2026/12/548-linux-kernel-cves-land-in-one-day.html), [Security Online](https://securityonline.info/linux-kernel-dec-14-20-2026-312-flaws/)
