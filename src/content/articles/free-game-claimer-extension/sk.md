---
title: "Rozšírenie Free Game Claimer automaticky získava hry zadarmo na Steame, Epicu, GOG a ďalších"
description: "Rozšírenie pre Chrome a Firefox sleduje päť obchodov a hry zadarmo si podľa plánu nárokuje cez existujúce prihlásenie, bez žiadania hesiel."
cover: "/images/library/lib-hw-laptop/cover.webp"
coverAlt: "Podsvietená klávesnica notebooku"
coverCredit: "Foto: Gre123gr / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Backlit_Laptop_Keyboard.jpg"
tags: [it-správy, hry, pc hry, rozšírenia prehliadača]
date: 2026-12-13 07:13
image: /articles/free-game-claimer-extension/share-sk.jpg
---

Rozšírenie prehliadača Free Game Claimer dokáže automaticky pridávať hry zadarmo do účtov na Steame, v Epic Games Store, GOG, IndieGala a Prime Gaming, informoval v sobotu Tom's Hardware s odvolaním na VideoCardz. Rozšírenie funguje v Google Chrome, ďalších prehliadačoch na báze Chromium a vo Firefoxe a jeho kód je zverejnený na GitHube.

Nástroj pochádza od používateľa GitHubu s prezývkou spin311. Najprv vznikol automatický nástroj na získavanie hier z Epic Games Store, z ktorého sa neskôr stalo rozšírenie prehliadača.

## Ako funguje

Rozšírenie nežiada používateľské meno ani heslo. Do jednotlivých obchodov sa prihlásite sami v prehliadači a rozšírenie potom využije uloženú reláciu. Podľa Tom's Hardware si samotná aplikácia prihlasovacie údaje nepýta.

Predvolene raz denne hľadá tituly zadarmo a nárokuje si ich. Plán sa dá zmeniť na spustenie pri štarte prehliadača, každú hodinu, každých 6 alebo 12 hodín. Podľa stránky projektu na GitHube si používateľ vyberie, ktoré platformy sa majú kontrolovať, a vidí počet doteraz získaných hier. Rozšírenie využíva bežné API prehliadača na ukladanie, karty, skripty a časovače.

Tlačidlo „Claim now“ spustí kontrolu okamžite. Podľa Tom's Hardware to často funguje bez chyby, obchody však niekedy zobrazia CAPTCHA, ktorú treba vyriešiť ručne.

Samostatná karta Free Games zobrazuje aktuálne a pripravované hry zadarmo s filtrom podľa služby, čo sa hodí aj tým, ktorí si hry radšej pridávajú ručne.

## Otvorené otázky

Rozdávanie hier zadarmo sa stalo stálou súčasťou PC hrania. Epic Games Store dáva tituly každý týždeň a GOG, Prime Gaming a ďalší pravidelne organizujú akcie. Sledovať viac obchodov je otravné, preto je automatizácia lákavá.

Má to však aj nevýhody. Automaticky pridané hry môžu v knižnici zostať nepovšimnuté, čo oslabuje propagačný zmysel rozdávania. Diskutujúci na fóre sa pýtali aj na zber dát a riziko zneužitia účtu, na čo článok Tom's Hardware neodpovedá. Na stránke na GitHube sú navyše uvedené informácie o licencii MIT aj GPL-3.0, takže presné licenčné podmienky nie sú celkom jasné.

Správy neobsahujú vyjadrenie obchodov a ich podmienky používania týkajúce sa automatického získavania hier správy neriešili.

## Čo to znamená pre vás

Ak chcete každú hru zadarmo bez prezerania piatich obchodov, je to pohodlná možnosť a vďaka práci s reláciou nikdy nezadávate do rozšírenia heslo. Každé rozšírenie, ktoré môže spúšťať skripty na stránkach obchodov, kde ste prihlásení, však dokáže konať vo vašich účtoch. Inštalujte ho preto len z oficiálneho obchodu s rozšíreniami alebo ho zostavte zo zdrojového kódu na GitHube, skontrolujte požadované oprávnenia a na všetkých herných účtoch majte zapnuté dvojfaktorové overenie. Ak uprednostňujete menšiu a vyberanú knižnicu, lepšou voľbou môže byť karta Free Games s ručným pridávaním.

Zdroj: [Tom's Hardware](https://www.tomshardware.com/video-games/pc-gaming/free-game-claimer-browser-extension-claims-free-games-automatically-on-steam-epic-gog-and-more-runs-in-chrome-and-firefox-without-asking-for-credentials), [GitHub](https://github.com/spin311/epic-free-games-claim)
