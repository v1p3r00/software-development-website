---
title: "A dbus-brokerre cseréli a dbus-daemont az Ubuntu 26.10"
description: "A dbus-daemon 2004 óta volt az Ubuntu D-Bus-megvalósítása."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Ubuntu Linuxot futtató asztali számítógép"
coverCredit: "Fotó: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-hírek, linux, disztribúciók]
date: 2026-07-11 05:15
---

Az Ubuntu 26.10-ben a dbus-broker váltja a dbus-daemont alapértelmezett D-Bus üzenetbuszként. A Canonical 2026. június 12-én jelentette be a változást az Ubuntu Discourse fórumán, az OMG! Ubuntu július 11-én számolt be róla. A váltás a rendszerbuszra és a felhasználónkénti munkamenetbuszra is vonatkozik, friss telepítéskor és frissítéskor egyaránt.

## Mire való a D-Bus

A D-Bus az az üzenetküldő rendszer, amelyen keresztül a Linux-asztal programjai egymással és a rendszerszolgáltatásokkal kommunikálnak. Ilyen jelzéseket továbbít, mint hogy csatlakoztattak egy USB-meghajtót, megváltozott a hálózat, vagy meg kell jeleníteni egy értesítést. Magát a buszt egy háttérfolyamat működteti. Az Ubuntu 2004-es első kiadása óta a referencia-megvalósítást, a dbus-daemont használja, így most cserélődik először az üzenetbusz.

## Miért a dbus-broker

A Discourse-bejegyzés szerint a dbus-broker megbízhatóbb, jobban skálázódik, és pontosabban követi az erőforrás-használatot. A dbus-daemon stabil, de egy korábbi korszakra tervezték. Az OMG! Ubuntu szerint a dbus-daemon nagy terhelésnél üzeneteket veszíthet el, és egyenként keresi meg az üzenetek címzettjeit, míg a dbus-broker aszinkron, eseményvezérelt felépítése elkerüli az elveszett üzeneteket, és a busz telítődésével is gyors marad. Ezek várt előnyök, Ubuntu-mérések nem jelentek meg.

A dbus-broker a systemd fejlesztőihez köthető projektként indult, és sok más asztali disztribúción már alapértelmezett.

## Miért tartott ilyen sokáig

Előbb két akadályt kellett elhárítani:

- Az Ubuntu szabályai nem engednek két azonos feladatú csomagot a main tárolóban. A main csomagjainak meg kellett szüntetniük a dbus-daemontól való függést. A GDM bejelentkezéskezelő volt az utolsó nagy kivétel, a 49-es verzióban ez is megtörtént.
- Az AppArmort, amellyel az Ubuntu szabályozza, milyen D-Bus üzeneteket küldhetnek a snapek és egyes Debian-csomagok, támogatni kellett a dbus-brokerben. Ez a támogatás csak nemrég érte el a dbus-daemon szintjét.

## Mit vesznek észre a felhasználók

A Canonical szerint a dbus-broker ugyanazt a protokollt, ugyanazokat a konfigurációs fájlokat és ugyanazokat a buszszabályokat használja, így minden a megszokott módon működik tovább. A régi dbus és dbus-daemon csomagok a universe tárolóba kerülnek, és alapból nem települnek, függőségként azonban továbbra is bekerülhetnek.

A változás már most kipróbálható az Ubuntu 26.04 LTS-en a dbus-broker csomag telepítésével és újraindítással. A hibákat a Launchpadon kell jelenteni. A Discourse-bejegyzés a visszaváltás parancsait is leírja. Egy korai tesztelő azt jelezte, hogy eltűnt az OBS Studio snap tálcaikonja, és a dbus-broker kikapcsolásával visszatért, ami jól mutatja, milyen ritka esetekre vadászik a tesztelés.

Az Ubuntu 26.10 2026 októberében jelenik meg.

Erről írt még az [Ubuntu Discourse](https://discourse.ubuntu.com/t/ubuntu-26-10-is-switching-to-dbus-broker/84060).

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/07/ubuntu-26-10-dbus-broker), 2026. július 11.
