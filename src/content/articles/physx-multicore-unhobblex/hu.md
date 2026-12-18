---
title: "Nyílt forráskódú eszköz osztja szét a régi PhysX-et akár 32 processzorszálra klasszikus PC-s játékokban"
description: "A GitHubon megjelent UnhobbleX úgy módosítja a régi PhysX-et, hogy a Batman: Arkham City vagy a Borderlands 2 fizikája több magon fusson."
cover: "/images/library/lib-hw-gpu-card/cover.webp"
coverAlt: "Asztali számítógép videokártyája"
coverCredit: "Fotó: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Sapphire-Radeon-HD-5570-Video-Card.jpg"
tags: [it-hírek, modding, gaming, physx]
date: 2026-12-18 07:07
image: /articles/physx-multicore-unhobblex/share-hu.jpg
---

Egy „villevu" néven ismert független fejlesztő kiadta az UnhobbleX nevű nyílt forráskódú eszközt, amellyel a régi PhysX-es játékok fizikai számításai egy helyett sok processzormagon futnak. A Wccftech 2026. december 17-i beszámolója szerint a program a támogatott régi PhysX futtatókörnyezeteket módosítja, és a számításokat akár 32 processzorszálra osztja szét. Az eszköz ingyen letölthető a projekt GitHub-oldaláról, a fejlesztő szerint még fejlesztés alatt áll.

## Az egymagos szűk keresztmetszet

A PhysX az NVIDIA fizikai motorja. A 2000-es évek végén és a 2010-es évek elején sok játék használta extra effektekhez, például törmelékhez, ruhaanyagokhoz, füsthöz és részecskékhez. Ezeket NVIDIA videokártyákra tervezték. Ha a játékosnak nem volt támogatott NVIDIA kártyája, vagy kikapcsolta a GPU-s PhysX-et, a munka a processzorra került. A cikk szerint ez a régi CPU-s út egyetlen szálon fut, és elavult x87 lebegőpontos utasításokat használ, így egy sokmagos modern processzor is csak egy magot használ a fizikára. Ennek az eredménye gyakran hirtelen képkockaszám-zuhanás, amint robbanás vagy törmelék tölti meg a képernyőt.

A téma az utóbbi időben előtérbe került. Az NVIDIA a Blackwell-alapú GeForce RTX 50-es sorozattal megszüntette a 32 bites CUDA támogatását, így ezeken a kártyákon a régebbi, 32 bites PhysX-es játékok elvesztették a GPU-gyorsítást. A legújabb NVIDIA kártyák tulajdonosai, valamint az AMD Radeon és az Intel Arc felhasználói vagy a lassú CPU-s úttal maradtak, vagy egy második, régebbi NVIDIA kártyát kellett beszerelniük csak a fizikához.

## Mit változtat az UnhobbleX

Az eszköz két üzemmódot kínál. Az alap többszálú mód megtartja az eredeti fizikai effekteket, csak a munka ütemezésén változtat. A kísérleti UnhobbleX+ mód játékonkénti optimalizálásokat is bekapcsol, ami tovább gyorsíthat, de ronthat a látvány pontosságán.

A fejlesztő szerint a többszálú CPU-s mód bizonyos helyzetekben még a GPU-gyorsított PhysX-et is megelőzheti, mert a videokártya ilyenkor teljes egészében a megjelenítéssel foglalkozhat. A cikkben nincs részletes mérési táblázat. A nyitókép egy lövöldözős jelenetet mutat, amely az eredeti PhysX-szel 15, az UnhobbleX-szel 200 képkocka/másodperccel fut. A tesztgépben AMD Ryzen 7 3700X processzor és GeForce RTX 3090 volt, a PhysX a processzoron futott. A Wccftech megjegyzi, hogy a 3700X 2019-es processzor, ezért egyelőre nem világos, hogyan skálázódik az eszköz a mai CPU-kon.

## Támogatott játékok

A jelenlegi lista: Borderlands 2, Metro 2033, Metro: Last Light, Batman: Arkham Asylum, Batman: Arkham City, Mafia II Classic, a Mafia II nyilvános demója, Mirror's Edge és a Cryostasis techdemója. A Metro Redux kiadásokat nem támogatja. A Borderlands 2, a Batman: Arkham City és a Metro 2033 a GPU-s PhysX effektek legismertebb bemutatói közé tartozik.

## Fogadtatás

A projektet az r/pcgaming subredditen is megosztották „Fixing the single core problem in PhysX" címmel. Mivel az eszköz teljesen a processzoron fut, főleg azoknak lehet érdekes, akik nem NVIDIA hardvert használnak, és eddig nem tudták simán futtatni a teljes effektkészletet.

## Mit jelent ez neked

Ha megvan valamelyik támogatott játék, és többmagos processzorod van, az UnhobbleX-szel bekapcsolhatod a PhysX effekteket a szokásos lassulás nélkül, bármilyen videokártyád is legyen. Közösségi, még készülő projektről van szó, ezért számíts hibákra, ments el az eredeti játékfájlokat, és telepítés előtt nézd meg a GitHubon az aktuális játéklistát.

Forrás: [Wccftech](https://wccftech.com/developer-fixes-nvidia-physxs-longstanding-single-core-cpu-bottleneck-delivering-performance-that-can-even-surpass-gpu-accelerated-physx/), [UnhobbleX a GitHubon](https://github.com/villevu/UnhobbleX)
