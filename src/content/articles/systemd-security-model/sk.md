---
title: "systemd opísal, ktoré chyby považuje za bezpečnostné zraniteľnosti a ktoré nie"
description: "Nový dokument vymenúva hranice, ktoré systemd v Linuxe chráni. Root, medzery v hardeningu ani zoznamy príkazov pre sudo medzi ne nepatria."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Nálepky a odznaky o Linuxe a slobodnom softvéri na stole"
coverCredit: "Foto: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-správy, linux, security]
date: 2027-01-02 07:10
image: /articles/systemd-security-model/share-sk.jpg
---

Projekt systemd zverejnil dokument, ktorý určuje, aké bezpečnostné hranice jeho softvér chráni a ktoré problémy bude považovať za zraniteľnosti. Za prvou verziou stojí Lennart Poettering, správu priniesol 1. januára 2027 web Phoronix.

Vo väčšine veľkých linuxových distribúcií systemd spúšťa a spravuje služby, takže jeho definícia bezpečnostnej chyby sa týka množstva serverov. Phoronix očakáva, že text pomôže pri nedávnom náraste aktivity spojenej s AI a veľkými jazykovými modelmi, lebo objasňuje, čo je skutočná zraniteľnosť.

## Tri pojmy, ktoré treba rozlišovať

Dokument oddeľuje tri veci, ktoré sa často zamieňajú:

- Bezpečnostná hranica stojí medzi stranami s rôznymi oprávneniami. Ak slabšia strana dokáže silnejšej urobiť niečo, čo by nemala, ide o zraniteľnosť.
- Hardening sťažuje útoky. Medzera v ňom je „obyčajná chyba, nie zraniteľnosť“.
- Ochranné funkcie (safety) chránia ľudí pred nehodami a vlastnými omylmi. Nie sú určené na zastavenie aktívneho útočníka.

## Čomu systemd dôveruje

Projekt sa spolieha na to, že jadro Linuxu plní svoje sľuby. Úplne dôveruje aj používateľovi root. Medzi rootom a prvým procesom systému nie je hranica, preto sa problém, ktorý vie vyvolať iba root, bežne nepočíta. Výnimkami sú Secure Boot, úvodné zavádzacie prostredie a obnovenie výrobných nastavení.

Konfigurácia v /etc a /usr je dôveryhodná, lebo tam môže zapisovať iba root. Domovské priečinky a /tmp dôveryhodné nie sú. To isté platí pre zavádzací oddiel, ktorý nemá riadenie prístupu a dá sa zmeniť aj z iného operačného systému v tom istom počítači.

Medzi hranice, ktoré systemd naozaj vynucuje, patrí hranica medzi bežným používateľom a systémom, medzi dvoma používateľmi, medzi hostiteľom a virtuálnym počítačom a medzi sieťou a systémom. Kontajnery sem patria vtedy, keď používajú menné priestory používateľov.

## Varovania pre správcov

Niektoré časti sú užitočné aj pre ľudí, ktorí nikdy žiadnu chybu nenahlásia. Podľa dokumentu je skutočnou hranicou v Linuxe identifikátor používateľa. Programy spustené pod rovnakým účtom si môžu navzájom zasahovať do činnosti. Ak spúšťate softvér, ktorému neveríte, nepoužívajte z toho istého účtu sudo ani nástroj run0 od systemd.

Rovnako priamo sa text vyjadruje o nastaveniach, ktoré cez sudo povoľujú iba vybrané príkazy, napríklad zistenie stavu jednej služby. „Myslíme si, že tento model je chybný, a neposkytujeme preň žiadne záruky,“ píšu autori. Programy môžu spúšťať editory, prehliadače textu a ďalších pomocníkov a cez ne sa dá obmedzenie obísť.

Podľa webu Phoronix nie sú samy osebe zraniteľnosťou ani chyby pamäte, zlyhané kontroly typu assertion, problémy vo funkciách označených ako experimentálne a chyby cudzích programov, ktoré nesprávne používajú rozhrania systemd.

## Prísnejšie pravidlá hlásenia

Návod projektu na hlásenie chýb už na nový dokument odkazuje. Platné hlásenie potrebuje úplný príklad, ktorý funguje v aktuálnej vývojovej verzii, a musí ukázať, že sa hranica naozaj prekročí. Návod pripomína, že väčšina správcov sú dobrovoľníci a kontrolami sú už teraz veľmi zaťažení.

Text sa označuje za živý dokument a uvádza, že nie je úplný. Ak v ňom niečo chýba, otázku to nerozhoduje ani jedným smerom.

## Čo to znamená pre vašu firmu

Ak prevádzkujete linuxové servery, použite dokument ako kontrolný zoznam. Prejdite pravidlá sudo, ktoré povoľujú jednotlivé príkazy, pretože môžu chrániť menej, než čakáte. Službám dajte samostatné účty, lebo systemd sa opiera práve o oddelenie podľa identifikátora používateľa.

Text pomôže aj vtedy, keď skener alebo konzultant nahlási problém so systemd. Opýtajte sa, ktorú hranicu nález prekračuje. Chýbajúci hardening sa oplatí doplniť, no počká do bežnej údržby. Skutočné získanie vyšších oprávnení čakať nemôže.

Zdroj: [Phoronix](https://www.phoronix.com/news/systemd-Security-Model), [systemd Security Model](https://raw.githubusercontent.com/systemd/systemd/main/docs/SECURITY_MODEL.md), [návod systemd na hlásenie chýb](https://systemd.io/SECURITY/)
