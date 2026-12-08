---
title: "Výskumníci našli chyby v návrhu veľkých správcov hesiel"
description: "Podľa ETH Zürich môžu byť trezory ohrozené, ak útočník ovládne servery."
cover: "/images/library/lib-security-cctv/cover.webp"
coverAlt: "Bezpečnostná kamera na stĺpe"
coverCredit: "Foto: Holzklöppel / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Surveillance_camera_in_K%C3%B6nigsdorf.jpg"
tags: [it-správy, bezpečnosť, heslá]
date: 2026-02-17 18:15
---

Výskumný tím z ETH Zürich a Università della Svizzera italiana našiel slabiny v štyroch populárnych cloudových správcoch hesiel, ktoré by útočníkovi ovládajúcemu server poskytovateľa mohli umožniť čítať alebo meniť trezory používateľov. Help Net Security o výskume informoval 17. februára 2026. Štúdia sa týkala služieb Bitwarden, LastPass, Dashlane a 1Password.

## Model hrozby

Správcovia hesiel, ktorí synchronizujú cez cloud, sľubujú princíp "zero knowledge": poskytovateľ uchováva zašifrovaný trezor, ale nemal by ho vedieť prečítať. Výskum tento sľub testoval proti útočníkovi, ktorý ovládol server so zašifrovanými trezormi, napríklad pri prieniku alebo s pomocou niekoho zvnútra. Niektoré útoky si vyžadujú len malú alebo žiadnu činnosť používateľa, niekedy stačí bežné prihlásenie alebo synchronizácia.

## Koľko útokov

Tím opisuje 12 útokov proti Bitwardenu, 7 proti LastPassu, 6 proti Dashlane a 3 proti 1Passwordu. Delia sa do štyroch skupín:

- úschova kľúčov používaná na obnovu trezoru alebo účtu,
- šifrovanie jednotlivých položiek trezoru,
- zdieľanie prihlasovacích údajov medzi používateľmi,
- spätná kompatibilita so staršími klientmi.

V pozadí je chýbajúce overovanie kľúčov, chýbajúce autentizované šifrovanie, slabé oddelenie kľúčov a podpora starej kryptografie. Medzi citovanými je aj Kenneth Paterson zo skupiny aplikovanej kryptografie na ETH Zürich.

## Čo hovoria výrobcovia

Všetci štyria výrobcovia dostali informácie mnoho mesiacov pred zverejnením a časť chýb už opravili. Overenie, že verejný kľúč naozaj patrí správnej osobe alebo zariadeniu, je podľa správy problém, ktorý celé odvetvie zatiaľ nevyriešilo. Žiadny z výrobcov nehlásil dôkazy, že by útoky niekto použil proti zákazníkom. 1Password uviedol, že jeho tím nenašiel nové spôsoby útoku nad rámec tých, ktoré už opisuje verejná bezpečnostná štúdia firmy, a poukázal na používanie protokolu SRP pri prihlasovaní. LastPass, Dashlane a Bitwarden opísali svoje zmeny vo vlastných príspevkoch.

## Čo to znamená pre používateľov

Útoky si vyžadujú kontrolu nad serverom poskytovateľa, takže nejde o riziko z bežného phishingu alebo malvéru na zariadení používateľa. Sú dôležité preto, lebo poskytovatelia cloudových správcov hesiel sú lákavým cieľom, ako ukázali aj staršie prieniky. Výskumný tím navrhuje, aby klienti dokázali vynútiť prechod na nový formát trezoru, aby sa staré a slabšie formáty dali vyradiť. Používatelia by mali mať aplikácie správcov hesiel aktualizované, aby dostali opravy.
Písali o tom aj: [IACR ePrint (štúdia)](https://eprint.iacr.org/archive/2026/058/1771279946.pdf)

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/02/17/password-managers-weaknesses-vault-attacks/), 17. februára 2026
