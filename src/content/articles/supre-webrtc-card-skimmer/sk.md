---
title: "Kód na krádež kariet bol v e-shope Supré šesť týždňov, týkať sa môže vyše 32 000 zákazníkov"
description: "Austrálsky predajca módy tvrdí, že kód je odstránený. Dostal sa tam cez nástroj tretej strany a fungoval od 10. novembra do 24. decembra."
cover: "/images/library/lib-security-cctv/cover.webp"
coverAlt: "Bezpečnostná kamera na stĺpe"
coverCredit: "Foto: Holzklöppel / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Surveillance_camera_in_K%C3%B6nigsdorf.jpg"
tags: [it-správy, security, ecommerce, card-skimming]
date: 2026-12-27 07:22
image: /articles/supre-webrtc-card-skimmer/share-sk.jpg
---

Viac ako 32 000 zákazníkom austrálskeho predajcu módy Supré mohli ukradnúť údaje o karte priamo na platobnej stránke firmy. Škodlivý kód bol aktívny od 10. novembra do 24. decembra 2026, píše The Hacker News s odvolaním na ABC News. Podľa vyjadrenia firmy je už odstránený.

Číslo označuje zákazníkov, ktorých sa útok mohol týkať. Nie je to počet potvrdených krádeží.

## Čo zákazníci videli

Podľa SSBCrack News kód prekryl skutočné polia na údaje o karte falošnými. Zákazník údaje vyplnil, falošné okno sa zavrelo a potom sa zobrazil pravý platobný formulár. Nápadné mohlo byť nanajvýš to, že si obchod pýtal údaje dvakrát.

Útočníci mohli získať:

- číslo karty, dátum platnosti a bezpečnostný kód
- meno, e-mail a telefónne číslo
- poštovú adresu

Podľa toho istého zdroja nič nenaznačuje, že by sa tento spôsob týkal platieb cez Apple Pay, Google Pay alebo PayPal.

## Cestou dnu bol cudzí nástroj

Samotný web Supré podľa SSBCrack News priamo napadnutý nebol. Kód prišiel cez SkyGlue, nástroj inej firmy na sledovanie webu, ktorý bežal na stránkach obchodu. Supré ho vyplo a uvádza, že bezpečnosť webu overili interní aj nezávislí odborníci.

Bezpečnostná firma Sansec a výskumníci z Ohey pripisujú útok skupine označovanej KghRtc alebo QuickFetch. Podľa Sansecu od októbra podobne zasiahla desiatky predajcov po celom svete. The Hacker News medzi obvyklými cestami uvádza verejné siete na doručovanie kódu, doplnky na prístupnosť, reklamné a analytické skripty a podvrhnuté kontajnery Google Tag Manager.

## Prečo sa útok ťažko odhaľoval

Skupina odosiela ukradnuté údaje cez WebRTC, teda technológiu prehliadača, ktorú používajú videohovory. Matt Kirkland vysvetľuje, že ukradnuté karty sa preto v bežných webových záznamoch vôbec neobjavia.

Nástroje, ktoré sledujú len bežné webové požiadavky, ho tak môžu prehliadnuť. Scott Helme a Sansec opísali prípad Supré 23. decembra, deň predtým, než kód zmizol.

## Problém má v Austrálii aj Electrolux

Electrolux vypol online platby na svojich austrálskych weboch, keď sa na nich našiel iný kód na krádež kariet s názvom RTCGnaw. Scott Helme uvádza, že tam bol približne štyri mesiace a do 8. septembra sa objavil na všetkých piatich dotknutých stránkach. Patria k nim obchody Electrolux, Westinghouse a AEG.

## Čo to znamená pre vás

Ak ste na webe Supré platili kartou medzi 10. novembrom a 24. decembrom, skontrolujte výpis a opýtajte sa banky na výmenu karty. Medzi údajmi bol aj bezpečnostný kód, takže nečakajte na prvú podozrivú platbu. Počítajte aj s podvodnými správami, pretože uniknúť mohli aj kontakty.

Pri nákupe cez internet nemusíte s digitálnou peňaženkou, napríklad Apple Pay alebo Google Pay, písať číslo karty do stránky. Ak si obchod pýta tie isté údaje dvakrát, prestaňte.

Ak prevádzkujete e-shop, spíšte si všetky cudzie skripty na platobnej stránke a odstráňte tie, ktoré platba nepotrebuje. Opýtajte sa vývojárov, či monitorovanie zahŕňa aj spojenia WebRTC.

Zdroje: [The Hacker News](https://thehackernews.com/2026/12/webrtc-skimmer-may-have-stolen-32000.html), [SSBCrack News](https://news.ssbcrack.com/hackers-stole-credit-card-details-from-supre-shoppers-for-six-weeks-through-fake-checkout-attack/)
