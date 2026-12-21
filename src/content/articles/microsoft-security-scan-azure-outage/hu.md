---
title: "A Microsoft saját biztonsági szkennelése okozta a december 13-i Azure-leállást"
description: "Az előzetes jelentés szerint egy belső vizsgálat egy rejtett Host Agent-hibát hozott elő, több régióban 26 Azure-szolgáltatás akadozott."
cover: "/images/library/lib-ai-datacenter/cover.webp"
coverAlt: "Folyosó szerverszekrények között egy adatközpontban"
coverCredit: "Fotó: BalticServers.com / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:BalticServers_data_center.jpg"
tags: [it-hírek, felhő, microsoft]
date: 2026-12-21 07:47
image: /articles/microsoft-security-scan-azure-outage/share-hu.jpg
---

A Microsoft szerint egy belső biztonsági szkennelés indította el azt a nagy Azure-leállást, amely december 13-án, vasárnap több felhőrégióban érintette az ügyfeleket, és hétfőig, december 14-ig elhúzódott. A cég december 16-án, szerdán közzétett előzetes incidensjelentése szerint a vizsgálat egy addig lappangó hibát hozott felszínre a Host Agentben. Ez a szoftver felügyeli az Azure Storage szerverek állapotát. A Microsoft nem talált jelet rosszindulatú tevékenységre vagy jogosulatlan hozzáférésre.

## Mi romlott el

A SecurityWeek és a GeekWire beszámolója szerint a szkennelés futása közben a Host Agent váratlanul leállt egyes tárolószervereken. Ezek a gépek ezután nem szolgálták ki az ügyféladatokra vonatkozó kéréseket. Az Azure automatikusan lekapcsolta őket. Ez egy védelmi funkció, amely addig tartja távol a szervert, amíg meg nem bizonyosodnak róla, hogy rendben van.

Maga a szkennelés nagyjából egy órával az incidens kezdete után véget ért. A későbbi kiesést főleg az okozta, hogy a szervereket vissza kellett hozni. Minden érintett gépen újra kellett indítani a Host Agentet, mielőtt a szerver ismét munkába állhatott. A Microsoft előbb néhány szerveren próbált ki egy új helyreállítási eljárást, majd csoportokban vezette be. A GeekWire szerint az automatizálást eszköz- és jogosultsági problémák lassították.

„A helyreállítás felskálázása tovább tartott, mint szerettük volna” (Scaling recovery took longer than we would like), írta a Microsoft a jelentésben.

## Idővonal és hatás

A GeekWire a jelentés alapján csendes-óceáni idő szerint közölte a lépéseket. Vasárnap délután 3:46-ra az érintett szerverek nagyjából harmada állt helyre. Este 8:30-ra az érintett adatok több mint 99,9 százaléka ismét elérhető volt, mintegy 11 órával a gondok kezdete után. A maradék tárhely hétfő hajnali 3:55-re tért vissza, az ügyfeleket érintő hatás összesen körülbelül 18,5 óráig tartott.

A leállás 26 olyan Azure-szolgáltatást érintett, amely a tárolásra épül, köztük a Key Vaultot, az Azure Kubernetes Service-t, az Azure DevOpsot, a virtuális gépeket és az adatbázisokat. Az ügyfelek sikertelen tárolási műveleteket, lassulást és elérhetőségi gondokat tapasztaltak. A GeekWire járatokat, iskolai szoftvereket és üzleti alkalmazásokat érintő fennakadásokról írt, és az indiai polgári légiközlekedési minisztériumra hivatkozva közölte, hogy az IndiGo légitársaság hétfőn 287 járatot törölt. A Microsoft nem árulta el, hány ügyfelet érintett a hiba.

A cég hangsúlyozta, hogy adatvesztés veszélye nem állt fenn. „Az ügyféladatok tartóssága nem volt veszélyben. Az incidens az adatokhoz való hozzáférést érintette”, áll az előzetes jelentésben.

## Mit változtat a Microsoft

Az új biztonsági szkennelések, köztük a mostani hibát okozó vizsgálat jövőbeli futtatásai is, ezentúl az Azure lépcsőzetes változáskezelési folyamatán mennek át. Szűk körben indulnak, és fokozatosan bővülnek, ugyanúgy, ahogy a szoftverfrissítések. A Host Agent hibájának végleges javítása várhatóan 2027 áprilisára készül el. A Microsoft szerint a széles körű hibák utáni helyreállítás eszközeit is fejlesztette, a biztonsági szkennelés pedig a megszokott módon folytatódik.

A végleges jelentés egy belső értékelés után jön, ez általában körülbelül két hétig tart. A GeekWire megjegyezte, hogy a jelentés nem tér ki arra, használt-e a szkennelés mesterséges intelligenciát, ezért részleteket kért a cégtől.

Nagyjából egy hónapon belül ez volt a második nagy Microsoft-felhőincidens. November 12-én világszerte leállt a Microsoft 365. A SecurityWeek emlékeztetett, hogy a cég akkor először kizárta a kibertámadást, később viszont egy adathalász kampányt talált, amely a fennakadást használta ki.

## Mit jelent ez a vállalkozásodnak

Az eset azt mutatja, hogy egy leállás a szolgáltató saját védelmi eszközeiből is indulhat, és hogy a kiesés hosszát inkább a helyreállítás ideje határozza meg, mint maga az első hiba. Akik kritikus rendszereket futtatnak az Azure-on, nézzék át, mely szolgáltatásaik függnek az Azure Storage-tól, közvetetten is, például a Key Vaulton keresztül. Érdemes azt is ellenőrizni, hogy a tartalékmegoldás kezel-e egyszerre több régiót érintő hibát. A szerződés szerinti SLA-jóváírásokhoz jól jöhet az incidens azonosítója, a YG6T-SK8.

Forrás: [SecurityWeek](https://www.securityweek.com/microsoft-security-scan-triggered-major-azure-outage/), [GeekWire](https://geekwire.com/2026/microsoft-says-its-own-security-scan-set-off-sundays-azure-storage-outage)
