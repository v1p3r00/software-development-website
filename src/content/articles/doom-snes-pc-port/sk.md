---
title: "Neoficiálny port na PC spustí Doom zo SNES pri 60 fps a viac s myšou a klávesnicou"
description: "DoomSNESRecomp mení verziu Doomu pre Super Nintendo na natívnu hru pre PC so širokouhlým režimom, interpoláciou snímok a vyšším 3D rozlíšením."
cover: "/images/library/lib-gaming-retro/cover.webp"
coverAlt: "Klasická 16-bitová herná konzola s ovládačom"
coverCredit: "Foto: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Sega-Mega-Drive-JP-Mk1-Console-Set.jpg"
tags: [it-správy, modding, retro hry, doom]
date: 2026-12-13 07:05
image: /articles/doom-snes-pc-port/share-sk.jpg
---

Verzia hry Doom pre Super Nintendo má neoficiálny natívny port pre PC. Projekt s názvom DoomSNESRecomp prekonáva nízku snímkovú frekvenciu konzolovej verzie, pridáva širokouhlý režim a vyššie 3D rozlíšenie a podporuje myš aj klávesnicu. Web DSOGaming na neho upozornil v sobotu, kód je dostupný na GitHube.

Na SNES Doom brzdila veľmi nízka snímková frekvencia. Nový port aspoň vizuálne ponúka viac ako 15 snímok za sekundu a ostrejšiu grafiku. John Papadopoulos z DSOGaming píše: „Verzia pre PC je lepšia ako verzia pre SNES. O tom niet pochýb.“ Podľa článku beží port lepšie aj ako aktualizovaná verzia pre SNES s čipom Super FX 3.

## Ako port funguje

Za projektom DoomSNESRecomp stojí Cacodemontube a port stavia na frameworku SNESrecomp. Stránka na GitHube ho opisuje ako PC rekompiláciu verzie Doomu pre SNES. Repozitár neobsahuje herný kód ani grafiku. Hráč potrebuje vlastnú kópiu ROM súboru „Doom (USA).sfc“, ktorú vyberie v spúšťači.

Zostavenia sú k dispozícii pre Windows (x64 aj x86), 64-bitový Linux a macOS na procesoroch Intel aj Apple Silicon. Projekt je stále vo vývoji a v čase písania bola najnovšou verziou v0.04. Stránka uvádza aj jeden známy problém, praskanie v hudbe prvej úrovne E1M1.

## Nové možnosti zobrazenia

Všetky grafické vylepšenia sú predvolene vypnuté. Hráč môže zapnúť:

- **prispôsobivý širokouhlý režim** 4:3, 16:9, 21:9 alebo 32:9, prípadne prispôsobenie oknu,
- **interpoláciu snímok** s voľbami Auto, 60, 90, 120, 144, 165, 240 alebo 360 fps. Dopĺňa snímky medzi vlastnými aktualizáciami hry, takže otáčanie kamery, pohyb zbrane aj mapa sú plynulejšie. DSOGaming zdôrazňuje, že samotná hra nebeží rýchlejšie, časovanie a rýchlosť ostávajú rovnaké,
- **vyššie 3D rozlíšenie** 2x, 3x alebo 4x, čo pri pomere 4:3 znamená 432x288, 648x432 alebo 864x576 pixelov. Rozhranie a zbraň si zachovávajú pôvodnú pixelovú grafiku. DSOGaming odporúča začať na 2x, pretože vyššie stupne viac zaťažujú procesor,
- **priehľadnú mapu**, ktorá kreslí čiary mapy cez stmavený živý obraz a zachováva pôvodné ovládanie mapy aj systém objavovania.

Vysoké rozlíšenie platí aj pre menu, ktoré dostávajú ostrejšie pozadie a vycentrovaný text.

## Ovládanie z PC a doplnky

Port prináša pohyb klávesmi WASD, rozhliadanie myšou s voliteľným pohľadom hore a dole a výber zbraní číselnými klávesmi. Všetky tri epizódy sú odomknuté na každej obtiažnosti. Fungujú aj klasické cheaty z PC ako IDDQD, IDKFA, IDCLIP, IDCLEV a IDMUSxy. Pri cheate na zmenu hudby sa obraz zastaví, kým sa nová skladba nenačíta.

Projekt zapadá do dlhej série neoficiálnych portov založených na rekompilácii, o ktorých DSOGaming tento rok písal, od klasík Nintenda po arkádové hry. Ten istý článok upozorňuje aj na neoficiálny port International Superstar Soccer Deluxe pre PC so širokouhlým obrazom a novými kamerami.

## Čo to znamená pre vás

Ak vlastníte cartridge Doomu pre SNES a chcete vidieť konzolovú verziu bez trhaného obrazu, na modernom PC, Macu či Linuxe je tento port najjednoduchšia cesta. Začnite s predvolenými nastaveniami, potom zapnite širokouhlý režim a interpoláciu a 3D rozlíšenie zvyšujte postupne podľa výkonu procesora. Projekt je v ranej fáze, preto počítajte s chybami a sťahujte ho len z oficiálnej stránky na GitHube.

Zdroj: [DSOGaming](https://www.dsogaming.com/news/you-can-now-play-doom-snes-on-pc-at-60-fps-with-kbm/), [GitHub: DoomSNESRecomp](https://github.com/cacodemontube/doomsnesrecomp)
