---
title: "13 éves hibát javított az OpenWrt, jelszó nélkül át lehetett venni a routert"
description: "A 25.12.7-es verzió egy 9,8-as súlyosságú rést zár be az uhttpd webszerverben. Kihasználásához nem kell jelszó, a régi 24.10-es ág pedig nem kap javítást."
cover: "/images/library/lib-network-router/cover.webp"
coverAlt: "Wi-Fi router külső antennákkal"
coverCredit: "Fotó: Dinkun Chen / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:ASUS_Wi-Fi_ROUTER_TUF_6500.jpg"
tags: [it-hírek, security, routers]
date: 2026-12-24 07:34
image: /articles/openwrt-uhttpd-root-flaw/share-hu.jpg
---

Az OpenWrt fejlesztői kritikus hibát javítottak a routerekre készült operációs rendszerükben. A résen át egy támadó bejelentkezés nélkül teljesen átvehette az irányítást az eszköz felett. A javítás a december 21-én kiadott 25.12.7-es verzióban érkezett. A hibás kód 2013-ból származik, írja a The Hacker News.

## Mi a baj

A hiba az uhttpd-ben van, abban a kis webszerverben, amely a LuCI-t szolgálja ki. A LuCI az a böngészős felület, amelyen a legtöbben az OpenWrt-s routerüket kezelik. A LuCI és a rendszer közötti csatornának (ubus JSON-RPC) küldött kérés el tudja rontani a szerver memóriáját. A támadó ezután bármilyen parancsot futtathat rootként, vagyis teljes jogú felhasználóként.

A hiba súlyossága a 10-es skálán 9,8, azonosítója GHSA-788h-w5m4-j5xv. A cikk megjelenésekor még nem volt CVE-száma, így a csak CVE alapján kereső szkennerek átsiklhatnak felette. A bejelentő, aki a GitHubon jro-calif néven szerepel, a 25.12.6-os verzión mutatta be a root szintű hozzáférést. A biztonsági közlemény december 13-án jelent meg.

## Mennyire vagy veszélyben

Van egy fontos korlát. Az OpenWrt tűzfala alapbeállításban nem engedi elérni a webszervert az internet felől, ezért a támadónak általában már a helyi hálózaton kell lennie. Ez lehet egy fertőzött laptop, egy vendég eszköze vagy bárki más, aki eléri a kezelőfelületet.

Sokkal rosszabb a helyzet, ha valaki megnyitotta a webes felületet az internet felé. A cikk megjelenéséig nem érkezett hír támadásokról.

Az erős rendszergazdai jelszó nem segít, mert a hiba már a bejelentkezés előtt kihasználható.

## Mi van még a frissítésben

A Linuxiac szerint a 25.12.7 két további, szintén bejelentkezés nélkül kihasználható uhttpd-hibát is javít, az egyik elérhetetlenné teheti a webes felületet. Biztonsági javítást kapott a dnsmasq, az odhcpd, a BusyBox, a hostapd és a procd is, a Linux-kernel pedig 6.12.112-ről 6.12.122-re frissült.

Két ismert gond van. A Zyxel EX5601-T0 routeren az internetes port neve "eth1" helyett "wan" lett, ezért a frissítés után nézd át a hálózati beállításokat. Az SQM CAKE MQ forgalomszabályozást használó rendszerek egy része a vártnál lassabb lehet.

## Így frissíts

1. Nyisd meg a LuCI-t, és írd fel a telepített verziót és a router pontos típusát.
2. Mentsd le a beállításokat a számítógépedre.
3. Keresd meg a típusodat az OpenWrt Firmware Selector oldalán, és töltsd le a 25.12.7-es képfájlt.
4. Telepítsd, majd ellenőrizd, hogy működik-e az internet, a wifi, és rendben vannak-e a tűzfalszabályok.

Ha fejlesztői pillanatképet (snapshot) használsz, november 6-i vagy újabb kell. Ha magad fordítod a rendszert, az uhttpd csomag legalább 2026.11.05~93b05e0b verziójú legyen.

A 24.10-es ág támogatása lejárt, biztonsági javítást már nem kap. Ha ezt használod, válts a 25.12-re.

## Mit jelent ez neked

Ha tudsz, még ezen a héten frissíts. Ha nem megy, engedd a webes felületet csak megbízható hálózatról elérni, vagy kapcsold ki az uhttpd-t, és SSH-n kezeld a routert.

Ezeket is nézd meg:

- A kezelőfelület ne legyen elérhető az internetről. Távoli eléréshez használj VPN-t.
- A vendégwifiről és az okosotthon eszközeiről ne lehessen megnyitni a router kezelőoldalát.
- Előfordul, hogy a tulajdonos nem is tudja, hogy OpenWrt fut a routerén, mert a szolgáltató vagy egy informatikus telepítette. Az irodában kérdezd meg azt, aki a hálózatot karbantartja.

Források: [The Hacker News](https://thehackernews.com/2026/12/openwrt-patches-13-year-old-router-web.html), [Linuxiac](https://linuxiac.com/openwrt-25-12-7-fixes-critical-flaw-allowing-unauthenticated-root-access/)
