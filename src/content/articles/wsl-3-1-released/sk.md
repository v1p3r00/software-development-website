---
title: "Microsoft vydal WSL 3.1 s desiatkami opráv chýb a vylepšeným nástrojom pre kontajnery"
description: "Nová verzia Windows Subsystem for Linux zlepšuje nástroj wslc, zapína ochranu Arbitrary Code Guard pre službu a opravuje množstvo chýb."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Stolný počítač so systémom Ubuntu Linux"
coverCredit: "Foto: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-správy, linux, windows, vývojári]
date: 2026-12-13 07:35
image: /articles/wsl-3-1-released/share-sk.jpg
---

Microsoft v piatok vydal verziu 3.1 subsystému Windows Subsystem for Linux (WSL). Ide o najnovšiu funkčnú aktualizáciu vrstvy, vďaka ktorej môžu používatelia Windows spúšťať linuxové distribúcie a nástroje vedľa svojich aplikácií pre Windows. Podľa webu Phoronix sa vydanie sústreďuje hlavne na stabilitu. Prináša desiatky opráv chýb v rôznych častiach kódu a k tomu niekoľko nových funkcií a bezpečnostných zmien.

WSL sa stal bežnou súčasťou práce mnohých vývojárov na Windows. Používajú ho na linuxový príkazový riadok, nástroje na zostavovanie, databázy aj kontajnery bez samostatného virtuálneho stroja alebo dvojitého bootovania.

## Zmeny v nástroji pre kontajnery

Časť vylepšení sa týka nástroja wslc, ktorý WSL používa na prácu s kontajnermi. Verzia 3.1 prináša:

- Udalosti Docker obrazov vo výstupe príkazu `wslc events`, takže nástroje, ktoré sledujú udalosti, teraz vidia aj prácu s obrazmi.
- Bezpečnejšie prekladanie adresy localhost vo WSLC.
- Lepšiu diagnostiku pri štarte WSLC, vďaka ktorej sa ľahšie zistí, prečo sa kontajnerové prostredie nespustilo.

## Sieť a bezpečnosť

Microsoft zapol voľbu TCP_NODELAY pre spojenia, ktoré cez localhost presmerúvajú prevádzku. Táto voľba vypína zhromažďovanie malých sieťových paketov do väčších, čo zvyčajne znižuje oneskorenie pri interaktívnej prevádzke. Ide napríklad o vývojové servery, debuggery a databázových klientov, ktorí sa cez localhost pripájajú k službám v Linuxe.

V oblasti bezpečnosti je teraz na úrovni služby zapnutá ochrana Arbitrary Code Guard (ACG). Ide o ochranu Windows proti zneužitiu, ktorá bráni procesu vytvárať alebo meniť spustiteľný kód v pamäti počas behu. Phoronix zmenu opisuje ako spôsob, ako zlepšiť bezpečnosť procesov služby WSL.

## Viditeľnejšie nastavenie udržiavania VM

Vydanie tiež zviditeľňuje nastavenie „Keep WSL VM alive“. To určuje, či má odľahčený virtuálny stroj, na ktorom WSL beží, zostať zapnutý aj vtedy, keď nebeží žiadny linuxový proces. Ak zostane zapnutý, odpadne čakanie pri štarte. Ak sa vypne, uvoľní pamäť pre iné aplikácie.

Úplný zoznam zmien je v poznámkach k vydaniu WSL 3.1.0 na GitHube.

## Čo to znamená pre vašu firmu

Pre vývojárske tímy, ktoré pracujú na Windows, ale nasadzujú na linuxové servery, majú aktualizácie WSL priamy vplyv na každodennú prácu. Verzia 3.1 je údržbové vydanie, takže hlavným dôvodom na inštaláciu sú opravy chýb a lepšia ochrana.

- Aktualizáciu zavádzajte na vývojárske počítače kontrolovane, napríklad najprv v pilotnej skupine, a overte, či interné skripty a kontajnerové postupy stále fungujú.
- Ak tím používa wslc na kontajnery, pri problémoch so štartom si pozrite nové diagnostické informácie.
- Stanovte firemné predvolené nastavenie pre „Keep WSL VM alive“. Na notebookoch s menšou pamäťou môže byť lepšie, keď sa virtuálny stroj pri nečinnosti vypne.
- Zaraďte WSL medzi softvér, ktorý IT oddelenie pravidelne aktualizuje, keďže spúšťa kód s prístupom k súborom Windows aj Linuxu.

Zdroj: [Phoronix](https://www.phoronix.com/news/Windows-WSL-3.1-Released)
