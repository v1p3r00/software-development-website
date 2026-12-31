---
title: "Ingyenes program kapcsol be letiltott magokat egyes GTX 1650-eseken, egy teszten 2304-ig jutottak"
description: "Az Nvidia 896 CUDA-maggal adja a GTX 1650-et. A tulajdonosok feloldás után 1536 vagy 2304 magról számolnak be, attól függően, melyik chip van a kártyán."
cover: "/images/library/lib-hw-gpu-card/cover.webp"
coverAlt: "Asztali számítógép videokártyája"
coverCredit: "Fotó: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Sapphire-Radeon-HD-5570-Video-Card.jpg"
tags: [it-hírek, hardware, modding]
date: 2026-12-31 07:29
image: /articles/gtx-1650-cuda-unlock-tool/share-hu.jpg
---

Az Nvidia belépő szintű videokártyája, a GeForce GTX 1650 tulajdonosai arról számolnak be, hogy egy ingyenes programmal gyárilag letiltott egységeket kapcsoltak be. A legnagyobb ugrást egy 2026. december 30-án a GitHubon közzétett beszámoló írja le: a kártya 896 helyett 2304 CUDA-maggal működött, ugyanannyival, mint egy RTX 2070. Egy másik tulajdonos 1536 magig jutott. Az eredmények felhasználóktól származnak, a nagyobb feloldásról beszámoló Notebookcheck maga nem próbálta ki.

## Miért különböznek a számok

Az Nvidia háromféle chippel is árulta a GTX 1650-et. Gyárilag mindegyiken 896 mag aktív, maguk a chipek azonban nem egyforma nagyok:

- **TU117:** legfeljebb 1024 mag, mert több nincs is benne
- **TU116:** legfeljebb 1536 mag
- **TU106:** legfeljebb 2304 mag, ugyanez a chip van az RTX 2060-ban és az RTX 2070-ben is

Ez csak részben magyarázza az eltérést. A Wccftech által bemutatott, 1536 magos kártyában is TU106 dolgozik. Ez egy MSI modell, a tulajdonosa Bigmares néven ír a Redditen. A chip teljes feloldását a program december 30-i tesztváltozata hozta el.

## Mit csinál a program

Az NV UEFI Unlocker egy pendrive-ról indul, még az operációs rendszer előtt, és átállítja a chip beállításait. A kártyán nem hagy végleges változást, ezért a műveletet minden újraindítás után meg kell ismételni. Korábban az [AI-számításokra gyakorolt hatása](/hu/articles/nv-uefi-unlocker-rtx-tensor/) miatt írtunk róla, nemrég pedig egy hasonló kísérlet [256 magot adott egy RTX 4080-hoz](/hu/articles/rtx-4080-hidden-cuda-cores/).

A Secure Bootot ki kell kapcsolni, hacsak nem írod alá magad a programot a saját gépedhez. A GitHub-beszámoló szerzőjének később így is sikerült elindítania.

## Mennyivel lesz gyorsabb

A 2304 magos kártya tulajdonosa, a GitHubon ZuzeTt néven szereplő felhasználó egy linuxos gépen mérte ezeket:

- a nyers FP32-számítás 3,24-ről körülbelül 6 TFLOPS-ra nőtt
- egy másik FP32-teszt 32%-kal lett gyorsabb
- egy tenzormagokat használó FP16-teszt 0,41-ről 16,33 TFLOPS-ra ugrott
- egy Blender-jelenet 14%-kal hamarabb készült el

Az első és az utolsó adat közötti különbség sokat elárul. A kártyán továbbra is 4 GB memória van, a fogyasztási kerete pedig 90 W, és valódi munkánál ezek fogják vissza. Játékokat nem próbáltak ki rajta.

A TU116-os változatot az NJ Tech nevű YouTube-csatorna tíz játékban, 1080p felbontásban tesztelte. A Notebookcheck szerint 20-35%-kal magasabb átlagos képkockaszámot mért.

## A kockázatok

Az egységek egy részét azért kapcsolták ki, mert hibás. Ha ezeket bekapcsolod, a gép összeomolhat, vagy rossz eredményt számolhat. ZuzeTt nem tesztelte az alvó módot és a hosszú távú stabilitást, a teljes feloldásról pedig eddig egyetlen kártyánál tudni.

## Mit jelent ez neked

Az ingyenes GPU-Z megmutatja, melyik chip van a GTX 1650-esedben. TU117-tel alig nyerhetsz valamit. TU116-tal vagy TU106-tal érdekes kísérlet lehet egy félretett gépen, de a mindennap használt számítógépeden várd meg a stabil változatot. Használt kártyáért ne fizess többet csak azért, mert az eladó feloldást ígér.

Forrás: [Notebookcheck](https://www.notebookcheck.net/Free-tool-unlocks-all-2-304-CUDA-cores-on-an-Nvidia-GTX-1650-as-many-as-the-RTX-2070-has.1492325.0.html), [GitHub](https://github.com/physicsdolphin/nv-uefi-unlocker/issues/449), [Wccftech](https://wccftech.com/nvidia-gpu-unlocking-craze-continues-gtx-1650-gets-71-more-cuda-cores-rtx-4050-laptop-gpu-doubles-ai-compute-throughput/)
