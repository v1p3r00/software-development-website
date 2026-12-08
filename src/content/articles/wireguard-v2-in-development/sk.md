---
title: "Vzniká WireGuard v2 na ochranu pred lámaním šifier pomocou AI"
description: "Hlavný vývojár Jason Donenfeld to potvrdil s odkazom na obavy, že AI prelomí dnešnú kryptografiu."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Dobrovoľník opravuje počítač na podujatí Linux Day"
coverCredit: "Foto: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-správy, linux, bezpečnosť, open source]
date: 2026-12-04 18:15
---

Jason A. Donenfeld, tvorca VPN protokolu WireGuard, začal pracovať na druhej verzii protokolu s odvolaním na nedávne pokroky v matematike s pomocou AI, ktoré by mohli oslabiť dnešnú kryptografiu. Prácu oznámil príspevok v mailing liste WireGuard z 2. decembra 2026 a Phoronix o ňom informoval 4. decembra.

## Prečo práve teraz

Príspevok s názvom Post Quantum WireGuard, WireGuard v2, ongoing AI discoveries, and so forth reaguje na verejnú diskusiu o nových matematických výsledkoch nástrojov AI, ktoré by mohli ovplyvniť kryptografickú bezpečnosť. Podľa Donenfelda projekt WireGuard o tom vie a aktívne hľadá cestu vpred. Príspevok odkazuje aj na tlačovú správu NSA o prechode na postkvantovú kryptografiu.

Podľa príspevku sa už začalo skúmanie aktualizácie protokolu pre WireGuard v2, mailing list však nie je miestom na spoločný návrh.

## Navrhnutý na zmenu

WireGuard bol navrhnutý s verziovanou kryptografiou. Namiesto toho, aby sa strany dohadovali medzi mnohými algoritmami, čo spôsobovalo problémy starším protokolom, každá verzia WireGuardu používa jednu pevnú sadu primitív. Keď sú prelomené, číslo verzie sa zvýši a príde nový softvér. Podľa Donenfelda vyjde nový softvér, keď sa niečo pokazí, alebo ešte lepšie skôr.

Ťažké je zachovať silné stránky WireGuardu, malý kód, rýchlosť a jednoduchú konfiguráciu, a pritom nahradiť kryptografiu na eliptických krivkách, ktorú dnes používa. Postkvantové algoritmy majú spravidla oveľa väčšie kľúče a správy. Podľa Donenfelda bola kryptografia na eliptických krivkách v ideálnom bode pohodlia, od ktorého sa teraz bude musieť ísť ďalej.

## Ochrana dostupná už dnes

Kto sa obáva už teraz, nemusí čakať. WireGuard už podporuje voliteľný 256-bitový vopred zdieľaný kľúč. Ak sa vymení bezpečným offline kanálom, bezpečnosť tunela stojí na symetrickom kľúči ChaCha20, nie na eliptických krivkách, ktoré ohrozujú kvantové počítače. Kde offline výmena nie je praktická, možno v existujúcom tuneli spustiť jednu alebo viac postkvantových výmen kľúčov a výsledok vložiť na miesto vopred zdieľaného kľúča. Podľa Donenfelda to niektorí poskytovatelia VPN už robia.

## Zatiaľ bez harmonogramu

Príspevok neuvádza harmonogram, zvolené algoritmy ani špecifikáciu. WireGuard je súčasťou jadra Linuxu a používa ho mnoho komerčných VPN služieb, takže zavedenie v2 si bude vyžadovať starostlivosť naprieč operačnými systémami aj poskytovateľmi.

Celá správa je v [mailing liste WireGuard](https://lists.zx2c4.com/pipermail/wireguard/2026-December/009817.html).

Zdroj: [Phoronix](https://www.phoronix.com/news/WireGuard-v2-Development), 4. decembra 2026
