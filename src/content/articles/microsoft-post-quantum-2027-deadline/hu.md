---
title: "A Microsoft 2027 végére hozza előre a posztkvantum-átállást, és belép a PQC Alliance-be"
description: "A Microsoft 2029 helyett már 2027 végére hibrid posztkvantum-titkosításra állítaná át kritikus termékeit, a mesterséges intelligencia jelentette kockázatra hivatkozva."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Switchbe dugott hálózati kábelek"
coverCredit: "Fotó: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-hírek, biztonság, kriptográfia]
date: 2026-12-21 07:41
image: /articles/microsoft-post-quantum-2027-deadline/share-hu.jpg
---

A Microsoft 2027 végéig átállítja kritikus termékeit és szolgáltatásait hibrid posztkvantum-titkosításra, két évvel korábban, mint az eddigi 2029-es cél. A változást Mark Russinovich jelentette be a Microsoft Security blogon december 18-án. A cég egyúttal csatlakozik a Linux Foundation által működtetett Post-Quantum Cryptography Alliance-hez (PQCA), és más nagy technológiai cégekkel közös nyilatkozatot írt alá a kvantumbiztos titkosítás gyorsabb bevezetéséért.

## Miért változott a menetrend

A posztkvantum-kriptográfia (PQC) olyan titkosítási eljárásokat jelent, amelyek a jövő kvantumszámítógépeinek is ellenállnak. Ezek a gépek a mai nyilvános kulcsú titkosítás nagy részét feltörhetnék. Az iparág eddig főleg azt kérdezte, mikor lesznek elég nagyok az ilyen gépek.

A Microsoft érvelésében most a mesterséges intelligencia is szerepet kap. A Windows Report szerint a cég azt írja, hogy az MI segíthet gyengeségeket találni a klasszikus titkosítás mögötti matematikában, és olyan beszámolókra hivatkozik, amelyek szerint az OpenAI és az Anthropic modelljei ilyen gyengeségeket találtak. A Microsoft a „most begyűjt, később visszafejt” típusú támadásokat is említi, amikor a támadók már ma összegyűjtik a titkosított adatokat, és kivárják, amíg vissza tudják fejteni őket. A cég hangsúlyozza, hogy a mai titkosítás nem vált egyik napról a másikra feltörhetővé.

A CyberScoop szerint Russinovich a lépést „az iparágunk előtt álló egyik legnagyobb következményekkel járó biztonsági átállásnak” nevezte.

## Hibrid titkosítás és rugalmasság

A Microsoft hibrid titkosítást használ majd, vagyis a klasszikus és a posztkvantum algoritmusok egymás mellett futnak. Ha az egyikről kiderül, hogy gyenge, a másik továbbra is védi a kapcsolatot vagy az adatot. A cég szerint így az új algoritmusok is könnyebben bevezethetők, ha a szabványok változnak.

Az algoritmusok gyors cseréje a PQCA-tagság fő oka. A Microsoft a szövetséggel a kriptográfiai rugalmasságon dolgozna, egy olyan iparági szabványon, amellyel az algoritmusok konfigurációs frissítéssel cserélhetők, az alkalmazások átírása nélkül.

A CyberScoop szerint a gyorsabb bevezetésről szóló közös nyilatkozatot a Microsoft mellett az Amazon, az Anthropic, az Apple, a Cloudflare, a Google, a Meta, az OpenAI és az Oracle is támogatja.

## Új eszközök az ügyfeleknek

A Microsoft eszközöket is készít, amelyekkel az ügyfelek felmérhetik, mit kell átalakítaniuk. A Windows Report szerint a Microsoft Security Exposure Management és a Microsoft Perception új PQC-felkészültségi funkciói 2027 elején érkeznek. Ezek leltárt készítenek a tanúsítványokról, algoritmusokról, könyvtárakról és függőségekről, megjelölik a sérülékeny rendszereket, és segítenek a sorrend felállításában. A fejlesztőknek az MDASH nevű eszköz GitHub-kódszkennelési riasztásként jelzi a kriptográfiai kockázatokat.

A cég azt javasolja, hogy a szervezetek tartsák frissen rendszereiket, térképezzék fel kriptográfiai függőségeiket, vezessenek be PQC-szabványokra épülő hibrid megoldásokat, és különítsék el azokat a rendszereket, amelyek nem frissíthetők időben. A Microsoft 2027. január végén közöl további részleteket és ütemtervet.

Mások is lépnek. A CyberScoop szerint az amerikai szövetségi kormány 2035-ről 2030-ra hozta előre saját PQC-célját, a NIST gyorsabban vezetné ki a régebbi titkosításokat, a Google és a Cloudflare pedig hasonló vagy rövidebb átállási menetrendet tűzött ki.

## Mit jelent ez a vállalkozásodnak

Ha egy nagy szállító két évvel előrehozza a határidejét, a beszállítók, auditorok és szabályozók általában követik. A Microsoft-termékeket használó cégek sok helyen frissítéssel kapják meg a posztkvantum-védelmet, a saját alkalmazásaik, eszközeik és partnerkapcsolataik azonban maguktól nem változnak. Az első lépés a leltár: hol használ a cég titkosítást, milyen könyvtárakra és tanúsítványokra épít, és mely rendszerek kezelnek olyan adatot, amelynek sok évig titokban kell maradnia. A nem frissíthető rendszereknek, például a régi ipari vagy beágyazott eszközöknek, elkülönítési vagy cseretervre van szükségük.

Forrás: [CyberScoop](https://cyberscoop.com/microsoft-accelerates-post-quantum-cryptography-2027-linux-foundation/), [Windows Report](https://windowsreport.com/microsoft-moves-post-quantum-cryptography-deadline-from-2029-to-2027/)
