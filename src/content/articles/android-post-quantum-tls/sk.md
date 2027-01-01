---
title: "Android 12 a novší dostáva v januári ochranu spojení pred kvantovými počítačmi"
description: "Podporované telefóny uprednostnia hybridnú výmenu kľúčov odolnú voči budúcim kvantovým počítačom. Používatelia nemusia nič nastavovať."
cover: "/images/library/lib-co-google-hq/cover.webp"
coverAlt: "Sídlo Googlu v Mountain View v Kalifornii"
coverCredit: "Foto: Asoundd / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Googleplex_HQ_(cropped).jpg"
tags: [it-správy, security, gadgets]
date: 2027-01-01 07:33
image: /articles/android-post-quantum-tls/share-sk.jpg
---

Google pripravuje zabezpečené internetové spojenia v Androide na budúce kvantové počítače. Zmena sa na podporované zariadenia s Androidom 12 alebo novším dostáva postupne do konca januára 2027, oznámila firma koncom decembra 2026. Používatelia nemusia meniť žiadne nastavenie.

Aktualizácia sa týka TLS, teda technológie, na ktorú v prehliadači upozorňuje ikona zámku. Používajú ju aj aplikácie pri komunikácii s bankou, obchodom alebo serverom na posielanie správ.

## Čo sa mení v telefóne

Keď telefón otvára zabezpečené spojenie, najskôr sa so serverom dohodne na tajnom kľúči. Android bude pri TLS 1.3 uprednostňovať hybridnú metódu X25519MLKEM768. Skladá sa z dvoch častí:

- X25519, široko používaná klasická metóda
- ML-KEM-768, postkvantový algoritmus štandardizovaný americkým inštitútom NIST

Výhoda spojenia je jednoduchá. Útočník by na získanie kľúča musel prelomiť obe časti.

Novú metódu musí podporovať aj server. Ak ju nepozná, Android použije klasickú. Aj tu sa mení poradie: telefón skúsi najprv P-384, potom X25519 a nakoniec P-256.

## Prečo to Google robí teraz

Najväčšiu obavu vyvoláva útok, pri ktorom niekto šifrovanú komunikáciu zaznamená už teraz a uloží ju, kým nebude existovať počítač schopný ju otvoriť. Správy, zdravotné údaje a obchodné tajomstvá môžu mať hodnotu aj o desať rokov.

Tlak zvýšili aj nedávne matematické objavy amerických laboratórií AI. Úrady USA 30. decembra 2026 pomenovali viaceré staršie alebo menšie algoritmy s verejným kľúčom, ktoré treba nahradiť. P-256 patrí medzi tie, pri ktorých žiadajú rýchlejší prechod.

## Ďalšie sú na rade certifikáty

Výmena kľúčov je iba polovica práce. Telefón musí overiť aj to, či komunikuje so skutočným serverom, a na to slúžia certifikáty. Google plánuje viac krokov:

- Android prestane postupne dôverovať verejným certifikačným autoritám, ktorých koreňové alebo medziľahlé certifikáty používajú ECDSA P-256. Nasleduje tak Chrome, ktorý začne 15. marca 2027.
- Podľa 9to5Google budú vlastné certifikáty webov s P-256 prijímané naďalej.
- Začiatkom roka 2027 má pribudnúť podpora súkromných certifikátov ML-DSA, ktorá sa hodí vo firemných sieťach.
- Neskôr v roku 2027 má nasledovať postkvantové úložisko dôveryhodných certifikátov založené na Merklových stromoch. Tento formát má udržať certifikáty malé aj pri veľkých postkvantových podpisoch.

## Čo majú skontrolovať vývojári

Najľahšie to majú aplikácie, ktoré používajú predvolené sieťové nastavenia Androidu. Google odporúča tieto kroky:

- Overte, či servery, vyvažovače záťaže a CDN zvládajú TLS 1.3 a prvú správu rozdelenú do viacerých paketov.
- Reťazec certifikátov nesmie závisieť od autority s P-256.
- Vyhnite sa pevnému pripnutiu certifikátu, ktoré by bránilo zmene autority.
- Vymeňte veľmi staré knižnice vrátane OkHttp starších ako 3.12.
- Prihláste testovacie zariadenie do verejnej bety systémových služieb Google a zmenu v januári vyskúšajte.

Osobitnú pozornosť si zaslúži vlastný kód na pripájanie, pretože nové predvolené nastavenia nemusí rešpektovať.

## Čo to znamená pre vás

Ak máte telefón s Androidom 12 alebo novším, nainštalujte ponúkané aktualizácie a udržiavajte aktuálne aj aplikácie. Žiadny prepínač hľadať nemusíte a rozdiel si pravdepodobne nevšimnete.

Google hovorí o podporovaných zariadeniach, takže nie je isté, že zmenu dostane každý model. Zverejnené články zoznam neuvádzajú. Telefóny s Androidom 11 a starším sa do tejto zmeny nedostanú.

Ak sa niektorá aplikácia v januári prestane pripájať, najskôr ju aktualizujte. Ak to nepomôže, oznámte problém vývojárovi. Upravenú verziu z neznámej stránky neinštalujte.

Firmy s vlastnou aplikáciou by mali testovať už teraz. Opýtajte sa vývojára, kto sa stará o server a certifikáty a kedy sa spojenie naposledy kontrolovalo. Nefunkčné prihlásenie po aktualizácii vyjde drahšie ako hodina testovania.

Zdroj: [The Hacker News](https://thehackernews.com/2026/12/google-rolls-out-post-quantum-tls.html), [9to5Google](https://9to5google.com/2026/12/30/android-quantum-era-security-updates/)
