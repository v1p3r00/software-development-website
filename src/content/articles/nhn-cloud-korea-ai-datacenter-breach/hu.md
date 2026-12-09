---
title: "Egy elavult Nvidia-illesztőn át törték fel Dél-Korea nemzeti MI-adatközpontját"
description: "Az NHN Cloud szerint a támadók kártevőt telepítettek és egy hipervizort is átvettek a gvangdzsui klaszterben. Adat kiszivárgott, személyes adat a cég szerint nem."
cover: "/images/library/lib-ai-datacenter/cover.webp"
coverAlt: "Folyosó szerverszekrények között egy adatközpontban"
coverCredit: "Fotó: BalticServers.com / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:BalticServers_data_center.jpg"
tags: [it-hírek, biztonság, felhő, nvidia]
date: 2026-12-09 07:34
---

Az NHN Cloud, az a dél-koreai felhőszolgáltató, amely a kormány megbízásából az ország nemzeti MI-adatközpontját üzemelteti, behatolást jelentett be a gvangdzsui létesítményében. A támadók kártevőt telepítettek, és egy hipervizort is kompromittáltak. A cég december 7-én, vasárnap tett közzé erről közleményt, és úgy véli, hogy a támadás november 29-én, a hajnali órákban történt. A beszámolók szerint a behatolók egy ismert hibát tartalmazó, nem frissített Nvidia GPU-illesztőprogramon keresztül jutottak be.

## Mi történt

A The Register által ismertetett közlemény szerint ismeretlen támadók hozzáfértek az NHN Cloud rendszereihez, kártevőt helyeztek el, és átvették az irányítást egy hipervizor felett. Ez az a szoftverréteg, amely az ügyfelek virtuális gépeit futtatja. Ezt követően egyes ügyfél-virtuális gépek egyelőre tisztázatlan okból forgalmat kezdtek küldeni a nyílt internet felé.

A The Register úgy fogalmazott, hogy „úgy tűnik, az NHN Cloud nem frissítette a bizonyítottan nem biztonságos illesztőprogramokat”. A cikk nem nevezi meg sem a konkrét illesztőverziót, sem a CVE-azonosítót. Más források, köztük a koreai MTN és több angol nyelvű oldal is az Nvidia GPU-illesztő egy sebezhetőségét írja le belépési pontként.

Az érintett szerverek a Gwangju Regionben vannak, abban a létesítményben, amelyet a dél-koreai kormány nemzeti MI-adatközpontnak jelölt ki, és amelynek üzemeltetését az NHN Cloudra bízta.

## Mi került ki

Az NHN Cloud szerint adatok kiszivárogtak, személyes adatok azonban nem. Az MTN úgy tudja, személyes adatok szivárgását nem erősítették meg. A cég tájékoztatja az érintett ügyfeleket a veszteségeikről. Azt is közölte, hogy törölte a kiszivárgott hitelesítő adatokat, de azt nem mondta meg, hogy a támadók ezeket a mostani behatoláskor vagy korábban szerezték-e meg.

Az elhárítás részeként az NHN Cloud lekapcsolt és elkülönített néhány csomópontot, amelyeket „támadási átjátszópontként használtak”. Az ügyfeleknek azt üzente, hogy ha erőforrásaik a 84.32.70.155 vagy a 66.165.226.43 IP-címmel kommunikálnak, azt a kompromittálódás jeleként kell kezelni.

A cég nem közölte, hány ügyfelet vagy virtuális gépet érintett az eset, és gyanúsítottat sem nevezett meg.

## Mit jelent ez a vállalkozásodnak

Egy hipervizor feltörése az egyik legsúlyosabb esemény, amely egy felhőszolgáltatót érhet, mert megszűnik az elkülönítés, amely az egyes ügyfelek munkaterheléseit elválasztja egymástól. Az eset azt is megmutatja, hogy a GPU-s szerverek saját támadási felületet hoznak. Az MI-gyorsítók illesztőprogramjai mély rendszerjogosultságokkal futnak, így egy ismert, de javítatlan illesztőhiba belépési ponttá válhat.

Akik GPU-kapacitást bérelnek, kérdezzék meg a szolgáltatót, milyen gyorsan telepíti a GPU-illesztők és -firmware-ek javításait, és figyeljék a saját virtuális gépeik kimenő forgalmát. Az NHN Cloud ügyfeleinek érdemes a naplókban a két közzétett IP-címre keresni, és lecserélni az érintett példányokon tárolt kulcsokat és jelszavakat.

A saját GPU-klasztert üzemeltetőkre ugyanez vonatkozik: az Nvidia illesztőprogramokra vonatkozó biztonsági közleményeit a normál javítási ciklusba kell bevenni.

Forrás: [The Register](https://www.theregister.com/security/2026/12/08/koreas-national-ai-datacenter-cracked-through-an-insecure-nvidia-driver/5315179), [MTN](https://news.mtn.co.kr/article/2026120708361936690)
