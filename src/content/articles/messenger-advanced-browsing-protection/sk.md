---
title: "Messenger varuje pred rizikovými odkazmi bez toho, aby videl, na čo ste klikli"
description: "Advanced Browsing Protection od Mety označuje škodlivé stránky otvorené z chatu."
cover: "/images/library/lib-security-cctv-2/cover.webp"
coverAlt: "Kamery CCTV na okraji strechy"
coverCredit: "Foto: Fourhazzy / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Closed-circuit_television_(CCTV)_cameras.jpg"
tags: [it-správy, bezpečnosť, súkromie]
date: 2026-03-10 17:45
---

Meta pridala do Messengera funkciu Advanced Browsing Protection, ktorá varuje pred nebezpečnými odkazmi otvorenými z chatu bez toho, aby sa Meta dozvedela, na ktoré odkazy používateľ klikol. Help Net Security o funkcii informoval 10. marca 2026 na základe technického príspevku na inžinierskom blogu Meta.

## Aký problém rieši

Škodlivé weby zdieľané v chatoch môžu kradnúť heslá, zbierať osobné údaje alebo inštalovať malvér. Messenger už ponúka Safe Browsing, ktorý podozrivé weby rozpoznáva modelmi v zariadení. Advanced Browsing Protection ide ďalej a podľa Meta porovnáva odkazy s priebežne aktualizovaným zoznamom miliónov ďalších potenciálne škodlivých webov.

Problémom je, že chaty v Messengeri sú šifrované end-to-end. Meta nevidí obsah správ ani odkazy v nich, takže ich nemôže jednoducho kontrolovať na svojich serveroch. Posielanie každého otvoreného odkazu Mete na kontrolu by podkopalo súkromie, ktoré má šifrovanie chrániť.

## Ako to funguje

Odpoveďou Meta je systém dopytov chrániaci súkromie, založený na súkromnom vyhľadávaní informácií. Ide o skupinu kryptografických techník, ktoré zariadeniu umožňujú vyhľadať niečo v databáze servera bez prezradenia, čo hľadá. Podľa opisu Help Net Security proces prebieha v piatich krokoch:

1. Aplikácia prevedie URL na identifikátor skupiny podľa pevných pravidiel, ktoré zoskupujú mnoho adries.
2. Vytvorí zaslepené kryptografické dopyty pre časti odkazu, ktoré skrývajú pôvodnú adresu.
3. Šifrované dopyty idú na server Meta, ktorý vráti šifrované údaje pre celú skupinu.
4. Zariadenie odpoveď dešifruje a záverečné porovnanie urobí lokálne.
5. Ak sa odkaz zhoduje so zoznamom blokovaných, Messenger pred otvorením webu zobrazí varovanie.

Keďže server vidí len skupinu spoločnú pre mnoho webov a zaslepené dopyty, nedokáže zistiť, ktorý konkrétny odkaz bol otvorený. Meta opisuje prístup ako využitie kryptografie a techník bezpečného výpočtu.

## Ako ju zapnúť

Nastavenie sa nachádza v ponuke Menu, potom Nastavenia, potom Súkromie a bezpečnosť. V časti Bezpečnosť je v sekcii Bezpečné prehliadanie prepínač Advanced browsing protection, ktorý sa dá zapnúť alebo vypnúť. Ak sa možnosť nezobrazuje, Help Net Security odporúča aktualizovať aplikáciu.

## Prečo je to dôležité

Aplikácie na posielanie správ sú častou cestou phishingových a podvodných odkazov a šifrovanie end-to-end sťažuje ochranu na strane servera. Riešenie Meta ukazuje, ako spojiť veľké zoznamy hrozieb so silným súkromím. Podobné techniky súkromného vyhľadávania sa používajú aj inde, napríklad pri overovaní hesiel voči zoznamom uniknutých hesiel bez ich prezradenia.

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/03/10/messenger-advanced-browsing-protection/), 10. marca 2026
