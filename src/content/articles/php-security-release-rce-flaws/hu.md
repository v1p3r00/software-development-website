---
title: "Újabb biztonsági frissítést adott ki a PHP, négy távoli kódfuttatásra alkalmas hibát javít"
description: "A decemberi PHP-frissítések négy 9,2-es súlyosságú memóriahibát, egy PHP-FPM jogosultság-emelést és egy lemezt teleíró hibát javítanak."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Hálózati switchek patchkábelekkel"
coverCredit: "Fotó: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [it-hírek, biztonság, php, webfejlesztés]
date: 2026-12-18 07:42
image: /articles/php-security-release-rce-flaws/share-hu.jpg
---

A PHP projekt újabb biztonsági frissítéseket adott ki, nagyjából két hónapon belül már a harmadik jelentős biztonsági kiadást. A The Hacker News 2026. december 17-i beszámolója szerint a javítások hat sebezhetőséget érintenek: négy távoli kódfuttatáshoz vezethet, egy a PHP-FPM-ben jogosultság-emelést tesz lehetővé, egy pedig teleírhatja a lemezt. A nyilvános webszervereken PHP-t futtatóknak érdemes mielőbb frissíteniük.

## A hibák

Négy hiba CVSS-pontszáma 9,2:

- **CVE-2026-129481**: a munkamenetek takarításakor kiváltható use-after-free hiba. A The Hacker News szerint a CVE-2026-109619 hiányos javítása, amely az októberi kiadás egyik, korlátozottan már aktívan kihasznált hibája.
- **CVE-2026-129496**: use-after-free az időzóna-gyorsítótárban, amelyet nem hitelesített távoli támadó is elérhet. A kihasználáshoz egy adott indítási diagnosztika, fájlba írt hibanapló és egy korai kérésdiagnosztika kell.
- **CVE-2026-129182**: use-after-free, amelyet az utolsó végzetes hiba hívási láncának újratöltése okoz. Ez a PHP 8.5-öt érinti.
- **CVE-2026-150691**: hiányos takarítás, amely memóriasérüléshez vezet, ha egy folyamatot kódfordítás közben állítanak le.

További kettő egészíti ki a listát. A **CVE-2026-129291** (CVSS 8,8) olyan use-after-free hiba, amellyel egy jogosultság nélküli PHP-FPM worker felett irányítást szerző támadó az FPM fő folyamataként, jellemzően rootként futtathat parancsot. A **CVE-2024-8928** (CVSS 8,7) miatt nem hitelesített kérések meghiúsíthatják az indulást és ideiglenes fájlokat hagyhatnak hátra, ami teleírhatja a lemezt vagy elfogyaszthatja az inode-okat.

## Melyik verziót kell telepíteni

A javítások több alverzió között oszlanak meg. A közleményekben szereplő legújabb verziók a PHP 8.2.37, 8.3.38, 8.4.29, 8.5.14 és 8.6.1. A The Hacker News megjegyzi, hogy a már nem támogatott 8.1-es ágban, a 8.1.20-tól 8.1.34-ig terjedő verziókra nincs javítás a CVE-2026-129291-hez. A PHP projekt a hat új hiba aktív kihasználásáról nem számolt be.

## Mozgalmas ősz a PHP biztonságában

Ez a kiadás két másikat követ. Október 21-én a PHP előrehozott egy sürgősségi kiadást, miután a részletek egy nappal korábban kiszivárogtak. Az a frissítés két kritikus, egyaránt 9,2-es hibát javított (CVE-2026-109618 és CVE-2026-109619), amelyeket a Wiz Research augusztusban jelentett. A Notebookcheck szerint leginkább az Apache-modulként (mod_php) futó PHP-t használó szerverek voltak érintettek, mert a PHP alapértelmezett memória- és bemeneti korlátok mellett igazolta a teljes kódfuttatást mod_php-n.

Egy hónappal később, november 19-én a PHP 8.5.13, 8.4.28, 8.3.37 és 8.2.36 a BleepingComputer szerint 18 CVE-t javított, köztük egy kritikus PHP-FPM request smuggling hibát. A decemberi hibák egyike most egy korábbi javítást tesz teljessé.

## Mit jelent ez a vállalkozásodnak

- A PHP ma is rengeteg weboldalt, webáruházat és belső eszközt hajt. Minden szervert és konténerképet ellenőrizni kell, nem csak a fő webszervert.
- Frissíts a saját ágad legújabb kiadására. A Linux-disztribúciók gyakran régebbi verziószám alatt adják ki a javításokat, ezért a változásnaplóban a CVE-azonosítókat kell keresni.
- A PHP 8.1-en vagy régebbin futó rendszerek már nem kapnak támogatást. Tervezd meg a frissítést, vagy válassz olyan szolgáltatót, amely visszaportolt javításokat ad.
- A PHP-FPM ne legyen elérhető nem megbízható hálózatokról, és érdemes átnézni, be vannak-e kapcsolva éles környezetben a diagnosztikai és naplózási opciók.

Forrás: [The Hacker News](https://thehackernews.com/2026/12/php-patches-four-potential-rce-flaws.html), [Notebookcheck](https://notebookcheck.net/PHP2Shell-Critical-PHP-flaws-hit-mod_php-servers-hardest.1430514.0.html), [BleepingComputer](https://bleepingcomputer.com/news/security/php-security-updates-fix-18-flaws-including-critical-rce-bugs)
