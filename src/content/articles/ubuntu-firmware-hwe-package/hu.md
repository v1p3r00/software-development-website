---
title: "Külön firmware-csomagot tervez az Ubuntu az újabb kernelekhez"
description: "A linux-firmware-hwe megakadályozná, hogy az új firmware elrontsa a régebbi GA kernelt használó gépeket."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Vékony laptop Linux Mint asztallal"
coverCredit: "Fotó: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-hírek, linux, disztribúciók, kernel]
date: 2026-10-28 01:15
---

Az Ubuntu továbblép azzal a tervvel, hogy külön firmware-csomagot kapjanak a hardvertámogatási (HWE) kernelek. Az új `linux-firmware-hwe` csomag azt akadályozza meg, hogy az újabb kernelekhez szánt firmware-frissítések elrontsák az LTS-kiadás eredeti kernelét futtató gépeket. Az OMG! Ubuntu 2026. október 27-én számolt be a haladásról.

## A probléma

Minden Ubuntu LTS-kiadás egy általánosan elérhető (GA) kernellel jelenik meg. A következő években a Canonical újabb HWE kerneleket is kínál, hogy az LTS-kiadás az új hardvereket is támogassa. Ezekhez gyakran újabb firmware kell, vagyis azok a kis bináris programok, amelyek a videókártyákban, a Wi-Fi-chipekben és más eszközökben futnak. Eddig mindenkinek egyetlen `linux-firmware` csomag volt.

Ez gondot okozott az Ubuntu 24.04 LTS-en. A Linux 7.0-s HWE kernelhez visszaportolt firmware legalább két AMD-s hibát okozott azoknál, akik a 6.9-es GA kernelen maradtak. Juerg Haefliger, a Canonical mérnöke egy levelezőlistás bejegyzésben úgy foglalta össze a kockázatot, hogy a firmware-gyártók általában nem tesztelik a régi kernel és az új firmware párosát.

## A javaslat

Haefliger 2026. szeptember 11-én küldte el a tervet az ubuntu-devel levelezőlistára. A HWE kernelek egy új `linux-firmware-hwe` csomagtól függenek majd, amely az összes firmware-alcsomag HWE-változatát behúzza. A csak GA kernelt futtató rendszerek megtartják a szokásos firmware-készletet. A bejegyzés szerint ez megelőzi a hibákat a csak GA kernelt használóknál. A Canonical támogatási idejük alatt mindkét készlethez célzott javításokat ad.

Van egy korlát. A két firmware-csomag közül egyszerre csak az egyik telepíthető. Ha egy gépen GA és HWE kernel is van, minden kernel a HWE firmware-t tölti be, így a GA kernel indításakor továbbra is lehetnek firmware-gondok. Ezt a kernelenként külön firmware-könyvtár oldaná meg, de a bejegyzés szerint ez nem egyszerű, ezért most nincs tervben.

## Ütemezés

- az Ubuntu 26.10 az első kiadás, amelyben a firmware-csomagok HWE-változatban készülnek
- a változást a Launchpad 2170922-es hibajegye követi
- az Ubuntu 26.04 LTS 2027 elején kapja meg visszaportolva a HWE firmware-t, még az első HWE kernele előtt

## Miért fontos

Az LTS-felhasználók a stabilitás miatt választják az Ubuntut. A szétválasztás után az eredeti kernelen maradók nem kapnak olyan firmware-változásokat, amelyeket nem általuk használt kernelekhez szántak, az új hardvert használók pedig továbbra is friss firmware-t kapnak.

Erről írt még: [It's FOSS](https://itsfoss.com/news/ubuntu-core-desktop-firmware-hwe/)

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/10/ubuntu-firmware-hwe-effort-moving-forward), 2026. október 28.
