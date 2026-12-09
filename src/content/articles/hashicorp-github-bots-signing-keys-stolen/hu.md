---
title: "Leállította új kiadásait a HashiCorp, miután eltérített GitHub-botok aláírókulcsokat loptak"
description: "Két feltört botfiók titokszerző kódot töltött fel 12 HashiCorp-tárolóba. A Terraform és a Vault kiadókulcsai és tokenjei is kiszivároghattak."
cover: "/images/library/lib-security-hacker-conf/cover.webp"
coverAlt: "Csapatok egy capture-the-flag hackerversenyen a DEF CON-on"
coverCredit: "Fotó: Tony Webster / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:DARPA_Cyber_Grand_Challenge_CTF_(Capture_the_Flag)_at_DEF_CON_24.jpg"
tags: [it-hírek, biztonság, devops, felhő]
date: 2026-12-09 07:47
---

A HashiCorp korlátozta az új szoftverkiadásokat, és arra kéri a felhasználókat, hogy függesszék fel az automatikus frissítéseket. Támadók ugyanis átvették az irányítást a cég két GitHub-botfiókja felett, és ezeken keresztül hitelesítő adatokat loptak a build-folyamatokból. Az Aikido biztonsági cég szerint a támadás december 5-én történt, és kiszivároghattak a Terraform, a Vault és más infrastruktúra-eszközök éles kiadásaihoz használt aláírókulcsok, felhős tokenek és publikálási hozzáférések.

A `hc-github-team-secure-vault-core` és a `hashibot-web` nevű fiókok 12 HashiCorp-tárolóba toltak fel ágakat. Ezekben GitHub Actions munkafolyamatok és Go-tesztek voltak, amelyek a CI/CD-környezet titkait gyűjtötték ki. A támadó ideiglenes ágakat hozott létre, pull requestet nyitott, hogy a kód a tesztfeladatokban lefusson, majd az ágak többségét törölte, a pull requesteket pedig rövid időn belül lezárta.

## Mi került a támadókhoz

A BleepingComputer az Aikidóra hivatkozva hat érintett tárolót nevezett meg: a Vaultot, a Packert, a Terraform AWS-, Google Cloud- és Azure-szolgáltatóit, valamint a HashiCorp fejlesztői portálját. A másik hatot nem sorolták fel.

A kiszivárgott adatok között a jelentések szerint éles és tesztkörnyezeti kiadókulcsok, aláírószolgáltatás-hozzáférések, egy Artifactory-token, egy Terraform Registry szinkronizációs token, több GitHub-token és egy Vercel API-token is volt. Ez utóbbival a HashiCorp fejlesztői oldalán a letöltési linkeket és a telepítési útmutatókat is át lehetne írni.

A kártékony kód a titkokat külső szerverekre és webhookokra küldte. Emellett nyilvános futtatási naplókba is kiírta őket, Base64 vagy hexadecimális kódolással, hogy a GitHub automatikus titokelrejtése ne vegye észre.

Az Aikido nem talált kártékony kódot az alapértelmezett és a kiadási ágakon, a megjelent kiadásokban vagy az éles fejlesztői oldalon. A nagyobb gond a jövő: amíg a kulcsokat nem cserélik le, egy érvényes HashiCorp-aláírással ellátott új kiadásban sem lehet automatikusan megbízni.

## Mit mond a HashiCorp

A TechTarget december 8-án arról írt, hogy a HashiCorp HCSEC-2026-64 számon biztonsági közleményt adott ki, és a vizsgálat idejére korlátozta az új kiadásokat. Sem a HashiCorp, sem tulajdonosa, az IBM nem válaszolt a sajtó kérdéseire, és nyilvánosan azt sem erősítették meg, hogy a kulcsokat már lecserélték.

Az Aikido munkatársa, Oliver Smith a TechTargetnek azt mondta, hogy az érintett projektek új kiadásait addig nem érdemes telepíteni, „amíg a HashiCorp meg nem erősíti, hogy a kiszivárgott hitelesítő adatokat lecserélte”.

Az IBM 2025 februárjában 6,4 milliárd dollárért vásárolta meg a HashiCorpot. A cég saját adatai szerint több mint 4800 ügyfele van, köztük a Fortune 500 vállalatainak 85 százaléka.

## Mit jelent ez a vállalkozásodnak

A Terraform-szolgáltatók és a Vault sok cég felhős környezetének középpontjában állnak. A kutatók most ezt javasolják:

- Rögzítsd a jelenlegi verziókat, és kapcsold ki a HashiCorp-eszközök automatikus frissítését.
- Tartsd meg és verziókezeld a Terraform függőségi zárolófájljait, hogy a build ne húzhasson be csendben új szolgáltatót.
- Nézd át a naplókat szokatlan tevékenység után, és várd meg, amíg a HashiCorp megerősíti a kulcscserét.

Az eset arra is figyelmeztet, hogy a sok tárolóba írni tudó botfiókok egyetlen gyenge pontként működhetnek. Érdemes ellenőrizni, mit tudnak feltölteni a saját automatizálási fiókjaink, és milyen titkokat látnak a tesztfeladatok.

Forrás: [BleepingComputer](https://bleepingcomputer.com/news/security/hashicorp-github-breach-exposes-keys-used-to-publish-software), [TechTarget](https://www.techtarget.com/news/hashicorp-tells-users-to-pause-upgrades-after-signing-keys-stolen/876773/), [Aikido](https://aikido.dev/blog/stolen-hashicorp-release-keys-users-at-risk)
