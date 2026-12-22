---
title: "Fiókok eltérítésével hozzák összefüggésbe a Keycloak 9,6-os hibáját, a javítás a 26.8.3-as verzió"
description: "A CVE-2026-127227 hibával egy külső fiókkal belépő támadó más fiókjába, akár az adminisztrátoréba is bejuthat. A kihasználást hivatalosan még nem erősítették meg."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Lakat és lánc egy régi ajtón"
coverCredit: "Fotó: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-hírek, security, keycloak, open-source]
date: 2026-12-22 07:43
image: /articles/keycloak-flaw-account-hijack/share-hu.jpg
---

Olyan támadásokat vizsgálnak incidenskezelő szakemberek, amelyekben a behatolók a Keycloak kritikus hibáján át juthattak be. A Keycloak széles körben használt, nyílt forráskódú beléptetőszerver. Az esetről december 20-án a BleepingComputer számolt be a Rescana biztonsági cég összefoglalója szerint. A CVE-2026-127227 azonosítójú hiba súlyossága 9,6 a tízes skálán, és a december 15-én megjelent Keycloak 26.8.3 javítja.

## Hogyan működik a hiba

A Keycloakba más szolgáltatónál vezetett fiókkal is be lehet lépni, például egy partnercég beléptetőrendszerén át. Ezt nevezik identitásközvetítésnek. Az ilyen belépés után a Keycloak további lépéseket is kérhet. A sebezhető verziók feljegyzik, hogy ezek a lépések megtörténtek, azt viszont nem, hogy melyik felhasználó végezte el őket.

Így az a támadó, akinek érvényes fiókja van az összekapcsolt szolgáltatónál, egy másik helyi felhasználó nevében is beléphet. Ez az adminisztrátorokra is igaz, és sem az áldozat jelszava, sem a második hitelesítési lépés nem kell hozzá. A Keycloak üzleti változatát fejlesztő Red Hat szerint „a hiba azokat a telepítéseket érinti, ahol külső identitásközvetítés van beállítva”.

## Mit tudni a kihasználásáról

A bizonyítékok hiányosak. A Keycloak korlátozott naplózása miatt nehéz igazolni, hogy valóban ez a hiba volt a belépési pont. Egy december 17-i Hacker News-bejegyzés bizonyíték nélkül állított aktív kihasználást, a címét később átírták.

A Rescana december 21-én frissített cikke szerint sem a Red Hat, sem a Keycloak projekt, sem a holland NCSC-NL kiberbiztonsági központ, sem az amerikai CISA nem erősített meg támadást. Az NCSC-NL ugyanakkor azt közölte, hogy nyilvánosan elérhető a hiba kihasználását bemutató kód, ez pedig megkönnyíti a támadások előkészítését.

## Melyik verzió javított

- **Keycloak:** 26.8.3. A 26.8.2 biztosan érintett, a korábbiakról ezt feltételezik.
- **Red Hat build of Keycloak 26.4:** 26.4.19
- **Red Hat build of Keycloak 26.6:** 26.6.10
- **Red Hat Single Sign-On 7.6:** 7.6.15

A Red Hat nem adott ki áthidaló megoldást, vagyis frissíteni kell. Ugyanez a Keycloak-kiadás összesen 37 biztonsági hibát szüntet meg, ebből 14-et a függőségek frissítésével. Köztük van a 8,1-es besorolású CVE-2026-114461, amellyel a támadó jelszó nélküli belépés közben az áldozat személyazonosságára válthat. A hozzáférési kulcsok titkosítását nem törték fel, a hiba a szerver logikájában volt.

A fő hibát november 12-én jelentették a Red Hatnek. A felfedezők Eldar Zeynalli, a GMO Flatt Security munkatársa és Gokulnath Rajendran.

## Mit jelent ez a vállalkozásodnak

A beléptetőszerver minden hozzá kapcsolt alkalmazás ajtaját nyitja, ezért egyetlen eltérített adminisztrátori fiók mindegyiket veszélybe sodorhatja. Kérdezd meg a fejlesztődet vagy a tárhelyszolgáltatódat, hogy használja-e valamelyik rendszered a Keycloakot, mert gyakran más termékekbe és ügyfélportálokba építve fut.

Ha nálad is működik, frissíts most, utána pedig szüntess meg minden munkamenetet, mert a frissítés a már nyitottakat nem zárja be. Nézd át a november óta történt adminisztrátori belépéseket, főleg azokat, amelyek külső szolgáltatón át érkeztek. Ha nem tudsz azonnal frissíteni, a Rescana azt javasolja, hogy kapcsold ki a nélkülözhető külső szolgáltatókat, és korlátozd a Keycloak elérését a nem megbízható hálózatokból. Az eseménynaplózást is kapcsold be, hogy később vissza tudd követni a történteket.

Forrás: [Rescana](https://www.rescana.com/post/keycloak-cve-2026-127227-identity-brokering-account-takeover-upgrade-now), [Security Boulevard](https://securityboulevard.com/2026/12/keycloak-flaws-let-a-brokered-login-become-a-realm-admin/)
