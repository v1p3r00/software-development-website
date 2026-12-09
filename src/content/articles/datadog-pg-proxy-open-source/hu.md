---
title: "Nyílt forrású lett a Datadog PG Proxy, amely több ezer Postgres-szerver előtt fut"
description: "A Go nyelvű PG Proxy egy szolgáltatásban végzi a PostgreSQL-kapcsolatok poolingját, az írás-olvasás szerinti routingot és a célpontok kezelését."
cover: "/images/library/lib-hw-server-2/cover.webp"
coverAlt: "Kábelek egy szerver hátoldalán"
coverCredit: "Fotó: Jemimus / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Server_cabling_-_IMG_3460.jpg"
tags: [it-hírek, open-source, felhő, adatbázisok]
date: 2026-12-09 07:14
---

A Datadog nyílt forráskódúvá tette és közzétette a GitHubon a PG Proxyt, azt a PostgreSQL-proxyt és tranzakciószintű kapcsolatkezelőt (connection pooler), amelyet belsőleg használ. A Go nyelven írt eszköz egyetlen szolgáltatásban végzi a kapcsolatok poolingját, a lekérdezések irányítását és a célszerverek kezelését. Az InfoQ december 6-i beszámolója szerint a Datadog több ezer PostgreSQL-szerver és több száz logikai klaszter előtt futtatja a PG Proxyt.

## Miért építette meg a Datadog

A PG Proxy előtt a Datadog alkalmazásai közvetlen kapcsolatokon és három különálló eszközön keresztül érték el a PostgreSQL-t: a PgBouncer végezte a poolingot, a HAProxy a terheléselosztást és a forgalom átterelését, az Envoy pedig a szolgáltatásfelderítést és az állapotellenőrzést. Mindegyiknek saját konfigurációja, metrikái és skálázási beállításai voltak. Az adatbázis-migrációk különösen nehezek voltak, mert a DNS-rekordokat, a proxybeállításokat és az alkalmazások végpontjait egyszerre kellett módosítani.

A PG Proxy ezeket a feladatokat egyetlen hozzáférési rétegbe vonja össze. Az üzemeltetők központilag módosíthatják a háttérszervereket, miközben a kliensek ugyanazt a proxyvégpontot és adatbázisnevet használják. Egy migráció során így az olvasási forgalom egy része már az írási átállás előtt átkerülhet az új klaszterre.

## Hogyan működik

A proxy tranzakciós poolingot használ, vagyis sok, hosszan élő kliensmunkamenet osztozik kevesebb háttérkapcsolaton. A nevesített előkészített utasítások (prepared statements) akkor is működnek, ha a kliens másik háttérkapcsolatra kerül: a pooler nyilvántartja minden kliens utasításait, és azon a kapcsolaton készíti elő őket, amelyik a következő tranzakciót kiszolgálja. Amikor a Datadog belekezdett a projektbe, a PgBouncer még nem támogatta a protokollszintű nevesített előkészített utasításokat tranzakciós módban.

Dinamikus routing esetén a csak olvasó tranzakciók replikákra mehetnek, az írók pedig az elsődleges szerveren maradnak. A kliensek kapcsolatonként, egy indítási opcióval kérhetik ezt. A zároló olvasások és a legtöbb függvényhívás továbbra is az elsődleges szerverre kerül.

A PgBouncerrel ellentétben, amely egyszálú folyamatként fut, minden PG Proxy-példány több processzormagot is használhat. A Datadog szerint a proxy processzormagonként másodpercenként több mint 1000 üzenetet kezel, naponta több mint 200 millió hitelesítést végez, több mint 600 ezer nyitott kliens-kapcsolatot tart fenn, és havonta mintegy 4 billió üzenetet továbbít. Ezek a Datadog saját adatai, független mérések még nem jelentek meg.

## Mi maradt ki

Néhány belső elem zárt marad. A Datadog szolgáltatásai a PostgreSQL jelszómezőjében küldött JWT-vel hitelesítenek a proxynál, ez a JWT-rendszer azonban nem része a kiadásnak. A nyílt forrású változat helyette bővítési pontokat ad a hitelesítéshez és a nyomkövetéshez. A nyomkövetés a protokollkezelést és a lekérdezések továbbítását fedi le, és a Datadog saját telemetriáján vagy az OpenTelemetryn keresztül kapcsolódhat az alkalmazások nyomaihoz. A belső terheléscsökkentés és a Database Monitoring kapcsolódási pontjai szintén hiányoznak a nyilvános verzióból.

Az első felhasználói kérdések jelzik a hiányokat. Egy fejlesztő az X-en azt kérdezte, támogatja-e a proxy a libpq 17 ALPN-es közvetlen TLS-kapcsolatait. A Datadog fejlesztői fiókja azt válaszolta, hogy ezt ma még nem kezeli, és GitHub-hibajegy nyitását javasolta.

## Mit jelent ez a vállalkozásodnak

A sok PostgreSQL-klasztert üzemeltető cégek gyakran egyszerre tartják karban a PgBouncert, a HAProxyt és a szolgáltatásfelderítést, és ennek árát minden migrációnál megfizetik. A PG Proxy egyetlen, több magon skálázódó komponenst kínál előkészített utasítás-támogatással, amelyet a Datadog nagy méretben tesztelt. Mielőtt egy működő PgBouncer-környezetet lecserélnének, a csapatoknak érdemes ellenőrizniük a tárhelyen a licencet, megtervezniük a saját hitelesítési bővítményüket, és saját terheléses teszteket futtatniuk.

Forrás: [InfoQ](https://www.infoq.com/news/2026/12/datadog-pg-proxy/), [GitHub: DataDog/pg-proxy](https://github.com/DataDog/pg-proxy)
