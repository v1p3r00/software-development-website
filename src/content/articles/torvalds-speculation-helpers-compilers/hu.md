---
title: "Torvalds napokkal a Linux 7.4 előtt javította új Spectre-segédfüggvényeit, és a fordítókat hibáztatja"
description: "A Metánál dolgozó Alexei Starovoitov által talált hiba miatt Linus Torvalds explicit xor utasítást tett a kernel új spekulációs segédfüggvényeibe. A javítás nagyjából kilenc sor."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop képernyője, terminálablakban Linux rendszerfrissítés fut"
coverCredit: "Fotó: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-hírek, linux, biztonság, kernel]
date: 2026-12-21 07:12
image: /articles/torvalds-speculation-helpers-compilers/share-hu.jpg
---

Linus Torvalds az utolsó pillanatban módosította a Linux-kernel új, spekulatív végrehajtást kordában tartó segédfüggvényeit, nem sokkal a Linux 7.4 tervezett megjelenése előtt, számolt be róla szombaton, december 19-én a Phoronix. A segédfüggvények, amelyeket maga Torvalds adott hozzá az előző héten, kevésbé voltak védettek, mint tervezték. Torvalds a commitban „inkompetens fordítókra” mutatott, amelyek „igazán ostoba dolgokat” csinálnak.

A segédfüggvények célja, hogy a processzor ne hajtson végre spekulatívan kódot a rossz ágon, a támadó által befolyásolt értékekkel. Ez a Spectre 1-es változataként ismert hibaosztály. Torvalds december elején vezette be őket, hogy a kernelfejlesztők egyszerűbben írhassanak ilyen spekuláció ellen védett kódot. Más lapok akkor arról írtak, hogy a lehetséges Spectre-mintákról érkező automatizált, nagy nyelvi modellek által generált hibajelentések áradata is közrejátszott.

## Mi romlott el

A hibát Alexei Starovoitov, a Meta mérnöke, a kernel BPF-alrendszerének egyik fő fejlesztője találta. A Phoronix szerint ha NULL értéket adnak át az egyik segédfüggvénynek, az spekulatív nullát eredményezhet. Egyszerűbben: ha a fordító már fordításkor látja, hogy egy bemenet nulla, úgy optimalizálhatja a kódot, hogy eltűnik az az adatfüggőség, amelyre a segédfüggvény épít, és elvész a spekuláció elleni védelem.

Torvalds javítása ezt kényszeríti ki. Ha a fordító fordításkor tudja, hogy a bemenet nulla, a segédfüggvény most explicit xor utasítást illeszt be, így a hardver továbbra is látja a spekulációt blokkoló függőséget. Torvalds a commitüzenetben azt írja, hogy a változtatás nagyjából kilenc sort ad a kódhoz, és érezhetően nem rontja a kódgenerálást. Egy clanggel készült buildben a `net/socket.c` fájlban még egy regiszterkimentéssel kevesebb is lett.

Megjegyzi azt is, hogy az arm64-nek nem kellene ez a javítás. Ennek ellenére bírálja a clangot, amiért rosszul kezeli a több bemenetű inline assemblyt, még az `rZ` megkötés használatakor is.

## Második javítás és a kiadás

A Phoronix később frissítette a cikket: Torvalds egy újabb javítást is beolvasztott, amely egy további hibát javít ugyanebben a kódban. Mindkét változtatás a 7.4-es ciklus utolsó napjaiban került be, amikor Torvalds általában csak kis, egyértelműen szükséges javításokat fogad el. A Linux 7.4 megjelenését vasárnapra, december 20-ra várták, ha nem jön közbe utolsó pillanatos probléma.

Az eset jól mutatja, mennyire törékeny a Spectre elleni védelem. A C-ben biztonságosnak látszó kód elveszítheti a védelmét, amint egy optimalizáló fordító ismertnek vél egy értéket, és az ilyen hibákat nehéz észrevenni a generált gépi kód elolvasása nélkül.

## Mit jelent ez a vállalkozásodnak

- A kernel Spectre v1 elleni védelme egyaránt érinti a szervereket, a felhős gépeket és az asztali gépeket. Olyan Linux 7.4-es buildre érdemes átállni, amely mindkét késői javítást tartalmazza, nem korai kiadásjelöltre.
- Akik saját kernelfoltokat vagy fán kívüli modulokat tartanak karban, nézzék meg az új segédfüggvényeket, mert valószínűleg ezek lesznek a spekuláció ellen védett kernelkód írásának szokásos eszközei.
- A csak forráskód-olvasásra épülő biztonsági átvizsgálás elszalaszthatja a fordító okozta problémákat. Érzékeny kódnál a generált assemblyt is érdemes ellenőrizni.

Forrás: [Phoronix](https://www.phoronix.com/news/Torvalds-Fixes-Speculative-Help), [Phoronix az eredeti segédfüggvényekről](https://www.phoronix.com/news/Linux-ternary-nospec), [Torvalds commitja a git.kernel.org-on](https://git.kernel.org/pub/scm/linux/kernel/git/torvalds/linux.git/commit/?id=a7074f67f842e58e67310f62c9c6cf7f575798ec)
