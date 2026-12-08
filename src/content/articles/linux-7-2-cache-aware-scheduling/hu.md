---
title: "Gyorsítótár-tudatos ütemezést és gyorsabb ext4-et és Btrfs-t hoz a Linux 7.2"
description: "Több mint 2100 fejlesztő dolgozott rajta, és 13 ezer sornyi i486-emulációs kód került ki belőle."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Vékony laptop Linux Mint asztallal"
coverCredit: "Fotó: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-hírek, linux, kernel]
date: 2026-08-17 02:15
---

Megjelent a Linux 7.2. Az új kernel 2026. augusztus 16-án, vasárnap jelent meg kilenchetes fejlesztési ciklus után, az OMG! Ubuntu még aznap beszámolt róla. Több mint 2100 ember adott hozzá kódot. A legfontosabb változások a gyorsítótárat figyelembe vevő ütemezés, a gyorsabb fájlrendszerek és a régi kód nagytakarítása.

## A szálak maradjanak a gyorsítótáruk közelében

A legtöbbet emlegetett újdonság a gyorsítótár-tudatos ütemezés. A modern AMD és Intel processzorok magjai gyakran több csoportra oszlanak, mindegyiknek saját közös gyorsítótárral. Ha az ütemező egy program szálait ezek között a csoportok között mozgatja, a közös adatoknak oda-vissza kell vándorolniuk, ez az úgynevezett cache bouncing. A Linux 7.2 igyekszik egy folyamat szálait olyan magokon tartani, amelyek ugyanazt a gyorsítótárat használják. Ezt abbahagyja, ha egy folyamat a processzoridő több mint 25 százalékát vagy egy gyorsítótár-tartomány terhelésének több mint egyharmadát használja, így egy leterhelt program nem szorít ki minden mást. A több gyorsítótár-tartományos processzorok nyernek a legtöbbet.

## Gyorsabb tárolás és memória

A fájlrendszerek széles körben gyorsultak. A Btrfs alapból bekapcsolja a nagy foliókat, a közvetlen I/O már nem sorosan fut, ami akár 59 százalékkal gyorsítja az írást. Az új visszaírási korlátok további 15 százalékot adnak a szekvenciális íráshoz. Az ext4 megszünteti a zárolási versengést és a holtpontokat a fast commit funkcióban nagy terhelésnél, és az NVMe meghajtókon az io_uring lekérdezéses kis, véletlenszerű 4K-s olvasások nagyjából 5 százalékkal gyorsabbak. Az exFAT írása az iomapra való átállás után nagy terhelésnél akár 87 százalékkal gyorsabb, az NTFS meghajtó pedig támogatja a Windows szimbolikus linkjeit.

Az MGLRU memória-visszanyerő kód módosításai egy MongoDB teszten akár 30 százalékkal nagyobb áteresztőképességet és kevesebb váratlan memóriahiány miatti leállítást hoztak. A pipe-ok zárolási javítása egyes terheléseknél 6-28 százalékos javulást ad.

## Régi kód kidobva

A kernelből kikerült több mint 13 000 sornyi i486-os processzoremulációs kód, egy 40 éves meghajtó a Hercules grafikus kártyákhoz, az AppleTalk hálózatkezelés, valamint az ISA és PCMCIA ARCnet meghajtók. Egy igazságosabb GPU-ütemezőt az utolsó pillanatban visszavontak, mert egyes AMD videokártyákon lassulást okozott. Az LWN számítása szerint a kiadás commitjainak nagyjából 5 százaléka visel Assisted-by címkét, amely az AI-eszközök használatát jelzi.

## Új hardverek

A hardvertámogatás része az AMD Zen 6 EPYC szerverprocesszorok támogatása, az AMDGPU meghajtó kezdeti HDMI 2.1 FRL támogatása, a 12 hüvelykes Surface Pro, a MediaTek MT7927 Wi-Fi 7 kártyák, a Realtek 10 Gbps-os USB-adapterek, a DualSense Edge kontroller hátsó gombjai és egy, a Valve által beküldött OneXPlayer kézikonzol-meghajtó. Az új USB4STREAM protokoll közvetlen eszközök közötti adatátvitelt tesz lehetővé USB4 és Thunderbolt kábelen.

## Mi jön most

Megnyílt a Linux 7.3 összefésülési ablaka. A Canonical szerint az Ubuntu 26.10 célkernele a Linux 7.2, az Ubuntu 26.04 LTS felhasználói pedig 2027 elején kaphatnak újabb kernelt a hardvertámogatási csomagon keresztül.

Erről írt még a [Phoronix](https://phoronix.com/news/Linux-7.2-Released).

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/08/linux-7-2-cache-aware-scheduling-ext4-btrfs), 2026. augusztus 17.
