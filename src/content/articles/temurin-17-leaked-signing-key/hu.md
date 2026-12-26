---
title: "Kiszivárgott Adoptium-kulccsal írtak alá egy módosított Java 17 letöltési bejegyzést"
description: "A Temurin JDK 17 piactéri bejegyzése négy percig külső szerverre mutatott. A kiadott fájlok nem változtak, de a projekt lekapcsolta az API-ját."
cover: "/images/library/lib-security-locks/cover.webp"
coverAlt: "Zárnyitó szerszámok készlete"
coverCredit: "Fotó: Lukkojaska / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Rake_Lock_Picks.png"
tags: [it-hírek, security, java]
date: 2026-12-26 07:22
image: /articles/temurin-17-leaked-signing-key/share-hu.jpg
---

Támadók megszerezték az Eclipse Adoptium egyik aláírókulcsát. Ez a projekt készíti a széles körben használt Temurin Java-disztribúciót. A kulccsal december 24-én aláírtak egy módosított bejegyzést a projekt piacterén. A Temurin JDK 17.0.21.1+2 64 bites linuxos változatának bejegyzése valamivel több mint négy percig egy külső szerverre mutatott.

Magukhoz a Temurin-fájlokhoz az esetet vizsgáló biztonsági cégek szerint nem nyúltak. Az Adoptium még aznap este megerősítette az incidenst. Közlése szerint minden érintett kulcsot és jelszót lecserélt, az Adoptium API-t pedig a vizsgálat idejére elővigyázatosságból lekapcsolta.

## Mi történt

A módosítást az adoptium-bot, a projekt automatikus fiókja végezte. UTC szerint 15:26-kor nyitotta meg és fogadta el a változtatást, emberi ellenőrzés nélkül. Ugyanez a fiók 15:31-kor vissza is vonta.

Nem tudni, hogy a piactér egyáltalán kiszolgálta-e bárkinek a módosított bejegyzést. A fájlnév és az SHA-256 ellenőrzőösszeg nem változott, így az a program, amely ellenőrzi az összeget, elutasította volna a külső szerverről érkező eltérő fájlt.

A kulcs néhány órával korábban szivárgott ki. A SafeDep biztonsági cég szerint a projekt nyilvános kódtáraiban futó automatikus feladatok jelszavakat és kulcsokat írtak ki bárki által olvasható naplókba. Olyan formában tették, amelyet az automatikus kitakarás nem ismert fel. A piactéri kulcson kívül a Docker Hub, a Jenkins és az Artifactory hozzáférései is a célpontok között voltak.

A StepSecurity szerint a hamisított piactéri aláírások bizonyítják, hogy az aláírókulcsot megszerezték.

## Ami még nem világos

- Hogyan vették át az irányítást a két botfiók felett.
- Sikerült-e a támadóknak kódot futtatniuk a projekt Jenkins buildszerverein.
- Mikor tér vissza a letöltési API. A december 25-i cikk szerint erre nem adtak időpontot.
- Biztonsági teszt volt-e az egész. Az egyik módosítás megjegyzésében engedélyezett behatolási teszt szerepelt, de ezt senki sem erősítette meg.

A piactéri kulcs csak a bejegyzéseket írja alá. A Temurin kiadásaihoz külön GPG-aláírás tartozik. A StepSecurity hat Java-verzió legfrissebb buildjeinél nem talált december 8. utáni módosítást a kiadott fájlokban.

## Mit tegyél, ha Temurint használsz

- Ha december 24-én a piactéren keresztül töltötted le a JDK 17.0.21.1+2 linuxos változatát, vesd össze az SHA-256 összegét és a GPG-aláírását a GitHubon lévő hivatalos kiadással.
- A StepSecurity azt tanácsolja, hogy a packages.adoptium.net címről ne telepíts és ne frissíts, amíg a projekt meg nem erősíti, hogy átvizsgálta a csomagtárat.
- A GitHub Actions setup-java lépése az Adoptium API-n keresztül tölti le a Temurint, ezért a buildek hibára futhatnak, amíg az nem elérhető. A 6-os verzióban állítsd be a `verify-signature: true` értéket, mert nélküle a sikertelen ellenőrzés csak figyelmeztetés.
- A hivatalos eclipse-temurin Docker-képet a Docker készíti, és a cikkben leírt utolsó ellenőrzéskor nem volt rajta változás.

## Mit jelent ez a vállalkozásodnak

A Datadog megfigyelőcég júniusi mintájában az éles Java-szolgáltatások 35 százaléka Temurint használt, többet, mint bármely más Java-disztribúciót. Ha a céges szoftvered Javában készült, jó eséllyel ez fut alatta.

Egy korábban telepített Javát emiatt nem kell lecserélned. Két dolgot kérdezz meg a fejlesztőidtől: töltöttek-e le bármit az Adoptiumtól december 24-én, és ellenőrzik-e a buildek az aláírásokat és az ellenőrzőösszegeket. Az eset azt is mutatja, miért nem kerülhet jelszó vagy kulcs a buildnaplókba, és miért nem hagyhatja jóvá egy botfiók a saját módosításait.

Forrás: [The Hacker News](https://thehackernews.com/2026/12/leaked-adoptium-key-used-to-sign.html)
