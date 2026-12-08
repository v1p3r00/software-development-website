---
title: "Több helyi AI-t és játékoptimalizálást hoz az Omarchy 4.6"
description: "Az Arch Linuxra épülő disztribúció új alkalmazásokat is kapott."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Vékony laptop Linux Mint asztallal"
coverCredit: "Fotó: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-hírek, linux, disztribúciók]
date: 2026-12-05 20:15
---

Megjelent az Omarchy 4.6, és az Arch Linux alapú rendszer újabb eszközöket hoz AI-modellek helyi futtatásához, saját fájlkezelőt és több játékos változtatást. A Phoronix szerzője, Michael Larabel 2026. december 5-én írt a kiadásról. A Phoronix leírása szerint az Omarchy a helyi AI-ra és egy gyors, modern asztali környezetre összpontosító disztribúció, az AI-fejlesztéstől a játékig. Kódja a GitHubon, az omacom/omarchy tárolóban található.

## Helyi AI egy csomagban

A 4.6 fő témája a helyi AI. A StarryHope előzetese szerint az `omarchy models use best text` parancs helyi nyelvi modellt állít be, az `omarchy models use best image` pedig képmodellt. A modellek hálózati hozzáférés nélküli Podman-konténerben futnak, és a Pi nevű kódoló ágensben nyílnak meg, amely most már az Omarchy része. A Tailscale-lel a modellek más gépekkel is megoszthatók. Új alkalmazás a Fantasi, amely képeket, rövid videókat és dalokat készít, és a Flowtunes, amely végtelen zenét játszik.

A modellek futtatásához erős hardver kell. A StarryHope az AMD Strix Halo vagy Strix Point, az NVIDIA GB10 és az Intel Arc B390 chipeket sorolja fel. Ha a rendszer AMD videokártyát érzékel, egyes ROCm-könyvtárakat már alapból telepít. A Phoronix hozzáteszi, hogy a kiadás támogatja az NVIDIA RTX Spark és DGX Spark hardvert, első laptopként az ASUS ProArt P14-et és a Dell XPS 16 Creator Editiont.

## Játék és új alkalmazások

Az Omarchy 4.6-tal könnyebb telepíteni az Epic Games Launchert az Easy Anti-Cheat v2-vel, amely a Fortnite-hoz kell. Az ilyen csalásvédelemhez Secure Boot szükséges, ez továbbra is opcionális. A StarryHope saját tesztjei vegyes eredményt hoztak: a Fortnite egy Intel N100-as gépen összeomlott, egy Dell XPS 13-on pedig egy-két perccel a meccs kezdete után.

Új a Game Vibes is, amelyet a Phoronix AI-kódolással készült játékok kis játéktermének nevez. Négy játékkal érkezik, köztük Klondike pasziánsszal. Az új fájlkezelő, a Folio minden telepítésen a Nautilust váltja. Új telepítéseken a Google Chrome lett az alapértelmezett böngésző a Chromium helyett, a frissített gépek megtartják a meglévőt.

## Indítás, biztonság, hardver

A kiadás saját indítóképernyőt és gyorsabb indulást hoz. Minden új telepítés alapból titkosított, a lemezjelszót közvetlenül az indítóképernyő alatt kell megadni. Javult az újabb Intel és AMD laptopok, az Apple Silicon és a Qualcomm Snapdragon X gépek támogatása. Az asztal a Hyprland 0.57-re vált. Van egy helyi testreszabásokkal készült kínai kiadás is.

Az Omarchy az omarchy.org oldalról tölthető le.

Erről írt még a [StarryHope](https://www.starryhope.com/linux/omarchy-4-6-whats-new/).

Forrás: [Phoronix](https://www.phoronix.com/news/Omarchy-4.6), 2026. december 5.
