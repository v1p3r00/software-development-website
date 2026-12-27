---
title: "A Linux 7.5-be bekerültek a beépített QUIC alapjai, és bővül a Wi-Fi 8 támogatása"
description: "A Linux 7.5 hálózati frissítése lerakja a kernelbe épített QUIC alapjait. A programok ezt még nem használhatják, a socketes rész bírálata most is tart."
cover: "/images/library/lib-network-router/cover.webp"
coverAlt: "Wi-Fi router külső antennákkal"
coverCredit: "Fotó: Dinkun Chen / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:ASUS_Wi-Fi_ROUTER_TUF_6500.jpg"
tags: [it-hírek, linux, networking, linux-kernel]
date: 2026-12-27 07:08
image: /articles/linux-7-5-quic-wifi-8/share-hu.jpg
---

Beolvasztották a Linux 7.5 hálózati frissítését, benne a kernelbe épített QUIC első elemeivel és a Wi-Fi 8 további előkészítésével. A változásokat december 23-án foglalta össze a Phoronix. Az a rész még hiányzik, amellyel a hétköznapi programok a kernelen keresztül nyithatnának QUIC-kapcsolatot. Ezt jelenleg is bírálják.

A QUIC egy szállítási protokoll, amelyet a TCP-nél kisebb késleltetésre terveztek, és alapból titkosított. Erre épül a HTTP/3, a web fő protokolljának legújabb változata.

## Miért jó, ha a kernelben van

Ha a QUIC a kernel része, a kernel más elemei is közvetlenül használhatják. A Phoronix az SMB és az NFS fájlmegosztást említi példaként, a most beolvasztott kód pedig a hálózati tárolást és a fájlrendszereket célozza.

További várt előny, hogy kevesebbet kell váltani a programok és a kernel között, ritkábban kell adatot másolni a memóriában, és később a titkosítást hardver is átveheti. Ezek a projekt céljai, sebességmérést a cikkek nem közölnek.

A kernelen kívül is van érdeklődés. A népszerű Samba fájlmegosztó kliens- és szerveroldali támogatáson dolgozik, a cURL pedig a HTTP/3-hoz építi be a kerneles megoldást.

## Újabb lépések a Wi-Fi 8 felé

Több vezeték nélküli módosítás a Wi-Fi 8-at készíti elő. A kód UHR néven hivatkozik rá, ami az Ultra High Reliability, vagyis az igen nagy megbízhatóság rövidítése. Megkezdődött annak a kidolgozása is, hogy az eszközök simábban váltsanak a hozzáférési pontok között.

- A Qualcomm ath12k meghajtója kezdeti támogatást kap a QCN9575-höz.
- Az Intel iwlwifi meghajtójába újabb UHR-alapok kerültek.
- A Realtek rtw89 meghajtója a 6 GHz-es sávban is működhet hozzáférési pontként.
- Támogatott lett a Broadcom BCM4388, amely az Apple Silicon gépekhez kell.

## Gyorsabb alagutak és kis gépek

Az IP-alagutak forgalma mostantól használhatja a BIG TCP-t. Ez nagyobb csomagokban kezeli az adatot, így nő az áteresztőképesség. Alagutakat főleg adatközpontokban és felhős hálózatokban használnak.

A Raspberry Pi 4 kezeli a jumbo frame-eket, vagyis a szokásosnál nagyobb Ethernet-kereteket. Ez nagy fájlok helyi másolásánál segíthet, ha a hálózat többi eszköze is ismeri őket. Támogatást kapott a Realtek RTL8251B is, amely 5 Gbps-os vezetékes kapcsolatra való.

## Mi következik

A Phoronix február vége körülre várja a stabil Linux 7.5-öt. A QUIC socketes részének előbb át kell mennie a bírálaton, és erre a cikkek nem adnak dátumot.

## Mit jelent ez a vállalkozásodnak

A szervereiden ma semmit sem kell átállítanod. A HTTP/3-at már kínáló webszerverek saját szoftverükben futtatják a QUIC-et, ehhez nem kell az új kernel.

Akkor érdemes követned a fejlesztést, ha Samba- vagy NFS-fájlszervert üzemeltetsz, főleg ha a kollégák az irodán kívülről is csatlakoznak. Egyszerűbb lehet a titkosított fájlmegosztás, ha a kernel és a Samba is elkészül. Addig legfeljebb tesztgépre való.

Források: [Phoronix](https://www.phoronix.com/news/Linux-7.5-Networking), [Phoronix (QUIC)](https://www.phoronix.com/news/Linux-7.5-Networking-QUIC)
