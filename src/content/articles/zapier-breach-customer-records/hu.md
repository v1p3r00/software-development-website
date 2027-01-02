---
title: "Ügyféladatokhoz fértek hozzá a Zapiernél, a Zapokba írt API-kulcsokat is cserélni kell"
description: "Egy illetéktelen 2026. március 30. és július 27. között lekérdezéseket futtathatott a Zapier belső elemzőeszközében. Mutatjuk, mit kell most ellenőrizned."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Lakat és lánc egy régi ajtón"
coverCredit: "Fotó: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-hírek, security, cloud]
date: 2027-01-02 07:44
image: /articles/zapier-breach-customer-records/share-hu.jpg
---

Közel négy hónapon át kérdezhetett le ügyféladatokat és Zap-beállításokat egy illetéktelen a Zapier belső elemzőeszközéből. A hozzáférés 2026. március 30-tól július 27-ig tartott. Az automatizálási szolgáltatás december 31-én adta ki a biztonsági közleményét, és azt írja, hogy a vizsgálat még tart.

A legsürgősebb teendő a belépési adatokat érinti. Ha API-kulcsot vagy jelszót írtál be közvetlenül egy Zap valamelyik lépésébe, a Zapier szerint úgy kell kezelned, mintha kiszivárgott volna, és le kell cserélned.

## Hogyan jutottak be

A behatoló a Zapier egyik munkatársának fiókjával érte el a Lookert, vagyis az elemzőeszközt, és a fiók meglévő jogosultságait használta. A Zapier nem árulta el, hogyan szerezték meg a fiókot. Azt sem közölte, hány ügyfél érintett.

A cég felfüggesztette a fiókot, és lezárta a munkameneteit. A belső elemzőeszközökhöz mostantól kivétel nélkül egyszeri bejelentkezés (SSO) és többlépcsős azonosítás kell.

## Mi került veszélybe, és mi nem

A közlemény szerint a lekérdezések ezeket érintették:

- az ügyfelek neve és e-mail-címe
- hashelt jelszavak, amelyek közvetlenül nem olvashatók
- az ügyfélszolgálati jegyek tartalmának egy része
- a Zapok beállításai, a lépésekbe közvetlenül beírt értékekkel együtt

Az utolsó pontba tartoznak a Webhooks és a Code by Zapier lépésekbe vagy az URL-ekbe írt API-kulcsok, bearer tokenek, hitelesítési fejlécek és jelszavak. A Zapier nem tudja megerősíteni, hogy ezek közül melyeket mentették el vagy használták fel.

Más a helyzet az App Connections felületen tárolt belépési adatokkal. A Zapier nem talált arra utaló jelet, hogy ezek kiszivárogtak volna, ezért csak akkor kell cserélni őket, ha ugyanazt az értéket egy lépésbe is beírtad. Ez a hivatalos integrációkra, az API by Zapierre és a privát alkalmazásokra vonatkozik.

Arra sincs bizonyíték, hogy a behatoló látta volna a Zapok futásakor átmenő adatokat, vagy belépett volna egyes ügyfelek fiókjába. A pontos kört még vizsgálják. A cég értesíti azokat a szervezeteket, amelyeknél a lépésekbe írt belépési adatokat azonosított.

## A Zap törlése nem elég

A lekérdezett adatok között szüneteltetett és törölt Zapok is voltak. A közlemény szerint „egy Zap szüneteltetése vagy törlése nem elég a kockázat megszüntetéséhez”. A régi kulcsot annál a szolgáltatásnál kell visszavonni, amelyik kiadta.

A Zapier kiadott egy Credential Cleanup Tool nevű eszközt, amely megkeresi a kockázatos lépéseket, és segít áttenni az adatokat az App Connections felületre. Ennek is vannak korlátai. Az URL-ekbe vagy a szokatlan fejlécekbe írt kulcsokat nem mindig veszi észre, a törölt Zapokat és a régebbi verziókat pedig nem nézi át. A tiszta eredmény tehát nem bizonyítja, hogy minden rendben van.

## Mit jelent ez a vállalkozásodnak

A Zapier sokszor a webáruházat, a CRM-et, a számlázót és a levelezést köti össze. Egy elfelejtett Zapban maradt kulcs egy másik rendszert is kinyithat, ezért ebben a sorrendben haladj:

1. **Futtasd le az ellenőrző eszközt** a Zapier-fiókodban, és írd össze a megjelölt lépéseket.
2. **Nézd át kézzel is a Zapokat.** Ellenőrizd a Webhooks és a Code lépéseket, és kérdezd meg a kollégáidat a tavasz óta törölt vagy módosított Zapokról.
3. **Készíts új kulcsokat, a régieket pedig vond vissza** az adott szolgáltatásnál. Ha csak a Zapierből törlöd a kulcsot, attól az még működik.
4. **Ellenőrizd a naplókat** ezeknél a szolgáltatásoknál 2026. március 30-ig visszamenőleg, és keresd az ismeretlen hívásokat.
5. **Kapcsold be a kétlépcsős azonosítást** a Zapierben, és cseréld le a jelszavadat, ha máshol is ugyanazt használod.

Óvatosan kezeld az incidensre hivatkozó üzeneteket. A nevekkel, e-mail-címekkel és jegyrészletekkel hihető hamis levelet lehet írni. A Zapier azt írja, hogy e-mailben, telefonon vagy chaten soha nem kér jelszót vagy API-kulcsot.

Ha a saját ügyfeleid személyes adatai is szerepeltek támogatási jegyekben, vagy egy kiszivárgott kulcs ilyen adatokat tároló rendszert nyitott, kérdezd meg az adatvédelmi tanácsadódat, van-e bejelentési kötelezettséged a GDPR szerint.

Forrás: [Zapier biztonsági közlemény](https://help.zapier.com/hc/en-us/articles/51564498263181-Security-Bulletin-December-31-2026-Unauthorized-access-to-internal-analytics-tool), [The Hacker News](https://thehackernews.com/2027/01/zapier-breach-exposes-customer-records.html)
