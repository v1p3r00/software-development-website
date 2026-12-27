---
title: "Útočník využil firewall univerzity na preverenie viac ako 351 000 webov na WordPresse"
description: "Censys vystopoval kampaň k firewallu OPNsense na indonézskej univerzite. Zadné vrátka sa potvrdili na šiestich weboch piatich organizácií."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Sieťové prepínače s prepojovacími káblami"
coverCredit: "Foto: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [it-správy, security, wordpress, web]
date: 2026-12-27 07:26
image: /articles/wordpress-scan-university-firewall/share-sk.jpg
---

Útočník zneužil firewall indonézskej univerzity na hľadanie zraniteľných webov na WordPresse, zistila bezpečnostná firma Censys. Zariadenie používal od 22. decembra 2026. V zoznamoch bolo viac ako 351 000 webov, napísal 25. decembra The Hacker News.

Potvrdené škody sú oveľa menšie. Censys našiel takzvaný web shell, teda skrytú stránku na ovládanie webu zvonka, na šiestich weboch piatich organizácií.

## Z firewallu sa stala základňa

Na zariadení beží OPNsense, bezplatný firewallový systém postavený na FreeBSD. Firewall má útočníkov držať vonku. V tomto prípade na ňom bol pracovný priečinok útočníka aj škodlivé súbory a prichádzali naň odpovede skúšaných webov.

Censys mohol obsah preskúmať, pretože priečinok bol verejne prístupný. Obsahoval 1 103 súborov, medzi nimi 424 skriptov v Pythone, 50 shellových skriptov a 15 skompilovaných skenerov.

## Cieľom boli formuláre na nahrávanie

Útočník hľadal doplnky, ktoré umožňujú nahrávať súbory:

- Drag and Drop Multiple File Upload for Contact Form 7 na viac ako 351 000 weboch
- Forminator na 54 029 weboch
- File Manager na 24 995 weboch

Ak doplnok nahrávané súbory poriadne nekontroluje, na server sa namiesto obrázka alebo dokumentu môže dostať program. V tejto kampani to bol web shell známy ako Alfa Team. Správy o úspešných prienikoch chodili útočníkovi cez Telegram.

Sada nástrojov odkazuje na 14 zraniteľností zverejnených v roku 2026 a na niekoľko chýb v doplnkoch, ktoré nemajú číslo CVE.

Medzi zasiahnutými je firma na testovanie DNA, poradenská firma pre pracoviská, projekt na popularizáciu vedy a softvérová firma s dvoma ukážkovými webmi. Mnohé ďalšie ciele už mali doplnky opravené.

## Jedno čistenie nestačilo

Na niektorých weboch škodlivý súbor mazalo čistenie spúšťané každú hodinu a útočník ho nahral znova. Kópie uložil aj mimo priečinkov, ktoré čistenie pokrývalo. Zmazanie jedného podozrivého súboru teda nie je dôkazom, že je web čistý.

## Stopy po AI, páchateľ neznámy

Sedem skenerov obsahuje cestu, ktorá ukazuje na OpenCode, nástroj na programovanie s AI. Podľa článku to naznačuje, že pri ich tvorbe pomáhala umelá inteligencia.

Páchateľ známy nie je. V súboroch je používateľské meno alireza a časové pásmo zodpovedajúce Iránu, oboje sa však dá ľahko sfalšovať.

## Čo to znamená pre vašu firmu

Web malej firmy sa na takýto zoznam môže dostať len preto, že používa určitý doplnok. Skeneru nezáleží na tom, komu web patrí.

- Aktualizujte WordPress a všetky doplnky a nepoužívané odstráňte.
- Overte, či váš kontaktný formulár nahrávanie súborov naozaj potrebuje. Ak nie, vypnite ho.
- Požiadajte poskytovateľa hostingu alebo vývojárov, aby v priečinkoch na nahrávanie zakázali spúšťanie súborov PHP.
- Ak web shell nájdete, obnovte web z čistej zálohy, zmeňte všetky heslá a hľadajte neznáme účty správcov.
- Aktualizujte aj samotný firewall a jeho správu nenechávajte prístupnú z internetu.

Zdroj: [The Hacker News](https://thehackernews.com/2026/12/attacker-abuses-universitys-firewall-in.html)
