---
title: "Törölt GitHub-hozzászólások 6144 darab Nvidia B300-as GPU-ból álló Baidu-klaszterre utalnak"
description: "A PaddlePaddle hibajegyeiben egy 768 csomópontos „B30Z” klaszter szerepelt, amely a Blackwell Ultrához köthető. A szöveget törölték, a GitHub előzményei megőrizték."
cover: "/images/library/lib-ai-gpu-2/cover.webp"
coverAlt: "Kábelekkel összekötött GPU-s számítási csomópontok"
coverCredit: "Fotó: ChrisDag / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Tesla_NVIDIA_GPU_cluster_(3707257190).jpg"
tags: [it-hírek, hardver, nvidia, mesterséges intelligencia]
date: 2026-12-13 07:42
image: /articles/baidu-b300-cluster-github-leak/share-hu.jpg
---

Egy hétköznapi hibajelentés a Baidu nyílt forráskódú PaddlePaddle keretrendszerének GitHub-tárolóiban arra utal, hogy a kínai technológiai cég Nvidia Blackwell Ultra B300 kategóriájú GPU-kból álló klaszteren tanítja MI-modelljeit. A Wccftech szombaton, december 12-én megjelent cikke szerint a hozzászólók egy „768 csomópontos B30Z” klaszterre hivatkoztak, ami 6144 gyorsítót jelentene. Az utalásokat perceken belül eltávolították, a GitHub nyilvános szerkesztési előzményei azonban megőrizték őket.

A cikk megjelenésekor sem a Baidu, sem az Nvidia nem reagált.

## Hogyan került elő a klaszter

A szál egy Baidu-mérnökkel kezdődik, aki egy 64 GPU-s köteg ismétlődő összeomlásait próbálta elhárítani az ERNIE-5.5-Omni-Flash modell tanítása közben. A GitHubon zajló beszélgetésben az egyik közreműködő egy nagyobb rendszert is említett, „768 csomópontos B30Z” klaszterként.

A „B30Z” önmagában belső kódnévnek tűnik. Más pull requestekben viszont az sm_103 CUDA-fordítási cél mellett szerepelt, amely a 10.3-as Compute Capabilitynek felel meg. A Wccftech szerint az Nvidia dokumentációja az sm_103-at kizárólag a Blackwell Ultra GPU-khoz, konkrétan a B300-hoz és a GB300-hoz köti.

A Wccftech számítása szerint csomópontonként nyolc GPU-val 768 csomópont 6144 darab B300 kategóriájú gyorsítót jelent.

A szövegrészeket egymástól három percen belül törölték a GitHub-szálakból. A szerkesztés azonban nem tüntette el az eredeti szöveget, amely látható maradt az előzményekben. Ezekben olyan szerverhosztnevek is szerepeltek, amelyek a „tjdm” karaktersort tartalmazták. Az X-en többen azt feltételezték, hogy ez egy kínai, tiencsini adatközpontra utalhat.

## Mit bizonyítanak a naplók, és mit nem

A Wccftech óvatosan kezeli a bizonyítékokat. A B30Z-re és az sm_103-ra tett ismételt hivatkozások azt mutatják, hogy a Baidu szoftverét Blackwell Ultra hardverre optimalizálják és fordítják, és hogy a cég nagy, több csomópontos klasztereken dolgozik csúcskategóriás modellek tanításán. A gyors takarítás arra utal, hogy a kiszivárgás véletlen volt.

A naplók viszont nem bizonyítják, hogy a Baidu 6144 ilyen chip tulajdonosa, sem azt, hogy ezek Kínában vannak. Kínai cégek délkelet-ázsiai vagy közel-keleti felhőszolgáltatóktól bérelt számítási kapacitáson keresztül is hozzáférhetnek a korlátozott Nvidia-hardverhez. A „tjdm” és Tiencsin közötti kapcsolat csak közvetett. A klaszter pontos mérete, tulajdonosa és jogi megfelelősége nem ismert.

## Exportkorlátozások a háttérben

A hír a fejlett chipekhez való hozzáférésről szóló hosszú vita közepén érkezik. Az Egyesült Államok korlátozza az Nvidia csúcskategóriás adatközponti GPU-inak Kínába irányuló exportját, és a harmadik országokon át vezető utakat is igyekszik lezárni. A Wccftech hivatkozott cikke Szingapúrt, Brazíliát, Indonéziát, Malajziát és Thaiföldet említi.

Közben a kínai chipipar is erősödik. A Wccftech beszámolók alapján azt írja, hogy a Huawei az első olyan éve felé tart, amelyben bevétele eléri az 1000 milliárd jüant, nagyjából 140 milliárd dollárt, főként az Ascend MI-chipek iránti kereslet miatt. Az Ascend-szállítások 2026-ban állítólag átlépték az egymillió darabot, és a beszámolók szerint ma már a kínálat, nem a kereslet a Huawei fő szűk keresztmetszete.

A cikk szerzője a Baidu-szivárgást egy kettős stratégia jelének látja: a kínai MI-cégek a geopolitikai kockázat csökkentésére építik a hazai hardvert, miközben a versenyképesség megőrzéséhez minden elérhető Nvidia-kapacitást kihasználnak.

## Mit jelent ez a vállalkozásodnak

A fejlesztőcsapatok számára az eset arról szól, mennyi mindent elárulhatnak a nyilvános tárolók. A hibajegyekben szereplő fordítási célok, hosztnevek és klaszterméretek olyan infrastruktúra-részleteket fedhetnek fel, amelyeket egy cég soha nem hozna nyilvánosságra.

- A nyilvános tárolók hibajegyeit és pull requestjeit kezeld nyilvános dokumentumként.
- Egy GitHub-hozzászólás szerkesztése vagy törlése nem tünteti el a korábbi változatot az előzményekből.
- A belső hosztneveket és hardveres kódneveket vedd fel a titokkereső eszközök vagy a nyílt forráskódú hozzájárulások ellenőrzési szabályai közé.

Forrás: [Wccftech](https://wccftech.com/a-routine-baidu-bug-report-just-exposed-its-hidden-stash-of-6144-nvidia-b300-gpus-scrubbed-within-3-minutes-but-still-caught/)
