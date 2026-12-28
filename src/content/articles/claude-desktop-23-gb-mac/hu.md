---
title: "23,6 GB-ot foglalt a Claude Desktop egy Macen, ebből csak 318 MB volt valódi munka"
description: "A hely nagy részét a Cowork funkcióhoz letöltött linuxos virtuális gép viszi el. Rossz fájl törlésével a munkameneteid is elveszhetnek, előbb ezt nézd meg."
cover: "/images/library/lib-hw-ssd-2/cover.webp"
coverAlt: "NVMe SSD meghajtó"
coverCredit: "Fotó: Jacek Halicki / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:2017_Dysk_SSD_Plextor_M8Pe(Y)_256GB.jpg"
tags: [it-hírek, software, ai]
date: 2026-12-28 07:26
image: /articles/claude-desktop-23-gb-mac/share-hu.jpg
---

Giorgio Natili fejlesztő megnézte, mit tárol az Anthropic Claude Desktop alkalmazása egy Macen, és körülbelül 23,6 GB adatot talált. Ebből nagyjából 318 MB, mintegy 1655 fájl volt a tényleges munka: szkriptek, elemzések, PDF-ek és prezentációk. A vizsgálatról az InfoQ írt december 27-én.

A legnagyobb tétel egy virtuális gép. Körülbelül 19 GB-ot foglal, és egy Ubuntu 22.04-es Linux van rajta. Az alkalmazás előre letölti a Coworkhöz, ahhoz a módhoz, amelyben a Claude kódot futtathat és fájlokkal dolgozhat.

## Mire megy el a hely

Minden egy mappában van, ez a `~/Library/Application Support/Claude`. Az InfoQ szerint a fő részei:

- `vm_bundles`: 19 GB, maga a virtuális gép
- `local-agent-mode-sessions`: 1,8 GB, a munkamenetek adatai
- `Partitions`: 1,1 GB, böngészőjellegű adatok
- `Cache`: 867 MB, illetve `Code Cache`: 256 MB
- `claude-code`: 617 MB, programfájlok

Az alkalmazás a Chromiumra épül, ugyanarra az alapra, mint a Chrome böngésző. Innen vannak a gyorsítótár-mappák.

## Óvatosan a törléssel

A virtuális géphez két, egyenként 10 GB-os lemezkép tartozik, és nagyon eltérően viselkednek.

A `rootfs.img` a rendszert tartalmazza. Ha törlöd, az alkalmazás újra létrehozza. A vizsgálatban az új fájl még nagyobb is lett, 7,4 helyett körülbelül 9,8 GB, vagyis ezzel semmit sem nyertek.

A `sessiondata.img` a munkameneteid tartalmát őrzi. A törlése tényleg végleg felszabadít nagyjából 10 GB-ot, de amit előtte nem mentettél ki, az elveszik. Natili azt javasolja, hogy először exportáld az eredményeket és a beállításokat. A lemezképet egy kis Python-programmal olvasta ki, az eredmény egy fájlarchívum és egy 661 KB-os szöveges összefoglaló lett.

## Régi panasz

A felhasználók hónapok óta jelzik, hogy túl nagy ez a mappa. A lilting.ch útmutatója ugyanezt a virtuális gépet körülbelül 10 GB-osnak írja le, és egy 21,47 GB-os esetet is említ. Azt írja, hogy a fájlok akkor is megjelennek, ha sosem használod a Coworköt, és törlés után percekkel vagy órákkal később visszatérnek.

Az útmutató idézi Felix Rieseberget, az Anthropic mérnökét is, aki a Hacker Newson magyarázta el a döntést. A teljes virtuális gép erősebben elszigeteli a Claude által futtatott kódot, mint egy konténer, és a nem műszaki felhasználóknak kevesebb engedélykérést kell jóváhagyniuk. Rieseberg is elismerte, hogy ez valódi kompromisszum. Az útmutató a 2026. márciusi állapotot írja le, és nem említ hivatalos kikapcsolási lehetőséget. A mostani vizsgálatról nem találtunk céges közleményt.

## A vizsgálat korlátai

A számok egyetlen gépről származnak, nálad mások lehetnek. Az InfoQ hozzáteszi, hogy a takarítás után megjelent szabad hely nagy része abból jött, hogy a macOS törölte a saját cserefájljait és pillanatképeit. A munkamenetek adatai ráadásul az eszközhöz és a szervezethez kötődnek, így nem vándorolnak át automatikusan a fiókoddal egy új Macre.

## Mit jelent ez a vállalkozásodnak

Egy 256 GB-os laptopon a 23,6 GB a teljes tárhely nagyjából 9%-a. Ha több kollégád is használja az alkalmazást, nézd meg ezt a mappát, mielőtt nagyobb meghajtót vennél vagy más programra gyanakodnál.

Adatvédelmi oldala is van a dolognak. A munkamenetek ügyfelek dokumentumait is tartalmazhatják, és ezek a gépen maradnak, olyan helyen, ahová kevesen néznek be. Vedd fel a mappát az ellenőrzőlistádra, amikor gépet adsz át, adsz el vagy törölsz. Azt is döntsd el, kell-e a mentéseidbe, mert 19 GB pótolható rendszerfájl minden teljes mentést lassít.

Források: [InfoQ](https://www.infoq.com/news/2026/12/claude-local-machine/), [lilting.ch](https://lilting.ch/en/articles/claude-code-cowork-vm-macos)
