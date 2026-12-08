---
title: "Tervezési hibákat találtak a nagy jelszókezelőkben"
description: "Az ETH Zürich szerint a szerverek feltörésekor a széfek is veszélybe kerülhetnek."
cover: "/images/library/lib-security-cctv/cover.webp"
coverAlt: "Térfigyelő kamera egy oszlopon"
coverCredit: "Fotó: Holzklöppel / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Surveillance_camera_in_K%C3%B6nigsdorf.jpg"
tags: [it-hírek, biztonság, jelszavak]
date: 2026-02-17 18:15
---

Az ETH Zürich és a Università della Svizzera italiana kutatói gyengeségeket találtak négy népszerű felhőalapú jelszókezelőben, amelyek lehetővé tehetik, hogy a szolgáltató szerverét irányító támadó elolvassa vagy módosítsa a felhasználók széfjeit. A Help Net Security 2026. február 17-én számolt be a kutatásról. A vizsgálat a Bitwardent, a LastPasst, a Dashlane-t és az 1Passwordöt érintette.

## A fenyegetési modell

A felhőn keresztül szinkronizáló jelszókezelők "zero knowledge" működést ígérnek: a szolgáltató tárolja a titkosított széfet, de nem tudja elolvasni. A kutatók ezt az ígéretet egy olyan támadóval szemben vizsgálták, aki átvette az irányítást a titkosított széfeket tároló szerver felett, például betörés vagy belső ember révén. Több támadáshoz alig vagy egyáltalán nem kell a felhasználó közreműködése, néha elég egy szokásos bejelentkezés vagy szinkronizálás.

## Hány támadás

A csapat 12 támadást ír le a Bitwarden, 7-et a LastPass, 6-ot a Dashlane és 3-at az 1Password ellen. Ezek négy csoportba sorolhatók:

- kulcsletét, amelyet a széf vagy a fiók helyreállításához használnak,
- az egyes széfelemek titkosítása,
- hozzáférési adatok megosztása a felhasználók között,
- visszafelé kompatibilitás a régebbi kliensekkel.

A háttérben a kulcsok hitelesítésének hiánya, a hitelesített titkosítás hiánya, a kulcsok gyenge szétválasztása és a régi kriptográfia támogatása áll. A beszámolóban idézett kutatók között van Kenneth Paterson is, az ETH Zürich alkalmazott kriptográfiai csoportjának vezetője.

## Mit mondanak a gyártók

Mind a négy gyártót hónapokkal a közzététel előtt értesítették, és a hibák egy részét már javították. A beszámoló szerint annak ellenőrzése, hogy egy nyilvános kulcs valóban a megfelelő személyhez vagy eszközhöz tartozik, az egész iparág megoldatlan problémája. Egyik gyártó sem jelezte, hogy a támadásokat ügyfelek ellen használták volna. Az 1Password szerint csapata nem talált új támadási utat a nyilvános biztonsági tanulmányában már leírtakon túl, és az SRP protokoll használatára hivatkozott a bejelentkezésnél. A LastPass, a Dashlane és a Bitwarden saját bejegyzésekben írta le a változtatásait.

## Mit jelent a felhasználóknak

A támadásokhoz a szolgáltató szerverének irányítása kell, így nem a hétköznapi adathalászat vagy a felhasználó gépén futó kártevő jelenti a kockázatot. Azért fontosak, mert a felhőalapú jelszókezelők szolgáltatói vonzó célpontok, ahogy korábbi betörések is mutatták. A kutatók azt javasolják, hogy a kliensek tudjanak kötelező átállást végezni egy új széfformátumra, hogy a régi, gyengébb formátumokat ki lehessen vezetni. A felhasználóknak érdemes frissen tartaniuk a jelszókezelő alkalmazásaikat, hogy megkapják a javításokat.
Erről írt még: [IACR ePrint (tanulmány)](https://eprint.iacr.org/archive/2026/058/1771279946.pdf)

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/02/17/password-managers-weaknesses-vault-attacks/), 2026. február 17.
