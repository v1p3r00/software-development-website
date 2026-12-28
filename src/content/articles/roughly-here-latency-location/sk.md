---
title: "Web Roughly Here odhadne vašu polohu zo sieťového oneskorenia, bez GPS a hľadania IP"
description: "Stránka meria, ako rýchlo odpovedajú verejné servery vášmu prehliadaču, a výsledok ukáže na 3D glóbuse. Hodí sa aj na kontrolu polohy VPN."
cover: "/images/library/lib-network-router-2/cover.webp"
coverAlt: "Vnútorné súčiastky bezdrôtového routera"
coverCredit: "Foto: Mk2010 / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Wireless_router,_internal_components_(LevelOne_WBR-6002).jpg"
tags: [it-správy, web, privacy]
date: 2026-12-28 07:21
image: /articles/roughly-here-latency-location/share-sk.jpg
---

Webová stránka Roughly Here odhaduje vašu polohu iba zo sieťového oneskorenia. Nepýta si prístup ku GPS a uvádza, že nevyhľadáva ani vašu IP adresu. Ako autor je na stránke uvedené meno Gage Berghoff. Tom's Hardware o nej píše aj ako o možnosti, ako otestovať polohu VPN.

Stránka meria, za aký čas odpovedia vášmu prehliadaču verejné servery v rôznych častiach sveta. Z časov vypočíta vzdialenosti a výsledok zobrazí na interaktívnom 3D glóbuse s kruhmi a podmorskými káblami.

## Ako sa z oneskorenia stane vzdialenosť

Svetlo prejde v optickom vlákne približne 200 000 kilometrov za sekundu, čo sú asi dve tretiny jeho rýchlosti vo vákuu. Signál musí prísť k serveru a vrátiť sa. Jedna milisekunda nameraného oneskorenia preto znamená, že server je od vás najviac asi 100 kilometrov.

Ak server vo Viedni odpovie za 5 milisekúnd, ste od neho najviac asi 500 kilometrov. Po pridaní druhého a tretieho servera sa kruhy prekrývajú na čoraz menšom území. Tento prienik je výsledný odhad.

Metóda dáva hornú hranicu, nie presný bod. Káble nevedú rovno a smerovače, Wi-Fi aj vyťažená sieť pridávajú čas. Pre vyššie oneskorenie sa zdá, že ste ďalej, než v skutočnosti ste. Bližšie sa nikdy zdať nemôžete, pretože nič nie je rýchlejšie ako svetlo.

## Aká je presná

Samotná stránka sľubuje len hrubý výsledok a odchýlku neuvádza. Čo možno čakať, ukazuje podobný pokus. V decembri 2025 vznikol v Globalpingu, sieti s viac ako 3 000 meracími bodmi, nástroj, ktorý hľadá polohu IP adresy podľa oneskorenia.

Kontinent určoval podľa autorského článku mimoriadne presne. Pri mestách bol výsledok slabý a ukazoval iba na najbližší veľký sieťový uzol. V oblastiach s malým počtom meracích bodov môže metóda úplne zlyhať.

## Prečo to zaujíma používateľov VPN

VPN zmení vašu IP adresu, takže bežné služby veria krajine, ku ktorej adresa patrí. Oneskorenie sa falšuje ťažšie. Vaše dáta musia stále prísť na server VPN a späť a to trvá istý čas.

Pri zapnutej VPN sa čas meria od výstupného servera, odhad by teda mal padnúť blízko inzerovanej krajiny. Ak nepadne, server možno stojí inde. V teste Globalpingu sa adresa NordVPN vedená na Bahamách ukázala ako adresa v Miami. Niektorí poskytovatelia takéto virtuálne lokality otvorene ponúkajú.

Výsledok nehovorí nič o tom, či je VPN bezpečná alebo či si neukladá záznamy. Informuje len o vzdialenosti.

## Čo to znamená pre vás

Stránka pripomína, že odmietnutím žiadosti o polohu v prehliadači neskryjete všetko. Oneskorenie môže rovnakým spôsobom merať každý web, ktorý dokáže váš prehliadač spojiť s viacerými servermi. Na nájdenie vášho bytu je to príliš hrubé, na odhad krajiny alebo regiónu to môže stačiť.

Na vyskúšanie potrebujete zapnutý JavaScript a WebGL. Najlepší výsledok dostanete na káblovom pripojení, bez veľkého sťahovania na pozadí a po viacerých meraniach. Spustite test raz s VPN a raz bez nej a oba kruhy porovnajte.

Ak prevádzkujete web, berte to ako zaujímavosť. Kontrola krajiny pre ceny, dane alebo obsah potrebuje spoľahlivejšiu metódu a na údaje o polohe návštevníkov sa v EÚ vzťahujú pravidlá ochrany údajov.

Zdroje: [Roughly Here](https://roughlyhere.com/), [Globalping na DEV Community](https://dev.to/globalping/geolocate-any-ip-using-latency-28b9), [Tom's Hardware](https://www.tomshardware.com/software/maps/roughly-here-website-estimates-your-location-using-network-latency-and-the-speed-of-light-in-fiber-optic-cables-latency-between-browser-and-public-servers-provides-an-approximate-area-helps-with-vpn-location-testing)
