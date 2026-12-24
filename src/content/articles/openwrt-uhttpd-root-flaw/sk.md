---
title: "OpenWrt opravuje 13-ročnú chybu, cez ktorú sa dal bez hesla ovládnuť router"
description: "Verzia 25.12.7 zatvára dieru so závažnosťou 9,8 vo webovom serveri uhttpd. Na zneužitie netreba heslo a staršia séria 24.10 už opravu nedostane."
cover: "/images/library/lib-network-router/cover.webp"
coverAlt: "Wi-Fi router s externými anténami"
coverCredit: "Foto: Dinkun Chen / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:ASUS_Wi-Fi_ROUTER_TUF_6500.jpg"
tags: [it-správy, security, routers]
date: 2026-12-24 07:34
image: /articles/openwrt-uhttpd-root-flaw/share-sk.jpg
---

Projekt OpenWrt opravil kritickú chybu vo svojom operačnom systéme pre routery. Útočník cez ňu mohol bez prihlásenia získať úplnú kontrolu nad zariadením. Opravu prináša verzia 25.12.7, ktorá vyšla 21. decembra. Chybný kód pochádza z roku 2013, uvádza The Hacker News.

## V čom je problém

Chyba sa nachádza v uhttpd, malom webovom serveri, na ktorom beží LuCI. To je rozhranie v prehliadači, cez ktoré väčšina ľudí spravuje router s OpenWrt. Požiadavka na kanál, ktorým LuCI komunikuje so systémom (ubus JSON-RPC), dokáže poškodiť pamäť servera. Útočník potom môže spustiť ľubovoľný príkaz ako root, teda používateľ s plnými právami.

Závažnosť chyby je 9,8 z 10 a vedie sa pod označením GHSA-788h-w5m4-j5xv. V čase vydania článku nemala číslo CVE, takže skenery, ktoré hľadajú len podľa CVE, ju môžu prehliadnuť. Nahlásil ju používateľský účet jro-calif na GitHube, ktorý prístup s právami root predviedol na verzii 25.12.6. Bezpečnostné oznámenie vyšlo 13. decembra.

## Ako veľmi ste ohrození

Existuje jedno dôležité obmedzenie. Predvolený firewall v OpenWrt blokuje prístup k webovému serveru z internetu, takže útočník musí byť zvyčajne už v miestnej sieti. Môže ísť o napadnutý notebook, zariadenie návštevy alebo kohokoľvek, kto sa dostane na stránku správy.

Oveľa horšie sú na tom routery, ktorých webové rozhranie je otvorené do internetu. V čase vydania článku neboli známe žiadne útoky.

Silné heslo správcu nepomôže, pretože chyba sa dá zneužiť ešte pred prihlásením.

## Čo ešte aktualizácia prináša

Podľa webu Linuxiac opravuje verzia 25.12.7 aj ďalšie dve chyby v uhttpd, ktoré nevyžadujú prihlásenie. Jedna z nich môže znefunkčniť webové rozhranie. Bezpečnostné opravy dostali aj dnsmasq, odhcpd, BusyBox, hostapd a procd a jadro Linuxu sa posúva z verzie 6.12.112 na 6.12.122.

Známe sú dva problémy. Na routeri Zyxel EX5601-T0 sa internetový port premenoval z "eth1" na "wan", preto po aktualizácii skontrolujte nastavenia siete. Niektoré zostavy s riadením prevádzky SQM CAKE MQ môžu byť pomalšie, než by sa čakalo.

## Ako aktualizovať

1. Otvorte LuCI a poznačte si nainštalovanú verziu a presný model routera.
2. Uložte si zálohu nastavení do počítača.
3. Nájdite svoj model v nástroji OpenWrt Firmware Selector a stiahnite obraz 25.12.7.
4. Nainštalujte ho a potom overte, či funguje internet, wifi a pravidlá firewallu.

Ak používate vývojové zostavenie (snapshot), potrebujete to zo 6. novembra alebo novšie. Ak si systém zostavujete sami, balík uhttpd musí mať verziu aspoň 2026.11.05~93b05e0b.

Podpora série 24.10 sa skončila a bezpečnostné opravy už nedostáva. Jej používatelia musia prejsť na 25.12.

## Čo to znamená pre vás

Ak môžete, aktualizujte ešte tento týždeň. Ak to nejde, povoľte webové rozhranie len z dôveryhodnej siete alebo vypnite uhttpd a router spravujte cez SSH.

Skontrolujte aj tieto body:

- Stránka správy nesmie byť dostupná z internetu. Na vzdialený prístup použite VPN.
- Z wifi pre hostí a zo zariadení inteligentnej domácnosti by sa stránka správy routera nemala dať otvoriť.
- Niektoré routery bežia na OpenWrt bez toho, aby o tom majiteľ vedel, lebo ho nainštaloval poskytovateľ alebo externý technik. Vo firme sa opýtajte toho, kto sieť spravuje.

Zdroje: [The Hacker News](https://thehackernews.com/2026/12/openwrt-patches-13-year-old-router-web.html), [Linuxiac](https://linuxiac.com/openwrt-25-12-7-fixes-critical-flaw-allowing-unauthenticated-root-access/)
