---
title: "Ubiquiti opravil 10 chýb v UniFi OS, jedna umožňuje obísť prihlásenie"
description: "Tri chyby sú kritické. Smerovače, brány, rekordéry a úložiská potrebujú UniFi OS 6.1.13 alebo novší. O útokoch zatiaľ nie sú správy."
cover: "/images/library/lib-network-router-2/cover.webp"
coverAlt: "Vnútorné súčiastky bezdrôtového routera"
coverCredit: "Foto: Mk2010 / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Wireless_router,_internal_components_(LevelOne_WBR-6002).jpg"
tags: [it-správy, security]
date: 2026-12-31 07:42
image: /articles/ubiquiti-unifi-os-critical-flaws/share-sk.jpg
---

Spoločnosť Ubiquiti opravila desať bezpečnostných chýb v systéme UniFi OS, na ktorom bežia jej smerovače, brány, videorekordéry a sieťové úložiská. Bezpečnostné oznámenie číslo 075 zverejnila 30. decembra 2026. Tri chyby majú kritické hodnotenie a jedna z nich môže za určitých podmienok umožniť obídenie prihlásenia.

Ubiquiti neinformuje o žiadnych útokoch, ktoré by tieto chyby zneužívali. Bezpečnostná firma Arctic Wolf do 30. decembra nenašla ani verejne dostupný kód na ich zneužitie.

## Tri kritické chyby

- **CVE-2026-162357 (9,0 bodu z 10)** je obídenie prihlásenia. Relácie nie sú správne oddelené, takže za určitých podmienok sa do zariadenia dostane bez účtu aj ten, kto naň dosiahne cez sieť.
- **CVE-2026-162355 (9,6)** dovolí používateľovi s nízkymi právami čítať citlivé informácie. Pomocou nich možno meniť účty v pripojenom externom adresári.
- **CVE-2026-162356 (9,6)** má rovnaký dosah a jej príčinou je chýbajúca kontrola oprávnení.

Dve chyby s najvyšším hodnotením vyžadujú existujúci účet s nízkymi právami. Obídenie prihlásenia má nižšie skóre, účet však nepotrebuje.

## Ostatných sedem

Štyri chyby majú vysoké hodnotenie. Útočník si cez ne môže zvýšiť práva v zariadení, meniť používateľské účty a nastavenia adresára alebo bez povolenia spustiť obnovu systému.

Tri chyby sú stredne závažné. Jedna z nich, CVE-2026-162362, sa týka každého, kto kupuje alebo predáva použité zariadenia. Prístup alebo niektoré nastavenia môžu prežiť aj obnovenie do výrobného stavu. Zvyšné dve sú chyba databázy, cez ktorú môžu uniknúť údaje, a chyba, pre ktorú si používateľ ponechá práva, ktoré mu mali byť odobraté.

## Ktoré verzie sú bezpečné

- **UniFi OS 6.1.13 alebo novší** pre Dream Machine, Dream Router, Dream Wall, Cloud Gateway, Cloud Key, Enterprise Firewall, videorekordéry a sieťové úložiská. Zraniteľné sú verzie do 6.1.12 vrátane.
- **UniFi OS 5.2.18 alebo novší** pre Express 7.
- **UniFi OS Server 6.0.27 alebo novší,** ak softvér prevádzkujete na vlastnom stroji.

Chyby nahlásili William Berthier a Rafael Cardoso Lino z Dague Offensive, Le Nguyen Khang, bugbunny.ai a používateľ s prezývkou @mrea-st.

Nie je to prvý veľký balík opráv v tomto roku. V júli Ubiquiti zverejnil [25 chýb v produktoch UniFi](https://securityboulevard.com/2026/07/ubiquiti-discloses-25-security-flaws-across-unifi-ecosystem/).

## Čo to znamená pre vašu firmu

Zariadenia UniFi sú obľúbené v malých kanceláriách, obchodoch a hoteloch. Brána rozhoduje o tom, kto sa dostane do siete, a chyba v nej preto ohrozuje všetko, čo je za ňou.

- **Aktualizujte hneď.** Otvorte správu UniFi, skontrolujte verziu UniFi OS a nainštalujte aktualizáciu. Sieť môže na pár minút vypadnúť, urobte to preto mimo pracovného času a vopred si uložte zálohu.
- **Nezabudnite na menšie zariadenia.** Cloud Key, rekordéry a úložiská majú vlastnú verziu UniFi OS.
- **Zatvorte prístup zvonka.** Stránka správy nemá byť otvorená celému internetu. Na vzdialenú správu používajte VPN.
- **Prejdite si účty.** Zmažte starých používateľov a skontrolujte práva správcov, najmä ak je UniFi napojené na firemný adresár.
- **Opýtajte sa svojho správcu IT.** Ak sieť spravuje niekto iný, vyžiadajte si písomné potvrdenie nainštalovanej verzie.

Ak ste kúpili použité zariadenie, najprv ho aktualizujte a pred nasadením ho znova obnovte do výrobného stavu.

Zdroj: [The Hacker News](https://thehackernews.com/2026/12/ubiquiti-patches-critical.html), [Arctic Wolf](https://arcticwolf.com/resources/blog/multiple-critical-and-high-severity-vulnerabilities-in-ubiquiti-unifi-os/)
