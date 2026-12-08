---
title: "Gyorsfrissítést adott ki a Bazzite a Fortnite és az Easy Anti-Cheat v2 miatt"
description: "A játékra szabott disztribúció javította a Fortnite Linux-bétájának támogatását."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Vékony laptop Linux Mint asztallal"
coverCredit: "Fotó: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-hírek, linux, játékok, disztribúciók]
date: 2026-12-04 15:45
---

A Bazzite, a Universal Blue projekt játékra szabott Linux disztribúciója 2026. december 3-án gyors frissítést adott ki, hogy több játékos tudja futtatni a Fortnite-ot. A The Fortnite Update nevű kiadás az Easy Anti-Cheat 2-es verziójának Linux bétájára készíti fel a rendszereket. A GamingOnLinuxon Liam Squires-Hand írt róla december 4-én.

## Háttér

A Fortnite béta formában megjelent Linuxon, ahogy a GamingOnLinux korábban beszámolt róla, SteamOS-en azonban még nem. A játék az Epic Easy Anti-Cheat rendszerét használja, amelynek új Linux változata szigorúbb feltételeket szab a rendszerrel szemben. A cikk alatt egy hozzászóló megjegyzi, hogy a használata önkéntes, és TPM-et, valamint Secure Bootot igényel.

## Mit változtat a frissítés

A fő változás a `ujust check-anticheat` parancsot érinti. Ez most az Easy Anti-Cheat Linux v2 béta végleges feltételeit ellenőrzi, és a `--set-kargs` és `--unset-kargs` kapcsolókkal hozzá is tudja adni vagy el tudja távolítani a szükséges kernelparamétereket. Ugyanez az ellenőrzés a Bazzite Portalban is elérhető.

A kiadás kijavítja a maximális fényerőt a Legion Go 2-n és az ASUS Ally X20-on a 7.3.x kernellel, frissíti az Nvidia meghajtót a legújabb verzióra, kisebb AMD HDMI javításokat hoz a 7.3.6-os kernelben, és általános csomagfrissítéseket is tartalmaz.

A Bazzite csapata egyelőre az Epic Games Launcher AppImage változatát ajánlja. A GamingOnLinux szerint egyes kézi konzolokon a kernel lockdown mód miatt még lehetnek gondok, amíg a javításon dolgoznak. Egy újabb kiadás a Mesa 26.3.2-vel várható.

## Mi kerül fel és mi nem

KyleGospo, a Bazzite fejlesztője a hozzászólásokban egy gyakori aggodalomra reagált: az EAC semmilyen formában nincs telepítve. KyleGospo szerint a Fortnite maga telepíti a csalásgátlót az első indításkor, és jelszót kér hozzá. A Bazzite kernelén nem kellett változtatni, mert a disztribúció az első kiadása óta támogatja a Secure Bootot.

A frissítés jól mutatja, mennyi munkát fektetnek most a Linux disztribúciók abba, hogy megfeleljenek a nagy többjátékos játékok feltételeinek. A népszerű versengő játékok főleg a csalásgátló szoftverek miatt nem futottak sokáig Linuxon.

Erről írt még a [Universal Blue fórum](https://universal-blue.discourse.group/t/the-fortnite-update-bazzite-december-3rd-update/12831).

Forrás: [GamingOnLinux](https://www.gamingonlinux.com/2026/12/bazzite-linux-gets-a-quick-fortnite-update-release-to-support-easy-anti-cheat-v2/), 2026. december 4.
