---
title: "A GitHub szerint a májusi betörés mintegy 4300 belső tárolót érintett, és vállalati ügyféladatok is kiszivárogtak"
description: "A GitHub 3800-ról 4300-ra emelte az ellopott belső tárolók számát, és megerősítette, hogy egyes vállalati ügyfelek által átadott adatok is érintettek."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Hálózati switchek patchkábelekkel"
coverCredit: "Fotó: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [it-hírek, biztonság, github, supply-chain]
date: 2026-12-12 07:49
image: /articles/github-internal-repos-breach/share-hu.jpg
---

A GitHub újabb jelentést tett közzé a belső rendszereit 2026 májusában ért betörésről: eszerint a támadók mintegy 4300 belső tárolót (repositoryt) másoltak le, nagyjából 500-zal többet, mint amennyit a cég először megerősített. A Microsoft tulajdonában lévő kódtároló platform csütörtökön kiadott frissítésében azt is elismerte, hogy az ellopott anyagok között voltak olyan adatok, amelyeket vállalati ügyfelek adtak át a GitHubnak. Ezek az adatok a GitHub saját belső tárolóiban voltak, nem az ügyfelek fiókjaiban.

A The Hacker News szerint a GitHub közölte: „az ügyfelek vállalati környezeteiben, szervezeteiben vagy tárolóiban tárolt adatokat nem érintette” az incidens (No data hosted within customer enterprises, organizations, or repositories was impacted). Azt nem árulta el, hány ügyfelet érint az ügy, a kiszivárgást korlátozottnak nevezi.

## Milyen adatok szivárogtak ki

A The Hacker News szerint az ügyfelekhez köthető adatok főként üzemeltetési és adminisztratív nyilvántartások: fiókbeállítással, ügyfélszolgálattal, platformadminisztrációval és konfigurációval kapcsolatos rekordok. Ezek egy része neveket és üzleti elérhetőségeket is tartalmaz. A GitHub az érintett szervezeteket a kijelölt biztonsági kapcsolattartóikon keresztül értesítette. Akiket nem kerestek meg, azokról nem volt ügyféladat az átvizsgált anyagban.

Az egyik lemásolt tárolóban volt az a privát kulcs, amellyel a GitHub az Enterprise Server frissítőcsomagjait írja alá. A cég ezt májusban lecserélte, a kulcscseréhez szükséges útmutatót május 26-án küldte ki. Visszaélésről nem tud, de a saját üzemeltetésű GitHub Enterprise Server rendszergazdáinak, akik még nem álltak át az új kulcsra, most kell megtenniük.

## Hogyan jutottak be a támadók

A behatolás egy szoftverellátási lánc elleni támadással indult. Május 11-én 42 `@tanstack/*` npm-csomag rosszindulatú változata hitelesítő adatokat lopott azokról a gépekről, amelyekre telepítették. Május 18-án a támadó egy ellopott tokennel közzétette a VS Code-hoz készült Nx Console bővítmény fertőzött, 18.95.0-s verzióját. Ezt az automatikus frissítés telepítette egy GitHub-alkalmazott laptopjára.

A kártevő ellopta az alkalmazott GitHub CLI OAuth tokenjét. Ezzel és feltört botfiókok hitelesítő adataival a támadó belső tárolókat másolt le, és 11 tárolóban jogosulatlan GitHub Actions munkafolyamatokat futtatott, amelyek kiírták az elérhető titkos kulcsokat. A BleepingComputer szerint a támadók a GitHub belső API-ját és Slack-munkaterét is átfésülték titkok után kutatva.

A fertőzött bővítményt CVE-2026-48027 azonosítóval, 9,3-as CVSS pontszámmal tartják nyilván, és május 27. óta szerepel a CISA aktívan kihasznált sérülékenységeket tartalmazó katalógusában. Az első tiszta kiadás a 18.100.0. Aki a 18.95.0-s verziót telepítette, annak minden olyan hitelesítő adatot le kell cserélnie, amelyet az a gép elérhetett.

A GitHub május 20-án hozta nyilvánosságra az incidenst. Egy nappal korábban egy magát TeamPCP-nek nevező kiberbűnözői csoport egy fórumon azt állította, hogy mintegy 4000 privát GitHub-tároló van a birtokában, és legalább 50 000 dollárt kért érte. A GitHub ezt az állítást a saját megállapításaival „nagyjából egybevágónak” (directionally consistent) nevezte, de hivatalosan nem nevezte meg a támadót.

## A GitHub válaszlépései

A GitHub szerint a behatolást május 23-ra megfékezték. Lecserélték és visszavonták a hitelesítő adatokat, újratelepítették az érintett laptopokat, és kijavítottak néhány hibát, amelyet az ellopott kód átvizsgálása során találtak. Június 10. óta mintegy 1950 belső tárolóban kötelező a külső GitHub Actions teljes commit SHA-ra rögzítése.

Folyamatban van még egy VS Code-bővítmény engedélylista, a szokatlanul viselkedő tokenek automatikus visszavonása, a nem törölhető munkafolyamat-naplók bevezetése és a Slack-integrációk szigorítása. A GitHub nem számít további hatásra, és ha ez változik, közvetlenül megkeresi az ügyfeleket.

## Mit jelent ez a vállalkozásodnak

Az eset megmutatja, hogy egyetlen feltört fejlesztői eszközből hogyan lehet eljutni egy nagy platform központi rendszereihez. Egy megmérgezett npm-csomagból fertőzött szerkesztőbővítmény lett, abból pedig egy ellopott token egyetlen laptopon. Ha a csapatod automatikusan frissülő VS Code-bővítményeket vagy npm-csomagokat használ, ugyanez a lánc rád is vonatkozik.

Amit most érdemes megtenned: nézd meg, telepítette-e valaki a csapatodban az Nx Console 18.95.0-t, és ha igen, cseréld le a hitelesítő adatokat. Ha GitHub Enterprise Servert üzemeltetsz, ellenőrizd, hogy az új frissítés-aláíró kulcs a helyén van. A külső GitHub Actions lépéseket tagek helyett commit SHA-ra rögzítsd, és tekintsd át, milyen bővítményeket telepíthetnek a fejlesztők. Ha a GitHub megkereste a biztonsági kapcsolattartódat, nézd át, milyen fiók- és ügyfélszolgálati adatokat osztottál meg a céggel.

Forrás: [The Hacker News](https://thehackernews.com/2026/12/github-confirms-enterprise-customer.html), [BleepingComputer](https://www.bleepingcomputer.com/news/security/github-says-hackers-breached-4-300-internal-repos-in-may-incident/)
