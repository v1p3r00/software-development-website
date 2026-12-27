---
title: "Tri chyby vo wolfSSL pustili klientov cez kontrolu certifikátov, číslo CVE nemá ani jedna"
description: "Abhinav Agarwal ukazuje obídenie kontroly s nginxom. Verzia 5.9.6 opravuje všetky tri chyby, skenery ich však nemusia nahlásiť."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Visiaci zámok a reťaz na starých dverách"
coverCredit: "Foto: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-správy, security, encryption, web]
date: 2026-12-27 07:09
image: /articles/wolfssl-client-certificate-bypass/share-sk.jpg
---

Abhinav Agarwal opisuje tri spôsoby, ako obísť kontrolu klientskych certifikátov vo wolfSSL, knižnici na šifrovanie sieťových spojení. Všetky tri chyby sú opravené a verzia wolfSSL 5.9.6 obsahuje všetky opravy. Číslo CVE však nemá ani jedna, píše The Hacker News, takže nástroje, ktoré hľadajú známe zraniteľnosti podľa čísla, nemusia nič ohlásiť.

## Na čo slúži klientsky certifikát

Na väčšine webov preukazuje totožnosť len server. Niektoré systémy žiadajú dôkaz aj od návštevníka, a to digitálnym certifikátom nainštalovaným v zariadení. Firmy to používajú pri interných službách, spojeniach medzi servermi a prístupe k programovým rozhraniam.

Ak táto kontrola zlyhá, cudzí človek môže vyzerať ako dôveryhodné zariadenie. Chyby sú preto dôležité, aj keď bežné weby túto funkciu nepoužívajú.

## Tri chyby

- **Odmietnutý vydavateľ zostal dôveryhodný.** Klient mohol poslať vlastnú certifikačnú autoritu. Spojenie zlyhalo, proces servera jej však ďalej dôveroval, takže ďalšia požiadavka prešla. Týka sa to verzií 4.2.0 až 5.9.4, oprava je v 5.9.6.
- **Vlastný reťazec servera platil príliš široko.** Certifikáty z reťazca samotného servera platili aj ako vydavatelia klientskych certifikátov. Týka sa to verzií 3.11.0 až 5.9.2, oprava je v 5.9.4.
- **Pri obnovenej relácii chýbal dôkaz.** Pri obnovení spojenia TLS 1.3 server prijal totožnosť klienta bez dôkazu, že klient má príslušný kľúč. Týka sa to verzií 5.2.0 až 5.9.2, oprava je v 5.9.4.

Systém s verziou 5.9.4 je teda stále zraniteľný voči prvej chybe.

## Aké je to vážne

Abhinav Agarwal navrhuje pre každú chybu závažnosť 9,1 z 10. Hodnotenie od wolfSSL v preskúmaných záznamoch The Hacker News nenašiel.

Testy majú aj svoje hranice. Prebehli v jedinom prostredí, s nginxom 1.28.1 a povinnými klientskymi certifikátmi. The Hacker News nenašiel nezávislé potvrdenie ani správy o útokoch. O nginxe zostavenom s OpenSSL zistenia nič nehovoria.

## Prečo chýba CVE

Číslo CVE je spoločné označenie, podľa ktorého bezpečnostné nástroje, dodávatelia aj zákazníci spoznajú tú istú chybu. Podľa pravidiel wolfSSL ho dostávajú chyby s významným vplyvom na bezpečnosť. Spätne, keď je oprava už verejná, ho firma neprideľuje.

Pre používateľov z toho vzniká praktický problém. Opravy sú v poznámkach k vydaniu, ale automatická správa, ktorá uvádza len čísla CVE, nemusí ukázať, že treba aktualizovať.

## Čo to znamená pre vašu firmu

Opýtajte sa vývojárov alebo dodávateľa, či niektorá vaša služba alebo zariadenie používa wolfSSL na kontrolu klientskych certifikátov. Ak nie, tieto tri chyby sa vás netýkajú.

Ak áno, postupujte takto:

- Zistite presnú verziu. Nespoliehajte sa na čistý výsledok skenovania.
- Prejdite na 5.9.6 alebo na zostavenie, ktoré obsahuje všetky tri opravy.
- Dajte znova zostaviť programy, ktoré majú knižnicu zabudovanú. Aktualizácia systémového balíka ich nezmení.
- Reštartujte služby, aby sa staré procesy ukončili.

Klientsky certifikát by nemal byť jedinou prekážkou. Druhá kontrola priamo v aplikácii obmedzí škody, ak jedna vrstva zlyhá.

Zdroj: [The Hacker News](https://thehackernews.com/2026/12/researcher-finds-3-wolfssl-client.html)
