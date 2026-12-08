---
title: "Pribúda phishing typu Browser-in-the-Browser"
description: "Útočníci falšujú prihlasovacie okno vnútri skutočnej stránky."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Visiaci zámok a reťaz na starých dverách"
coverCredit: "Foto: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-správy, bezpečnosť, phishing]
date: 2026-01-13 14:45
---

Phishingové útoky s technikou „prehliadač v prehliadači“ (browser-in-the-browser, BitB) pribúdajú, informoval Help Net Security 13. januára 2026 na základe výskumov firiem Trellix, Push Security a Silent Push. Útočníci tak kradnú prihlasovacie údaje okrem iného k účtom Facebook, Microsoft a Steam.

## Ako trik funguje

Útok BitB pomocou HTML, CSS a JavaScriptu nakreslí falošné prihlasovacie okno priamo do skutočnej webovej stránky. Obeti pripadá ako bežné okno prehliadača s presvedčivým adresným riadkom, ktorý ukazuje prihlasovaciu adresu skutočnej služby, aj keď phishingová stránka beží na úplne inej doméne. Čokoľvek obeť zadá, putuje k útočníkom.

Obete často najprv prídu na falošnú stránku s CAPTCHA, čo pomáha obísť automatické skenery. Samotné phishingové stránky často bežia na legitímnych cloudových úložiskách.

## Súčasné kampane

Trellix opísal kampaň na Facebooku s falošnými upozorneniami o pozastavení účtu, potrebe akcie a neoprávnenom prihlásení, ako aj s falošnými právnymi oznámeniami. Push Security zdokumentoval stránku s motívom Microsoftu, ktorá žiada prihlásenie na zobrazenie dokumentu. Silent Push videl stránky s motívom Steamu, ktoré lákajú hráčov na herné predmety zadarmo propagované v YouTube videách.

## Phishingové sady pridávajú funkciu

Technika sa používa čoraz ľahšie, pretože ju ponúkajú phishingové sady. Sada Sneaky2FA pridala funkciu BitB a prevádzkovatelia Raccoon0365 pri prestavbe služby oznámili „BITB mini-panel“. Podľa výskumného tímu Silent Push existujú náznaky, že prechod Sneaky2FA na BitB nemusí byť ojedinelou zmenou.

## Ako ho rozpoznať

- Ak prihlasovacie okno nevyvolá správcu hesiel, buďte podozrievaví.
- Skúste okno potiahnuť mimo prehliadača alebo ho minimalizovať. Falošné okno nakreslené v stránke ju nedokáže opustiť.
- Kde sa dá, zapnite dvojfaktorové overenie.

Prihlasovacie metódy odolné voči phishingu, ako passkeys a WebAuthn, útoky BitB oslabujú, pretože sú viazané na doménu skutočnej stránky, hoci podľa Help Net Security nie sú úplným riešením.

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/01/13/browser-in-the-browser-bitb-phishing/), 13. januára 2026
