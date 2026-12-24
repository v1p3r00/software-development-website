---
title: "DNSSEC-hiba: a BIND, a Knot és a PowerDNS hitelesnek jelölt hamis válaszokat"
description: "A DNSSEC-szabványok közti rés miatt négy elterjedt DNS-feloldót lehetett megtéveszteni. A javítás július 22. óta elérhető, de nem jutott el mindenhová."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Switchbe dugott hálózati kábelek"
coverCredit: "Fotó: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-hírek, security, dns]
date: 2026-12-24 07:29
image: /articles/dnssec-resolver-forged-answers/share-hu.jpg
---

A DNSSEC-szabványok egyik hézaga miatt a támadók elérhették, hogy elterjedt DNS-feloldók hamis címet adjanak vissza, és azt hitelesnek jelöljék. A részleteket december 22-én tette közzé a Palo Alto Networks Unit 42 nevű csapata, amely a Purdue Egyetem, a dallasi Texasi Egyetem és az irvine-i Kaliforniai Egyetem kutatóival dolgozott együtt. A hiba a BIND, a Knot Resolver, a PowerDNS Recursor és az Unbound szoftvert érintette. Mind a négy projekt kiadta a javítást július 22-én, így most az a kérdés, ki telepítette már.

## Mi volt a gond

A DNS a domainneveket fordítja IP-címekre. A DNSSEC digitális aláírásokkal egészíti ki, hogy a feloldó ellenőrizhesse a válasz valódiságát. Ha az ellenőrzés sikeres, a feloldó bekapcsolja az AD (Authenticated Data) jelzést.

A támadáshoz elég egy saját, DNSSEC-kel aláírt domain. Nem kell hozzá forgalmat lehallgatni, kulcsot lopni vagy rosszul beállított szervert keresni. A támadó zónájából származó aláírás úgy mehetett át az ellenőrzésen, mintha az eggyel feljebb lévő szülőzóna helyettesítő (wildcard) rekordjára vonatkozna.

A másik összetevő egy gyorsítótárazási funkció, amely újra felhasználja az arról szóló bizonyítékokat, hogy egy név nem létezik. Ezzel lekérdezéseket takarít meg, és mind a négy termékben alapból be van kapcsolva. A kutatók példájában két lekérdezés készíti elő a gyorsítótárat. A harmadikra a feloldó már a támadó által választott címet adja vissza egy olyan névhez, amely a szülőzónában nem is létezik, és közben egyetlen másik szervert sem kérdez meg.

## Hol vannak a támadás határai

A bemutatott módszer csak azoknál a szülőzónáknál működik, amelyek NSEC típusú rekorddal igazolják egy név hiányát. Az NSEC3 típus kívül esik a támadási útvonalon. Egy szeptember 9-i felmérésben 1438 legfelső szintű domainből 51 adta vissza a támadáshoz szükséges bizonyítékot, 1309 (91 százalék) pedig NSEC3-at használt.

Május 1-jén, még a javítások előtt 62 618 nyílt, DNSSEC-et ellenőrző feloldót vizsgáltak meg. Közülük 3742, vagyis nagyjából 6 százalék használta a szóban forgó gyorsítótárazást. Azt nem próbálták ki, hogy ezek a szerverek valóban megtéveszthetők-e.

Az Unbound jobban állta a sarat. Az alaptámadást hibaüzenettel megállította, bár egy változat nála is hamis választ eredményezett, igaz, AD jelzés nélkül. A Technitium és a Hickory DNS nem adott hamis választ.

A BIND-ot fejlesztő ISC júliusban azt közölte, hogy nem tud aktív kihasználásról. A The Hacker News sem számol be támadásról.

## Javított verziók

- BIND 9: 9.20.26, 9.21.24 és 9.20.26-S1 (CVE-2026-11721). A 9.18-as ág a 9.18.50-ig bezárólag szintén érintett, javított kiadást ehhez az ághoz nem neveztek meg.
- Unbound: 1.25.2 (CVE-2026-44690).
- PowerDNS Recursor: 5.2.12, 5.3.9 és 5.4.4 (CVE-2026-52688).
- Knot Resolver: 5.7.7 és 6.4.1. Ez a javítás nem kapott CVE-számot, ezért a CVE-listákra épülő riasztások nem jelzik.

Az ISC és a PowerDNS egyaránt 7,5 pontosra értékelte a hibát a 10-es skálán. Az ISC nem ismer kerülő megoldást.

## Maga a szabvány is változhat

A csapat úgy bukkant rá a hibára, hogy formális modellt épített a DNSSEC dokumentumaiból. A javasolt módosítás szerint egy aláírás csak az aláíró zónán belüli nevekre lenne érvényes. A tervezet egyelőre egyéni beadvány az internetes szabványokat gondozó IETF-nél.

Ugyanez az elemzés két további hibát is feltárt, amelyek miatt létező nevek tűnhetnek nem létezőnek. A Unit 42 szerint a fejlesztők ezeket tervezési kompromisszumnak tartják, vagy a meglévő dokumentációra hivatkoznak.

## Mit jelent ez a vállalkozásodnak

Ha saját feloldót üzemeltetsz, nézd meg még ma a verzióját. Ne bízz abban, hogy a disztribúció már elintézte. A The Hacker News szerint a Debian 12 Unbound- és PowerDNS Recursor-csomagja továbbra is sebezhetőként szerepel, az utóbbit a Debian már nem is frissíti. A Debian 13-hoz mindkettőből van javított csomag.

A DNSSEC-ellenőrzést hagyd bekapcsolva, a kutatók is ezt tanácsolják. Knot Resolver esetén kézzel vesd össze a verziószámot. Ha a DNS-t szolgáltató kezeli nálad, kérdezd meg, melyik feloldót használja, és mikor frissítette utoljára.

Források: [The Hacker News](https://thehackernews.com/2026/12/dnssec-flaw-let-attackers-trick-major.html), [Unit 42](https://unit42.paloaltonetworks.com/dnssec-insights-acm-ccs-2026/)
