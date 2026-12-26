---
title: "Karácsonykor megjelent a Ruby 4.1, éles használatra kész az új fordítója"
description: "A ZJIT kilépett a tesztfázisból, a párhuzamos Ractorok jóval gyorsabbak, a memóriaigény csökkent. Néhány régebbi kódot a frissítés előtt módosítani kell."
cover: "/images/library/lib-keyboard-programmer-2/cover.webp"
coverAlt: "Programozáshoz használt osztott, ergonomikus billentyűzet"
coverCredit: "Fotó: Trougnouf / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Split_keyboard_(IMG_20210503_145935).jpg"
tags: [it-hírek, programming, ruby]
date: 2026-12-26 07:34
image: /articles/ruby-4-1-released/share-hu.jpg
---

December 25-én, a nyelv hagyományához híven karácsonykor jelent meg a Ruby 4.1.0. A fejlesztők szerint az új ZJIT fordító ebben a verzióban már éles használatra kész. A saját tesztjükben a párhuzamos feldolgozás is sokat gyorsult, az egyik Rails-mérésben pedig kevesebb memória kell.

## Új fordító, amely még nem mindenben gyorsabb

A ZJIT futás közben fordítja gépi kódra a program gyakran használt részeit. A Rubyban már meglévő YJIT újabb alternatívája.

A kiadási közlemény szerint december 22-én a ZJIT 49 mérésből 30-ban megelőzte a YJIT-et. A valódi alkalmazásokhoz legközelebb álló 16 tesztben viszont átlagosan még körülbelül 3 százalékkal lassabb volt. A Code With Rails blog hozzáteszi, hogy a teljes sebességet is később éri el: a Shopify Storefront Renderer nevű rendszerén 35-45 perc alatt, míg a YJIT-nek ehhez 5-10 perc kell.

A ZJIT-et külön be kell kapcsolni a `--zjit` kapcsolóval. Rails-alkalmazásban a YJIT-et érdemes kikapcsolni, és a ZJIT-et egy inicializáló fájlban engedélyezni.

## Ractorok és memória

A Ractor a Ruby megoldása arra, hogy a kód több processzormagon, párhuzamosan fusson. Mostantól mindegyik a saját memóriáját takarítja, így kevesebbet kell egymásra várniuk. A hivatalos, 16 munkafolyamatos tesztben 8,27 másodpercről 0,96-ra csökkent az idő, ez 8,6-szoros gyorsulás. A Ractor továbbra is kísérleti, bár az erre utaló figyelmeztetés már nem jelenik meg.

A railsbench tesztben a Ruby 4.1 96 MB memóriát használ, 16 százalékkal kevesebbet, mint a 4.0.

## Apróbb újdonságok a nyelvben

- az `AbstractMethodError` új hiba azokhoz a metódusokhoz, amelyeket az alosztálynak kell megírnia
- a `Module#descendants` felsorolja az adott osztály vagy modul összes leszármazottját
- az `autoload_relative` az aktuális fájlhoz képest megadott fájlt tölt be, amikor szükség van rá
- a metódusok paraméterlistájának végén is állhat vessző
- az `ENV.fetch_values` több környezeti változót olvas be egyszerre, és hibát jelez, ha valamelyik hiányzik

## Mi romolhat el

- a `Symbol#to_s` már befagyasztott szöveget ad vissza, így hibára fut az a kód, amely módosítaná
- minden reguláris kifejezés objektuma be van fagyasztva
- megszűnt az `ObjectSpace._id2ref`
- a `prism`, a `tsort` és a `win32-registry` Bundler használatakor kötelezően a Gemfile-ba kerül
- a `net-ftp` és a `net-pop` már nem része a Rubynak, külön kell telepíteni

A Code With Rails egy kevésbé látványos változásra is figyelmeztet. Átneveztek néhány memóriakezelést hangoló környezeti változót, például a `RUBY_GC_HEAP_INIT_SLOTS` nevűt, a régi neveket pedig a Ruby szó nélkül figyelmen kívül hagyja.

## Mit jelent ez a vállalkozásodnak

Ha a weboldalad vagy a belső rendszered Ruby on Railsre épül, nem kell az ünnepek alatt frissítened. Tervezd januárra, és előbb nézd meg, hogy a használt gemek támogatják-e a 4.1-et.

A Code With Rails azt javasolja, hogy a mostani verzión futtasd le a teszteket a `RUBYOPT="-W:deprecated"` beállítással, javítsd ki a figyelmeztetéseket, ellenőrizd a memóriabeállításokat, és csak azután válts. A jelenlegi fordítót eleinte tartsd meg, a ZJIT-et pedig külön lépésben próbáld ki. Így tudni fogod, melyik változás miatt lett más a sebesség vagy a memóriahasználat.

Források: [ruby-lang.org](https://www.ruby-lang.org/en/news/2026/12/25/ruby-4-1-0-released/), [Code With Rails](https://codewithrails.com/blog/ruby-4-1-whats-new/), [Nithin Bekal](https://nithinbekal.com/posts/ruby-4-1/)
