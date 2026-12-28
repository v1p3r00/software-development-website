---
title: "Bezplatná aplikácia 32Silicon spúšťa staré 32-bitové hry pre Mac na čipoch Apple bez Rosetty"
description: "Medzi otestovanými hrami sú Portal 2, BioShock Infinite a DiRT 3. Potrebujete macOS 14 alebo novší a vlastnú kópiu každej hry."
cover: "/images/library/lib-hw-mac-mini/cover.webp"
coverAlt: "Stolový počítač Apple Mac mini"
coverCredit: "Foto: Seasider53 / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Mac_mini_2024_(cropped).jpg"
tags: [it-správy, gaming, apple]
date: 2026-12-28 07:14
image: /articles/32silicon-32-bit-mac-games/share-sk.jpg
---

Staré 32-bitové hry pre Mac sa dajú opäť spustiť na počítačoch s čipmi Apple. Umožňuje to bezplatná aplikácia s otvoreným kódom 32Silicon, za ktorou stojí Jackson Dam. Vyšla 26. decembra a o deň neskôr nasledovala verzia 0.1.5, s ktorou podľa Notebookchecku fungujú aj Batman: Arkham Asylum a Age of Wonders III.

Apple ukončil podporu 32-bitových programov v systéme macOS Catalina v roku 2019. Odvtedy sa mnohé zakúpené hry pre Mac nedajú spustiť, hoci v knižnici Steamu stále sú.

## Ako to funguje

Rosetta, vlastná prekladová vrstva Applu, zvláda len 64-bitové programy pre Intel, takže sama tu nepomôže. Apple ju navyše postupne ruší. Podľa Notebookchecku bude od macOS 28 fungovať iba pre niektoré staršie hry.

32Silicon ide inou cestou. Inštrukcie hry pre Intel prekladá do kódu Arm počas behu. Zároveň dodáva približne 18 900 systémových funkcií z éry Mac OS X 10.6. Mnohé bolo treba prispôsobiť alebo nanovo napísať podľa verejnej dokumentácie Applu. Grafiku v OpenGL vykresľuje cez Metal.

Kód je zverejnený pod licenciou MIT a projekt uvádza, že kód Applu sa pri vývoji nerozoberal.

## Ktoré hry fungujú

Zoznam otestovaných hier má 16 položiek, okrem iného:

- Portal a Portal 2
- BioShock Infinite
- DiRT 3 a GRID 2
- Surgeon Simulator 2013
- hry PopCap, napríklad Peggle, Bejeweled 3, Zuma's Revenge a Plants vs. Zombies

Podľa hlásení sa spustí aj Left 4 Dead 2 a staršia verzia Half-Life. Fungujú i niektoré bežné programy, napríklad iMovie HD 6, QuickTime Player 7 a Firefox 45.

Vo vlastnom teste projektu dosiahol Portal 2 priemerne 531 snímok za sekundu v rozlíšení 1920x1080 na Macu mini s čipom M4. Verzia pre Windows spustená cez Wine mala 116. Notebookcheck tieto čísla neoveroval. Cenou je pamäť: 32Silicon využil 2 231 MB, viac než dvojnásobok oproti verzii pre Windows.

## Obmedzenia a prvé chyby

Ide o verziu 0.1.5 projektu, ktorý je verejný len pár dní. Podľa jedného používateľského hlásenia hra LEGO Star Wars: The Complete Saga stále padá. Ďalšie hlásenie uvádza asi 80 snímok za sekundu v DiRT 3 na M2 Max so staršou verziou, ale so skresleným zvukom.

Podpora ovládačov je nejednotná. Programy pre PowerPC sa nespustia a rovnako ani hry, ktorých ochrana proti kopírovaniu potrebuje vlastné rozšírenie jadra. Potrebný je macOS 14 alebo novší, aplikácia však bola zatiaľ testovaná len na macOS 27.

## Čo to znamená pre vás

Ak máte na Steame staré hry pre Mac, skúška vás bude stáť iba trochu času. Od každej hry potrebujete vlastnú kópiu, lebo aplikácia neobsahuje herné súbory a overenie vlastníctva v Steame neodstraňuje. Hru vyberte v časti Steam Games, kliknite na Patch a Steam nechajte spustený. Tlačidlo Restore zmenu vráti.

Predtým zvážte tri veci:

- **Aplikácia nemá overenie od Applu.** Raz ju musíte povoliť v systémových nastaveniach v časti o súkromí a bezpečnosti. Sťahujte ju iba z vlastnej stránky projektu na GitHube.
- **Vyhnite sa chráneným online serverom.** Nie je známe, ako na upravenú hru reaguje ochrana proti podvádzaniu od Valve, a zákaz by sa mohol týkať vášho účtu.
- **Spúšťajte len hry, ktorým dôverujete.** Upravená hra môže čítať a meniť vaše súbory.

Zdroje: [Notebookcheck](https://www.notebookcheck.net/Free-app-runs-old-32-bit-Mac-games-such-as-Portal-2-on-Apple-silicon-without-Rosetta.1489157.0.html), [32Silicon na GitHube](https://github.com/JacksonDam/32Silicon)
