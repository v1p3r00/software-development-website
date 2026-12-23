---
title: "Lekapcsolta ITSM-felhőjét az Ivanti, miután AI-jal segített támadásban belépési adatokat loptak"
description: "A megszerzett belépési adatokat több ügyfél ellen is felhasználták. A Microsoft Storm-3429 néven követi a támadást, és az Entra ID átnézését javasolja."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Hálózati switchek patchkábelekkel"
coverCredit: "Fotó: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [it-hírek, security, cloud]
date: 2026-12-23 07:43
image: /articles/ivanti-itsm-cloud-offline-ai-attack/share-hu.jpg
---

Az Ivanti lekapcsolta informatikai szolgáltatásmenedzsment-szoftvere, az ITSM felhős változatát egy támadás után, amelyben ügyfelek belépési adatait lopták el. A cégek ezzel a szoftverrel működtetik az informatikai ügyfélszolgálatukat. A Microsoft december 21-én, hétfőn közölte, hogy a támadók december 19. óta használnak az Ivantihoz kötődő alkalmazásazonosítókat az ügyfelek rendszereinek eléréséhez.

## Mi történt

Az Ivanti gyanús bejelentkezéseket észlelt Hongkongból, Kínából és Szingapúrból, írja a The Hacker News. A bejelentkezés helye önmagában nem árulja el, honnan dolgozik a támadó. A cég a felhőszolgáltatással együtt több kiszolgáló rendszerét, köztük a VPN-jét is leállította.

Az Ivanti közlése szerint csak néhány olyan ügyfélről tudnak, akinek az adatait érinthette az eset. Azt is megerősítették, hogy a támadásban összegyűjtött belépési adatokat korlátozott számú ügyfél rendszerében fel is használták. Nulladik napi sebezhetőségre a cég szerint nincs bizonyíték.

## Hogyan jön ide a Microsoft 365

Az ügyfélszolgálati rendszer általában sok más szolgáltatáshoz kapcsolódik, például a levelezéshez, a címtárhoz és a csevegőhöz, és tárolja az ezekhez tartozó kulcsokat. A Microsoft szerint a támadók alkalmazásazonosítókkal érték el a Microsoft Graphot, azt a felületet, amelyen keresztül a programok a Microsoft 365 adataihoz jutnak.

A célpontok az Entra ID szolgáltatásnevei (service principal) voltak, vagyis az alkalmazások saját fiókjai. Ehhez a hozzáféréshez senkinek sem kell bejelentkeznie, ezért könnyen észrevétlen marad, ha egy cég csak a felhasználók belépéseit figyeli.

A Microsoft a tevékenységet Storm-3429 néven követi.

## Mi volt a mesterséges intelligencia szerepe

A Microsoft és az Ivanti is automatizált támadásról beszél. Az Ivanti megerősítette, hogy a támadók az ARTEX nevű eszközt használták, amellyel AI-ügynökök végzik el egy támadás egyes lépéseit. A Microsoft szerint az eset megmutatja, hogyan gyorsítható fel a felderítés és a behatolás, ha a lopott azonosítókhoz AI-eszköz társul.

Az ARTEX neve nem most bukkant fel először. A Microsoft novemberben a ConnectWise ügyfelei elleni támadással hozta összefüggésbe, azt azonban egy másik, a kínai államhoz köthető csoportnak tulajdonította. A ReliaQuest biztonsági cég múlt hónapban azt írta, hogy az ARTEX legtöbb felhasználója alkalmi adatzsaroló csoport.

A The Hacker News megjegyzi, hogy az eszközt továbbra is ember irányítja, a munka nagy részét viszont az AI végzi.

## Hosszú a lecserélendő kulcsok listája

Az Ivanti a belépési adatok azonnali cseréjét javasolja, és 29 érintett kategóriát sorolt fel. Köztük vannak:

- a Microsoft Entra ID, a Graph, az Exchange és a Teams titkos kulcsai
- postafiókjelszavak és Gmail-szolgáltatásfiókok kulcsai
- LDAP- és Active Directory-jelszavak
- GitHub-, Azure DevOps-, Jira-, SAP- és Salesforce-kulcsok
- AI- és fordítószolgáltatások API-kulcsai
- Wi-Fi-, FTP- és telefonközpont-jelszavak

Ha csak szakaszosan megy a csere, az Ivanti szerint a levelezéssel, a csoportmunka-eszközökkel, valamint az identitás- és hozzáférés-kezeléssel kell kezdeni.

## Mi várható most

Az általunk látott legfrissebb hírek szerint a leállás még tart, és nem találtunk megerősített időpontot az újraindításra. Az érintett ügyfelek száma is változhat, ahogy a cégek átnézik a naplóikat.

## Mit jelent ez a vállalkozásodnak

Ha felhőben használod az Ivanti ITSM-et, minden benne tárolt jelszót és kulcsot tekints kiszivárgottnak. Cseréld le őket a levelezéssel és az identitáskezeléssel kezdve, a régieket pedig töröld, hogy ne működjenek tovább. Az Entra ID-ban nézd át a szolgáltatásnevek december 19. utáni bejelentkezéseit, és keress olyan hitelesítő adatot, amelyet senki sem adott hozzá a csapatodból.

Ha más ügyfélszolgálati vagy automatizálási eszközöd van, írd össze, mihez fér hozzá. Sok ilyen kapcsolatot évekkel ezelőtt állítottak be, a szükségesnél szélesebb jogokkal. Szűkítsd ezeket, és döntsd el előre, hol jelentik be a kollégáid a hibákat, ha a rendszer egy hétig nem érhető el.

Források: [The Hacker News](https://thehackernews.com/2026/12/microsoft-links-ivanti-credential-abuse.html), [CyberScoop](https://cyberscoop.com/ivanti-itsm-cloud-offline-artex-ai-attack-storm-3429/), [TechTarget](https://www.techtarget.com/news/ivanti-cloud-itsm-outage-continues-following-security-incident/886593/), [Infosecurity Magazine](https://infosecurity-magazine.com/news/microsoft-chinese-ai-connectwise)
