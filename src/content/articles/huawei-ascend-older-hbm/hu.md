---
title: "Sajtóértesülés: a Huawei figyelmeztette ügyfeleit, hogy a jövőbeli Ascend MI-chipek HBM2E vagy LPDDR5 memóriát kaphatnak"
description: "A HBM3E-hiány miatt a Huawei állítólag jelezte ügyfeleinek, hogy az új Ascend gyorsítók régebbi memóriát kaphatnak, miközben 2027-re 2 millió feletti darabszámmal tervez."
cover: "/images/library/lib-ai-gpu/cover.webp"
coverAlt: "Grafikus processzor egy videokártyán"
coverCredit: "Fotó: Marco123456789~enwiki / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_G94_GPU_9600_GT.jpg"
tags: [it-hírek, hardver, huawei, mi-chipek]
date: 2026-12-19 07:22
image: /articles/huawei-ascend-older-hbm/share-hu.jpg
---

A Huawei arra figyelmeztette ügyfeleit, hogy egyes készülő Ascend MI-gyorsítói régebbi vagy lassabb memóriával, például HBM2-vel, HBM2E-vel vagy akár LPDDR5-tel kerülhetnek piacra, mert nem jut elég a jelenlegi HBM3E generációból. Erről a Reuters 2026. december 18-i jelentése számolt be, a Wccftech összefoglalója szerint. A figyelmeztetés akkor érkezik, amikor a kínai vállalat a hírek szerint nagyjából megduplázná az Ascend-szállításokat, 2027-ben több mint 2 millió darabra. A Huawei nyilvánosan nem erősítette meg az értesülést.

## Egy cél, amelyet a memória nem biztos, hogy kiszolgál

A jelentés szerint a 2027-re szóló, 2 millió feletti darabszámot a beszállítóknak "tervezési iránymutatásként, nem pedig szilárd szállítási előrejelzésként" adták meg. Ez is jól mutatja, mekkora keresletre számít a Huawei azoktól a kínai MI-fejlesztőktől, amelyek az amerikai exportkorlátozások miatt nem vásárolhatják meg az Nvidia legfejlettebb chipjeit.

A szűk keresztmetszet a memória. A modern MI-gyorsítók nagy sávszélességű memóriára (HBM) támaszkodnak, vagyis a processzor mellé helyezett, egymásra rétegzett DRAM-ra, amely elég gyorsan szállítja az adatot a nagy modellek tanításához és futtatásához. Az amerikai szabályok megtiltják a két vezető HBM-gyártónak, az SK Hynixnek és a Samsungnak, hogy HBM-et adjanak el Kínának. Így a Huawei nagyrészt hazai beszállítókra szorul.

A Wccftech a Morgan Stanley becsléseit idézi, amelyek szerint a kínai CXMT memóriagyártó elkezdte a HBM-gyártást, de HBM3E kihozatala 2026 novembere óta 40 százalék körül alakul. Ezen a szinten a CXMT termelése 2027-ben nagyjából 800 ezer gyorsítót tudna kiszolgálni, jóval kevesebbet a 2 milliós célnál.

A chipgyártás a második korlát. Az SMIC, amely a Huawei MI-processzorait gyártja, régebbi DUV litográfiai berendezéseken 7 nm-es osztályú eljárásra van korlátozva. A hírek szerint nagyjából 400 négyzetmilliméteres MI-chipeknél 40 százalék feletti kihozatalt ér el.

## Mit jelentene a régebbi memória

A HBM2-re vagy HBM2E-re való visszalépés stackenként kisebb sávszélességet jelentene, mint a HBM3E. Az okostelefonokban és laptopokban használt LPDDR5 sokkal olcsóbb és könnyebben beszerezhető, de bármelyik HBM-generációnál jóval lassabb. A Wccftech szerint az LPDDR5 elbírja az MI-következtetést, vagyis egy betanított modell futtatását, a nagy nyelvi modellek tanítására azonban kevéssé alkalmas.

## A hiány korábbi jelei

A memóriaszűke nem új keletű. Novemberben a The Information arról írt, a The Next Web összefoglalója szerint, hogy a Huawei egyes ügyfeleinek azt mondta, az Ascend 960DT nagyrészt Samsung és SK Hynix HBM-mel működik majd, és néhány ügyfelet arra kért, hogy maguk szerezzenek be memóriát. Ugyanez a beszámoló HBM Kínába csempészéséről írt álcázott szervercsomagokban, és arról, hogy egy HBM3E egység ára a szürkepiacon körülbelül 4000 dollárra emelkedett. Az SK Hynix közölte, hogy 2020 óta nem szállít a Huaweinek, és mindkét koreai cég azt mondta, betartja az exportszabályokat. A TNW jelezte, hogy ezeket az állításokat nem tudta függetlenül ellenőrizni.

Az Ascend 960DT 2027 első negyedévében várható, a hírek szerint 288 GB HBM-mel és 9,6 TB/s sávszélességgel, az Nvidia B200 ellenfeleként.

## Az ügyfelek is megérzik

A hiány a Huawei legnagyobb vásárlóit is érintheti. A Wccftech szerint a DeepSeek 160 ezer Ascend gyorsítót szeretne egy gigawattos számítási létesítményhez, ami szűkös kínálat mellett 2027-en belül nem biztos, hogy megvalósítható.

## Mit jelent ez a vállalkozásodnak

Azoknak a cégeknek, amelyek kínai hardverre építenek MI-szolgáltatásokat, a jelentés azt üzeni, hogy a 2027-ben elérhető kapacitás kisebb vagy lassabb lehet a bejelentettnél. A vásárlóknak érdemes pontosan ellenőrizniük, milyen memóriakonfigurációt kapnak, mert egy LPDDR5-ös Ascend kártya egészen másként teljesít, mint egy HBM3E-s. A tágabb piac szempontjából az eset azt mutatja, hogy az MI-hardvereknél már inkább a memória, mint a processzor a szűk keresztmetszet, és ez a nyomás mindenki más számára is felhajtja a DRAM-árakat.

Forrás: [Wccftech](https://wccftech.com/huawei-ascend-ai-accelerator-rollout-lpddr5-hbm2-supply-crunch/), [The Next Web](https://thenextweb.com/news/huawei-hbm-smuggling-samsung-sk-hynix-ascend-960dt)
