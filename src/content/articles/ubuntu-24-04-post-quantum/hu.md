---
title: "Kvantumbiztos titkosítás érkezik az Ubuntu 24.04 LTS-re, a Canonical tesztelésre kiadta az első PPA-t"
description: "Az új teszt-PPA az OpenSSL 3.5-öt hozza ML-KEM, ML-DSA és SLH-DSA algoritmusokkal az Ubuntu 24.04 LTS-re. Fél éven belül az OpenSSH 10 és a GnuTLS is jön."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Vékony laptop Linux Mint asztallal"
coverCredit: "Fotó: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-hírek, linux, ubuntu, kriptográfia]
date: 2026-12-13 07:28
image: /articles/ubuntu-24-04-post-quantum/share-hu.jpg
---

A Canonical megkezdte a poszt-kvantum kriptográfia (PQC) bevezetését az Ubuntu 24.04 LTS „Noble Numbat” kiadásba. Egy korai, tesztelésre szánt előzetes már elérhető személyes csomagarchívumként (PPA), jelentette be a cég az Ubuntu Discourse fórumán, amiről szombaton a Phoronix is beszámolt. Az első csomag az OpenSSL 3.5 egy változata a NIST által szabványosított kvantumbiztos algoritmusokkal.

Az Ubuntu 26.04 LTS már eleve poszt-kvantum támogatással érkezett. Az új kezdeményezés az előző hosszú távú kiadás nagy felhasználói bázisát célozza, amelyet sok szerveren és vállalati rendszeren még évekig futtatni fognak.

## Mi van a PPA-ban

Az archívum neve `ppa:canonical-foundations/noble-pq`, a Canonical Foundations Team tartja karban. Egyelőre az OpenSSL 3.5-öt és néhány kompatibilitási csomagfrissítést tartalmaz.

Az OpenSSL 3.5 a NIST kvantumbiztos algoritmusait hozza: kulcscseréhez az ML-KEM-et, digitális aláíráshoz az ML-DSA-t és az SLH-DSA-t. TLS 1.3 kapcsolatoknál alapértelmezetten bekapcsolja és előnyben részesíti az X25519MLKEM768 hibrid kulcscsere-csoportot a klasszikus X25519 mellett. A hibrid csoportok egy hagyományos és egy kvantumbiztos algoritmust kombinálnak, így a kapcsolat akkor is védett marad, ha később az egyiket feltörik. A SecP256r1MLKEM768 és a SecP384r1MLKEM1024 is támogatott.

A telepítés a megszokott három lépés: a PPA hozzáadása az `add-apt-repository` paranccsal, majd `apt update` és `apt upgrade`. A Canonical „korai, nyílt tesztelési előzetesnek” nevezi a kiadást, és arra kéri a felhasználókat, hogy előbb nem éles rendszereken próbálják ki, a hibákat pedig a Discourse-szálban vagy a Launchpadon jelezzék.

## Az ütemterv

A Canonical a következő hat hónapban az OpenSSH 10-et és a leancrypto-támogatású GnuTLS-t is felveszi a PPA-ba. Más kriptográfiai könyvtárak, például a Nettle és a libsodium frissítése is szóba került, de ennek terjedelméről még nem döntöttek.

A hosszabb távú cél az általános elérhetőség a Noble kiadáson, előbb a noble-backports tárolón keresztül, később pedig stabil kiadási frissítésként (SRU) a fő archívumban. Hasonló teszt-PPA készül az Ubuntu 22.04 LTS „Jammy Jellyfish” kiadáshoz is.

## Miért éppen most

A Canonical a kormányzati ajánlásokra hivatkozik, amelyek a mielőbbi átállást sürgetik, köztük az amerikai NSA egy friss figyelmeztetésére, amely azonnali váltást szorgalmaz. A fő aggodalom a „most begyűjtöd, később visszafejted” típusú támadás: a támadók ma rögzítik a titkosított forgalmat, és tárolják, amíg egy elég erős kvantumszámítógép fel nem töri a klasszikus kulcscserét. Az évekig bizalmasan kezelendő adatok tehát már most ki vannak téve ennek a kockázatnak.

A kulcscsere hibrid kvantumbiztos algoritmusokra állítása kezeli ezt a fenyegetést anélkül, hogy meg kellene várni az összes tanúsítvány- és aláírási rendszer átalakítását.

## Mit jelent ez a vállalkozásodnak

Az Ubuntu 24.04 LTS-t futtató cégek most már a teljes operációs rendszer frissítése nélkül kezdhetik meg a kvantumbiztos TLS tesztelését. Az ésszerű első lépés egy tesztkörnyezet: telepítsd a PPA-t, ellenőrizd, hogy a belső szolgáltatások, terheléselosztók, monitorozó ügynökök és régebbi kliensek továbbra is rendben felépítik-e a TLS-kapcsolatot, és figyelj a nagyobb kézfogási üzenetekre, amelyek megzavarhatnak egyes hálózati eszközöket. Mérd fel, mely rendszerek kezelnek hosszú életű bizalmas adatot, mert ezeknek a legfontosabb a korai átállás. Az éles rendszerek maradjanak a szokásos archívumon, amíg a csomagok be nem kerülnek a backports tárolóba vagy SRU-ként, és számolj az OpenSSH 10 érkezésével a következő hónapokban.

Forrás: [Phoronix](https://www.phoronix.com/news/Ubuntu-24.04-LTS-PQC-Preview), [Ubuntu Discourse](https://discourse.ubuntu.com/t/early-preview-post-quantum-cryptography-ppa-for-ubuntu-24-04-lts-noble/93084)
