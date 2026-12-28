---
title: "Nyílt forráskódú lett az Infire, a Cloudflare Rustban írt AI-motorja"
description: "A Cloudflare saját tesztjében az Infire megelőzte az SGLangot, a cég mégsem tervez vele új modelleket futtatni. A kód Apache 2.0 licenccel elérhető."
cover: "/images/library/lib-hw-server/cover.webp"
coverAlt: "Blade szerverek egy rackben"
coverCredit: "Fotó: devopstom / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Viglen_blade_servers.jpg"
tags: [it-hírek, programming, ai]
date: 2026-12-28 07:10
image: /articles/cloudflare-infire-open-source/share-hu.jpg
---

A Cloudflare közzétette az Infire forráskódját. Ez a cég Rust nyelven írt motorja, amely nagy nyelvi modelleket futtat. Sven Sauleau bejelentése 2026. december 11-én jelent meg a cég blogján, az InfoQ december 26-án számolt be róla. A szokatlan rész a hozzá fűzött üzenet: a Cloudflare jelenleg nem tervezi, hogy új modelleket futtasson az Infire-rel.

## Mit csinál egy ilyen motor

Az úgynevezett következtetőmotor az AI-modell és a videokártyák között dolgozik. Betölti a modellt, csoportosítja a beérkező kéréseket, és darabonként előállítja a választ. Ezen múlik, hány felhasználót tud kiszolgálni egyetlen drága GPU.

A Cloudflare a Workers AI nevű szolgáltatásához írta az Infire-t, amely a cég saját adatközpontjaiban futtat modelleket. A cél a kártyák jobb kihasználása és az olcsóbb válasz volt. Az első támogatott modell a Llama 3.1 8B volt, ezt követte a Llama 4, a Kimi K2.5 és a Kimi K2.7 Code.

## A tesztben gyors, a funkciókban lemaradt

A Kimi K2.7 Code modellel végzett tesztben a Cloudflare legfeljebb körülbelül 44 százalékkal gyorsabb prefillt és mintegy 14 százalékkal gyorsabb decode-ot mért, mint a népszerű, nyílt forráskódú SGLang 0.5.18-cal. A prefill az a szakasz, amikor a modell elolvassa a kérdést, a decode pedig az, amikor a választ írja. A gépekben egyenként nyolc Nvidia H200 kártya volt, a mérés elszigetelt környezetben zajlott. Ezek a cég saját eredményei, független megerősítést nem találtunk.

A sebesség azonban nem döntötte el a kérdést. Az újabb modellek és funkciók támogatásában az Infire egy generációval a többi motor mögött jár. Minden új modell külön munka, a lépéstartás pedig drága. A Cloudflare ezért kutatási projektként és mintamegvalósításként kínálja, és nem tartja éles használatra késznek.

## Külön gép olvas és külön gép ír

Más fejlesztőknek valószínűleg a szétválasztott felépítés a leghasznosabb. Az Infire három részként is futhat: egy útválasztó, egy prefill- és egy decode-szerver. A két szakasz másképp terheli a videokártyát, ezért mindkettő saját gépeket és beállításokat kap. A köztes adatok RDMA-n, vagyis gyors, közvetlen kapcsolaton jutnak át, a nyílt forráskódú Mooncake projekt segítségével.

A Cloudflare szerint, miután a Workers AI ilyen szétválasztott kiszolgálásra váltott, nagyjából harmadára esett az egy tokenre jutó idő a 90. percentilisen, vagyis annál az értéknél, amely alatt tízből kilenc mérés marad.

## Mi kell a kipróbálásához

- A kód a GitHubon van, Apache 2.0 licenccel, amely az üzleti felhasználást is megengedi.
- Rust fejlesztőeszközök, Nvidia-driver és legalább 13.0-s CUDA toolkit szükséges.
- Van OpenAI-kompatibilis HTTP-felülete és Python-felülete is.
- A szerverekbe nincs beépített beléptetés, ezért a Cloudflare szerint magánhálózaton kell tartani őket.

## Mit jelent ez a vállalkozásodnak

Ha saját szerveren futtatnál nyelvi modellt, az Infire-ből tanulni érdemes, szolgáltatást építeni rá nem. Ezt a készítői is így látják. Éles használatra olyan motort nézz először, amely gyorsan támogatja az új modelleket, például az SGLangot vagy a vLLM-et. A Cloudflare is ezeket említi olyan projektként, amelyekre épít.

A házon belüli fejlesztésekről is tanulságos a történet. Egy Cloudflare méretű cég írt egy modellhez gyorsabb motort, és így is nehéznek találta tartani a lépést a nyílt forráskódú projektekkel. Mielőtt egy elterjedt komponens helyett sajátot rendelsz, az első verzió mellett számold bele az éves karbantartást is. Az egyedi fejlesztés ott térül meg, ahol az igényeid tényleg eltérnek a többiekétől.

Források: [Cloudflare](https://blog.cloudflare.com/open-sourcing-infire), [InfoQ](https://www.infoq.com/news/2026/12/cloudflare-infire-rust-inference/)
