---
title: "Valve vypol kooperatívne hľadanie hráčov v Portal 2 pre obavy z chyby v Source engine"
description: "Aktualizácia na Steame s popisom \"bezpečnostné opravy\" odstránila v Portal 2 hľadanie náhodného partnera. Hráči sa obávajú vzdialeného spustenia kódu."
cover: "/images/library/lib-gaming-pc-2/cover.webp"
coverAlt: "Herné PC so svietiacimi komponentmi za skleneným bokom"
coverCredit: "Foto: PantheraLeo1359531 / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Gaming-PC_20240426_HOF2496-HDR_RAW-Export.png"
tags: [it-správy, gaming, bezpečnosť, valve]
date: 2026-12-08 07:22
---

Valve aktualizáciou na Steame, ktorú vydal v skorých ranných hodinách 7. decembra, vypol v hre Portal 2 funkciu „Find a Partner Online", teda náhodné hľadanie spoluhráča pre kooperatívny režim. Poznámka k aktualizácii obsahuje len vetu „Security fixes and improvements", čiže bezpečnostné opravy a vylepšenia. Krok prišiel v čase, keď hráči varujú pred možnou chybou umožňujúcou vzdialené spustenie kódu v starších hrách na Source engine, informovali weby GamesRadar, VGTimes a Press Continue.

## Čo sa zmenilo

Podľa Press Continue vyšla aktualizácia 7. decembra o 1.52 východoamerického času, v sídle Valve bol ešte neskorý večer 6. decembra. Funkcia Find a Partner Online doteraz spájala neznámych hráčov do kampane pre dvoch. Podľa VGTimes sa teraz hráč bez kamaráta, ktorého by pozval, do kooperatívnej kampane vôbec nedostane.

Valve zmenu nevysvetlil. GamesRadar uvádza, že firma nepotvrdila súvis aktualizácie s bezpečnostnými obavami, hoci načasovanie je „určite výrečné". Podľa VGTimes Valve neodpovedal ani na otázky novinárov.

## Obavy zo zraniteľnosti

Komunitní moderátori na Discorde a používatelia subredditu o Portale radili hráčom vyhýbať sa online hľadaniu hráčov. Tvrdia, že hackeri našli v hrách na Source 1 chybu umožňujúcu vzdialené spustenie kódu (RCE), cez ktorú sa dá nainštalovať malvér. Žiadny z webov nedokázal potvrdiť, že sa to naozaj deje.

Press Continue preveril technické tvrdenia. Hlásenie na GitHube otvorené 6. decembra opisuje chybu v starom hlasovom kodeku CELT: škodlivý komunitný server môže poslať neplatné číslo verzie a neopravený klient spadne. Samotné hlásenie uvádza, že to „will only cause a crash", teda spôsobí len pád. Na spustenie kódu by bolo treba zreťaziť ďalšie chyby a obísť ochranu ASLR, takýto reťazec však nikto neukázal. Autor ukážkového exploitu neskôr označenie „RCE" stiahol a hovoril o „a remote crash with the potential for RCE if ASLR is bypassed".

Virálne varovanie na fórach Steamu hovorilo o RCE „vo všetkých hrách Source 1", Press Continue však nenašiel žiadnu verejnú ukážku spustenia kódu ani potvrdený prienik. Web cituje aj GameByte, podľa ktorého moderátori vedia o „najmenej jednom" hráčovi, ktorého počítač sa nakazil cez hľadanie hráčov v Portal 2 na staršej verzii. Ani to nie je potvrdené.

## V pozadí uniknutý zdrojový kód

Obavy nasledujú po sérii únikov. Podľa VGTimes sa koncom novembra objavil celý zdrojový kód Portal 2 vrátane odkazov na zrušenú Half-Life 2: Episode Three a 5. decembra unikol kód Left 4 Dead 2. Press Continue upozorňuje, že súvislosť medzi únikmi a hlásenými zraniteľnosťami sa nepotvrdila.

Valve opravoval iné hry na Source ešte pred šírením varovaní. Left 4 Dead a Left 4 Dead 2 dostali 24. novembra opravu „niekoľkých vzdialených pádov a exploitov" a Team Fortress 2 23. novembra „vylepšenia bezpečnosti a stability". Hráči za potenciálne ohrozený považujú aj Counter-Strike: Global Offensive, v týchto hrách však hľadanie hráčov vypnuté nie je.

## Koho sa to týka

Problém sa podľa všetkého týka len verzie na Steame. Podľa GamesRadaru nič nenaznačuje, že by bola zraniteľná verzia pre Switch v kolekcii Portal: Companion Collection, a vydania pre PS3 a Xbox 360 takéto hľadanie hráčov nemali. Podľa VGTimes hráči Valve vyčítajú, že namiesto „skalpela" siahol po „kladive", a obávajú sa, že sa funkcia už nevráti.

## Čo to znamená pre vašu firmu

Staré multiplayerové hry často bežia na kóde, na ktorý nikto desať rokov nesiahol, a uniknutý zdrojový kód uľahčuje hľadanie chýb. Firemné notebooky či zdieľané počítače so staršími hrami zo Steamu sú malou, ale skutočnou plochou pre útok. Kým Valve nepovie viac, je rozumné hry aktualizovať a v tituloch na Source 1 sa nepripájať na neznáme komunitné servery.

## Čo to znamená pre vás

Kooperatívny režim Portal 2 sa dá stále hrať, ak pozvete kamaráta. Hľadanie náhodného partnera je zatiaľ preč a Valve nepovedal, či sa vráti.

Zdroj: [GamesRadar](https://www.gamesradar.com/games/platformer/valve-disables-portal-2-co-op-matchmaking-amid-source-engine-hacking-scare/), [VGTimes](https://vgtimes.com/gaming-news/177111-portal-2-disables-random-co-op-matchmaking-amid-exploit-warnings.html), [Press Continue](https://www.press-continue.com/news/portal-2-patch-coop-matchmaking-off-source-exploit-warning/)
