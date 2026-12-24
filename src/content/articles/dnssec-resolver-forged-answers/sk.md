---
title: "Chyba v DNSSEC: BIND, Knot a PowerDNS označovali falošné odpovede za overené"
description: "Medzera medzi štandardmi DNSSEC umožnila oklamať štyri rozšírené DNS resolvery. Opravy sú dostupné od 22. júla, no nedostali sa ešte všade."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Sieťové káble zapojené do prepínača"
coverCredit: "Foto: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-správy, security, dns]
date: 2026-12-24 07:29
image: /articles/dnssec-resolver-forged-answers/share-sk.jpg
---

Medzera v štandardoch DNSSEC umožňovala útočníkom dosiahnuť, aby rozšírené DNS resolvery vrátili falošnú adresu a označili ju za overenú. Podrobnosti zverejnil 22. decembra tím Unit 42 spoločnosti Palo Alto Networks spolu s výskumníkmi z Purdue University, Texaskej univerzity v Dallase a Kalifornskej univerzity v Irvine. Chyba sa týkala softvéru BIND, Knot Resolver, PowerDNS Recursor a Unbound. Všetky štyri projekty vydali opravy 22. júla, takže dnes ide hlavne o to, kto ich už nainštaloval.

## V čom bol problém

DNS prekladá názvy domén na IP adresy. DNSSEC k tomu pridáva digitálne podpisy, aby si resolver mohol overiť pravosť odpovede. Ak kontrola uspeje, resolver nastaví príznak AD (Authenticated Data).

Na útok stačí vlastná doména podpísaná cez DNSSEC. Netreba odpočúvať prevádzku, kradnúť kľúče ani hľadať zle nastavený server. Podpis zo zóny útočníka mohol prejsť kontrolou tak, akoby patril k zástupnému záznamu (wildcard) v nadradenej zóne.

Druhou súčasťou je funkcia, ktorá opakovane využíva uložené dôkazy o tom, že nejaký názov neexistuje. Šetrí tým dopyty a vo všetkých štyroch produktoch je predvolene zapnutá. V príklade výskumníkov dva dopyty pripravia vyrovnávaciu pamäť. Na tretí už resolver vráti adresu, ktorú si zvolil útočník, a to pre názov, ktorý v nadradenej zóne neexistuje. Žiadneho ďalšieho servera sa pritom nepýta.

## Kde má útok hranice

Predvedený postup funguje iba proti nadradeným zónam, ktoré neexistenciu názvu dokazujú záznamami typu NSEC. Typ NSEC3 je mimo tejto cesty útoku. V prieskume z 9. septembra vrátilo potrebný dôkaz 51 z 1438 domén najvyššej úrovne, zatiaľ čo 1309 z nich (91 %) používalo NSEC3.

Sken z 1. mája, teda ešte pred opravami, zahŕňal 62 618 otvorených resolverov s overovaním DNSSEC. Spomínanú funkciu používalo 3742 z nich, približne 6 %. Výskumníci netestovali, či sa tieto servery dajú naozaj oklamať.

Unbound obstál lepšie. Základný útok zastavil chybou, no jeden variant aj pri ňom viedol k falošnej odpovedi, hoci bez príznaku AD. Technitium a Hickory DNS falošné odpovede nevrátili.

Organizácia ISC, ktorá vyvíja BIND, v júli uviedla, že o aktívnom zneužívaní nevie. O útokoch neinformuje ani The Hacker News.

## Opravené verzie

- BIND 9: 9.20.26, 9.21.24 a 9.20.26-S1 (CVE-2026-11721). Zasiahnutá je aj vetva 9.18 až po verziu 9.18.50, opravené vydanie pre ňu však nie je uvedené.
- Unbound: 1.25.2 (CVE-2026-44690).
- PowerDNS Recursor: 5.2.12, 5.3.9 a 5.4.4 (CVE-2026-52688).
- Knot Resolver: 5.7.7 a 6.4.1. Táto oprava nemá číslo CVE, takže upozornenia založené na zoznamoch CVE ju nezachytia.

ISC aj PowerDNS hodnotia chybu známkou 7,5 z 10. ISC nepozná žiadne náhradné riešenie.

## Zmeniť sa môže aj samotný štandard

Tím našiel problém tak, že z dokumentov DNSSEC zostavil formálny model. Navrhovaná úprava by obmedzila platnosť podpisu na názvy vnútri zóny, ktorá ho vytvorila. Návrh je zatiaľ individuálnym podaním v organizácii IETF, ktorá spravuje internetové štandardy.

Tá istá analýza odhalila ďalšie dve chyby, pre ktoré sa môžu existujúce názvy javiť ako neexistujúce. Podľa Unit 42 ich správcovia projektov považujú za kompromis v návrhu alebo odkazujú na existujúcu dokumentáciu.

## Čo to znamená pre vašu firmu

Ak prevádzkujete vlastný resolver, skontrolujte ešte dnes jeho verziu. Nespoliehajte sa na to, že to za vás vyriešila distribúcia. The Hacker News upozorňuje, že balíky Unbound a PowerDNS Recursor v Debiane 12 sú stále vedené ako zraniteľné a druhý z nich už Debian neaktualizuje. Debian 13 má opravené balíky pre oba.

Overovanie DNSSEC nechajte zapnuté, odporúčajú to aj výskumníci. Pri Knot Resolveri porovnajte číslo verzie ručne. Ak vám DNS spravuje poskytovateľ, opýtajte sa ho, ktorý resolver používa a kedy ho naposledy aktualizoval.

Zdroje: [The Hacker News](https://thehackernews.com/2026/12/dnssec-flaw-let-attackers-trick-major.html), [Unit 42](https://unit42.paloaltonetworks.com/dnssec-insights-acm-ccs-2026/)
