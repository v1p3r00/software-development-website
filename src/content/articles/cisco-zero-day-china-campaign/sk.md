---
title: "Čínski štátni hackeri zneužívajú zero-day chybu v Cisco"
description: "Výskumníci našli stovky zraniteľných zákazníkov."
cover: "/images/library/lib-security-hacker-conf/cover.webp"
coverAlt: "Tímy na hackerskej súťaži capture-the-flag na DEF CON"
coverCredit: "Foto: Tony Webster / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:DARPA_Cyber_Grand_Challenge_CTF_(Capture_the_Flag)_at_DEF_CON_24.jpg"
tags: [it-správy, bezpečnosť, zraniteľnosti, APT]
date: 2025-12-19 22:15
---

Stovky zákazníkov Cisco sú vystavené hackerskej kampani, ktorú Cisco pripisuje hackerom s podporou čínskej vlády, ukazujú údaje organizácií skenujúcich internet. TechCrunch 19. decembra 2025 informoval, že útočníci zneužívajú zero-day zraniteľnosť CVE-2025-20393, na ktorú zatiaľ neexistuje oprava.

## Čo je zasiahnuté

Podľa bezpečnostného upozornenia Cisco je chyba v softvéri viacerých produktov vrátane Cisco Secure Email Gateway a Secure Email and Web Manager. Systémy sú zraniteľné, len ak sú dostupné z internetu a majú zapnutú funkciu "spam quarantine". Ani jedno nie je predvolené nastavenie.

Cisco kampaň zverejnilo v stredu 17. decembra. Podľa jeho analytickej jednotky Talos útoky prebiehajú minimálne od konca novembra 2025.

## Koľko systémov

Cisco neuviedlo, koľko zákazníkov bolo napadnutých alebo môže byť zraniteľných. Podľa Shadowserver Foundation (vedenie: Piotr Kijewski) ide skôr o stovky ako o tisíce či desaťtisíce systémov a rozsiahla aktivita nie je viditeľná, pravdepodobne preto, že útoky sú cielené. India, Thajsko a USA mali spolu niekoľko desiatok zasiahnutých systémov. Spoločnosť Censys zaznamenala 220 e-mailových brán Cisco dostupných z internetu.

## Bez opravy

Oprava zatiaľ nie je. Pri už napadnutých systémoch Cisco odporúča zariadenia znovu postaviť od základu, čo považuje za jedinú schodnú cestu, ako odstrániť mechanizmus, ktorým si útočníci udržiavajú prístup.

Zdroj: [TechCrunch](https://techcrunch.com/2025/12/19/hundreds-of-cisco-customers-are-vulnerable-to-new-chinese-hacking-campaign-researchers-say/), 19. decembra 2025
