---
title: "Bezplatný nástroj umožní asistentom AI ovládať kamery ARRI, RED a Sony"
description: "Osmo Film Set MCP je open source a spúšťa sa v režime iba na čítanie. Vyskúšaný je zatiaľ na troch kamerách a prvá verzia je určená skôr na experimenty."
cover: "/images/library/lib-creative-cinema-camera/cover.webp"
coverAlt: "Digitálna filmová kamera s objektívom"
coverCredit: "Foto: MMuzammils / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Blackmagic_Cinema_Camera_with_lens.JPG"
tags: [it-správy, video-production, ai]
date: 2026-12-26 07:18
image: /articles/osmo-film-set-mcp-cameras/share-sk.jpg
---

Videoštúdio Osmo zo San Francisca vydalo bezplatný nástroj, ktorý spája asistentov AI s profesionálnymi filmovými kamerami. Osmo Film Set MCP číta cez sieť stav kamier ARRI, RED a Sony a s povolením dokáže meniť nastavenia alebo spustiť nahrávanie. CineD o ňom písal 25. decembra. Štúdio nemá nič spoločné s kamerami Osmo od DJI.

## Čo dokáže

Nástroj používa Model Context Protocol, skrátene MCP. Ide o štandardný spôsob, akým asistenti AI ovládajú iný softvér. Beží na počítači v rovnakej sieti ako kamery a funguje okrem iného s Claude Code, Claude Desktop a Cursorom.

Asistent vidí nastavenia obrazu, časový kód, napájanie, teplotu, údaje o objektíve a stav pamäťových kariet. Kontrola pred nakrúcaním upozorní na nastavenia, ktoré sa medzi kamerami líšia. Hodí sa to, keď viac kamier sníma tú istú scénu a jedna z nich má iné vyváženie bielej alebo uhol uzávierky.

Ak človek povolí zápis, asistent môže meniť aj snímkovú frekvenciu, uhol uzávierky, expozičný index, vyváženie bielej, odtieň a ND filter. Dokáže naraz spustiť a zastaviť všetky kamery, číslovať scény a zábery a viesť záznam, ktorý sa dá exportovať ako kamerový report.

## Otestované sú iba tri kamery

- **ARRI AMIRA:** nastavenia, nahrávanie aj záznam záberov fungovali cez Wi-Fi. Kamera potrebuje licenciu ARRI Wi-Fi Remote. ALEXA Mini by mala fungovať rovnako, nikto to však neoveril.
- **RED KOMODO 6K:** test prebehol s firmvérom 1.7.5. Pri modeloch KOMODO-X a V-RAPTOR sa podpora očakáva, potvrdená zatiaľ nie je.
- **Sony FX3:** funguje expozičný index, uhol uzávierky, nahrávanie a stav kariet. Chýba snímková frekvencia a časový kód.

Ovládanie svetiel už v kóde je, so skutočným svetlom ho však nikto neskúšal. Podpora kamier Blackmagic a Canon je iba v pláne. Pri kamerách ARRI asistent nevidí obraz, iba údaje.

## Bezpečnostné obmedzenia

Nástroj sa spúšťa v režime iba na čítanie a AI si zápis nemôže povoliť sama. Počas nahrávania sú nastavenia uzamknuté. Po každej zmene nástroj prečíta hodnotu späť z kamery a až potom môže asistent ohlásiť úspech. Formátovanie kariet, mazanie klipov a zmeny firmvéru či siete sú blokované v každom režime.

Problémy sa napriek tomu môžu objaviť. Pri záťažovom teste s približne ôsmimi zmenami za sekundu AMIRA vypadla z pohotovostného režimu, odmietla nahrávať a pomohlo až jej vypnutie a zapnutie. Presná príčina nie je známa. Softvér odvtedy čaká medzi zmenami aspoň 0,3 sekundy.

Dokumentácia hovorí o zodpovednosti otvorene: za zmeškaný záber nezodpovedá nikto z autorov.

## Slabým miestom je sieť

CineD opisuje aj riziko, ktoré s AI nesúvisí. Webové ovládanie kamery AMIRA podľa dokumentácie nevyžaduje prihlásenie a v čitateľnej podobe ukazuje heslo siete Wi-Fi, ku ktorej je pripojená. Heslo nepýta ani ovládacie pripojenie kamery KOMODO. Nastavenia teda môže zmeniť každý, kto je v rovnakej sieti. Sony FX3 si predvolene pýta meno a heslo.

CineD odporúča pre kamery samostatnú uzavretú sieť a vypínať Wi-Fi, keď ju nepotrebujete.

## Dostupnosť

Kód je na GitHube pod licenciou MIT a má číslo verzie 0.1.0. ARRI, RED ani Sony s projektom nie sú spojené. Všetkých 14 viditeľných aktualizácií kódu je z 20. decembra a ako spoluautor je v nich uvedený model AI Claude.

## Čo to znamená pre vás

Ak pracujete s viacerými kamerami, najužitočnejšia je zatiaľ kontrola v režime iba na čítanie. Nesprávne nastavenie môže odhaliť ešte pred prvým záberom a na kamere nič nepokazí. Vyskúšajte ju počas testovacieho dňa, nie na platenej zákazke, a spúšťanie nahrávania nechajte na človeka.

Sieť svojich kamier si skontrolujte aj vtedy, keď AI pri nakrúcaní nechcete. Použite samostatný router so silným heslom a nepripájajte k nemu hostí, klienta ani zvyšok štábu.

Zdroje: [CineD](https://www.cined.com/osmo-film-set-mcp-ai-agents-control-arri-red-sony-cameras/), [GitHub](https://github.com/osmo-media/osmo-film-set-mcp)
