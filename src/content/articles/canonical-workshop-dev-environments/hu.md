---
title: "Workshop néven reprodukálható fejlesztői környezeteket kínál a Canonical"
description: "A nyílt forrású eszköz YAML-ból épít homokozókat, és Ollama-, CUDA- és ROCm-SDK-kat ad."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Ubuntu Linuxot futtató asztali számítógép"
coverCredit: "Fotó: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-hírek, linux, fejlesztés, DevOps]
date: 2026-05-27 17:15
---

A Canonical kiadta a Workshopot, egy nyílt forrású eszközt, amely egyetlen paranccsal hoz létre reprodukálható, homokozóba zárt fejlesztői környezeteket. Az OMG! Ubuntu 2026. május 27-én számolt be a megjelenésről. Az eszköz azoknak a fejlesztőknek szól, akik minden gépen ugyanazt a beállítást szeretnék, és egyre inkább biztonságos helyet keresnek az MI-alapú kódolóügynökök futtatásához.

## Hogyan működik

Egy Workshop-környezetet egyszerű szöveges YAML-fájl ír le, amely a projektben van, és a kóddal együtt verziókezelhető. Bárki, aki letölti a projektet, néhány paranccsal újraépítheti belőle ugyanazt a környezetet.

A környezetek SDK-kból állnak össze, ezek nyelveket, keretrendszereket és eszközöket telepítő csomagok. A legtöbb az SDK Store-ból jön, amely a Snap Store-hoz hasonló, verziózott csatornákat használ. A fejlesztők saját SDK-t is írhatnak, és közzétehetik az áruházban, vagy a projekt `.workshop/` mappájában tarthatják. Induláskor az áruház Ollama, OpenCode, NVIDIA CUDA és AMD ROCm SDK-kat kínál.

## Konténerek szigorú jogosultságokkal

A Workshop a háttérben jogosultság nélküli LXD rendszerkonténereket használ. Ezek folyamat-, fájlrendszer- és hálózati szinten el vannak választva a gazdagéptől, de annak kernelét használják, ezért könnyebbek a teljes virtuális gépeknél. A gazdagép erőforrásaihoz, például a GPU-hoz vagy az SSH-ügynökhöz való hozzáférést a snapd mintájára készült interfészrendszer szabályozza, a snapd a Snap-csomagok mögötti szolgáltatás. Minden erőforrást kifejezetten engedélyezni kell.

A Workshophoz LXD 6.8 vagy újabb kell, és snapként telepíthető a Snap Store-ból. A kód a GitHubon van, a dokumentáció az Ubuntu dokumentációs oldalán.

## MI-ügynökökre gondolva

A szigorú homokozó központi szerepet kap abban, ahogy a Canonical bemutatja az eszközt. Az MI-alapú kódolóügynökök önállóan futtathatnak parancsokat, telepíthetnek csomagokat és szerkeszthetnek fájlokat, ezért a fejlesztők egyre inkább korlátoznák, mihez férnek hozzá. Dmitry Lyfar, a Canonical mérnöki vezetője szerint a fejlesztőknek szóló egyszerű használat nem jelentheti azt, hogy az MI-ügynökök is egyszerűen hozzáférnek mindenhez. Hozzátette, hogy a jogosultság nélküli alapbeállítások hatékonyan korlátozzák a futó feladatok képességeit.

## Összehasonlítás

Az OMG! Ubuntu megjegyzi, hogy a Workshop átfedésben van olyan meglévő eszközökkel, mint a Dev Containers, a Nix shellek és a Docker Compose, amelyek szintén fájlokban írják le a fejlesztői környezeteket. A különbség a szigorúbb elszigetelés és a kifejezett engedélyezési modell.

Erről írt még: [Canonical Workshop a GitHubon](https://github.com/canonical/workshop)

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/05/canonical-workshop-dev-environments), 2026. május 27.
