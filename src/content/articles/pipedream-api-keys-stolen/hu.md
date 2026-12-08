---
title: "API-kulcsokat loptak a Pipedreamtől, a szolgáltatás leállt"
description: "A támadó egy munkaterület-meghívási hibán keresztül lopott el statikus API-kulcsokat. A Perplexity kikapcsolta a Pipedreamre épülő összekötőit."
cover: "/images/library/lib-security-hacker-conf/cover.webp"
coverAlt: "Csapatok egy capture-the-flag hackerversenyen a DEF CON-on"
coverCredit: "Fotó: Tony Webster / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:DARPA_Cyber_Grand_Challenge_CTF_(Capture_the_Flag)_at_DEF_CON_24.jpg"
tags: [ai-hírek, kiberbiztonság]
date: 2026-12-08 16:00
---

A Pipedream, amely API-kon keresztül alkalmazásokat és MI-ágenseket köt össze több ezer külső szolgáltatással, teljesen lekapcsolta a szolgáltatását, miután egy támadó egyes ügyfelek statikus API-kulcsait ellopta. Az incidens a Perplexityt is érintette, amely kikapcsolta a Pipedreamre épülő csatlakozóit.

## Hogyan zajlott a támadás

A Pipedream saját idővonala szerint a támadó december 2-án először a fejlesztői környezetébe jutott be, és lemásolt némi kódot. A Pipedream ezt még aznap észlelte, és lépéseket tett a megfékezésére.

December 3-án a támadó a Pipedream munkaterület-meghívó rendszerének egy másik hibáját kihasználva korlátozott számú ügyfél-munkaterülethez csatlakozott. Innen statikus API-kulcsokat szerzett meg, és egyes végfelhasználók nevében harmadik féltől származó rendszereket hívott meg. A Pipedream megszüntette a hozzáférést, lecserélte a hitelesítő adatokat, és külső igazságügyi informatikai szakértőket vont be.

December 4-én a Pipedream újabb visszajutási kísérleteket észlelt, és lekapcsolta a szolgáltatást. Állapotoldalán súlyos kiesést jelzett a nyilvános API-k, a háttérszolgáltatások, a munkafolyamatok és az integrációk esetében. December 5-én újabb tájékoztatást tett közzé.

## Kiket érint

A Pipedream nem közölte az érintett ügyfelek számát. Csak annyit mondott, hogy korlátozott számú munkaterület érintett, és naplói alapján azonosítani tudja, mely ügyfeleket érte támadás. Arra kérte ezeket az ügyfeleket, hogy értesítsék saját érintett végfelhasználóikat, és közölte, hogy felkéri a szolgáltatókat az érintett végfelhasználói API-kulcsok visszavonására.

A kulcstípusok közötti különbség itt fontos. A statikus API-kulcsok hosszú életű titkok, amelyek addig működnek, amíg valaki vissza nem vonja őket. Az OAuth-tokeneket ezzel szemben bejelentkezési folyamat során adják ki, hatókörük korlátozható, és lejárnak.

## A Perplexity kikapcsolja a csatlakozókat

A Perplexity elővigyázatosságból kikapcsolta a Computer nevű termékében a Pipedreamre épülő csatlakozókat. Közölte, hogy a Pipedreamen tárolt statikus API-kulcsokkal összefüggő rosszindulatú tevékenységet észlelt, de jelenleg semmi nem utal arra, hogy a felhasználók OAuth-tokenjei érintettek lennének. A Perplexity által tárolt felhasználói adatok és hitelesítő adatok nem sérültek, webes és alkalmazásos szolgáltatásai elérhetők maradtak. A csatlakozók a legutóbbi frissítéskor is ki voltak kapcsolva.

A Perplexity azt tanácsolta mindenkinek, aki ezeken a csatlakozókon keresztül statikus API-kulcsot kapcsolt be, hogy azonnal cserélje le. Ugyanez a tanács érvényes minden Pipedream-felhasználóra, aki kulcsokat tárolt a platformon.

Az incidens az MI-eszközök egyre nagyobb kockázatára mutat rá. A sok szolgáltatáson egyszerre dolgozó ágensek olyan integrációs platformokra támaszkodnak, amelyek rengeteg hitelesítő adatot tárolnak, és ez vonzó célponttá teszi őket.

Lásd a [Perplexity incidensoldalát](https://status.perplexity.com/incidents/01M915PACNW98P5015NZ4NTQHE). Erről írt még az [AI Is Going Just Great](https://www.aiisgoingjustgreat.com/e/2026-12-06-pipedream-shuts-down-its-entire-integration-platform-after-breach-exposes-end-users-api-keys-includi).

Forrás: [AI.info](https://ai.info/news/pipedream-offline-api-key-breach), 2026. december 7.
