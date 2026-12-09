---
title: "Anthropic zakazuje používať Claude na hľadanie nových spôsobov prelomenia šifrovania"
description: "Úprava pravidiel používania z 8. decembra zakazuje prácu na prelomení bežne používanej kryptografie. Nové ochrany bežia na Opus 5.5, Fable 5.2 a Mythos 5.2."
cover: "/images/library/lib-ai-neural-2/cover.webp"
coverAlt: "Rady superpočítača v zariadení NASA"
coverCredit: "Foto: Trower, NASA / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Columbia_Supercomputer_-_NASA_Advanced_Supercomputing_Facility.jpg"
tags: [it-správy, ai, regulácia, šifrovanie]
date: 2026-12-09 07:46
---

Spoločnosť Anthropic zmenila svoje pravidlá používania tak, že Claude už nesmie slúžiť na vývoj nových alebo vylepšených metód na prelomenie bežne používanej kryptografie. Zmenu oznámila 8. decembra 2026 v zozname zmien Claude a uviedla, že platí „odo dnes“. Spolu s pravidlom zapla aj rozšírené technické ochrany, ktoré sa snažia takéto požiadavky na najvýkonnejších modeloch rozpoznať a zablokovať.

## Čo je zakázané a čo nie

Podľa zoznamu zmien pravidlá zakazujú používať Claude na to, aby sa „vyvíjali nové alebo vylepšené metódy na prelomenie bežne používanej kryptografie“ a aby sa riešili matematické problémy, na ktorých jej bezpečnosť stojí. Zákaz pokrýva výskum nových útokov na dnešné štandardné algoritmy, na postkvantové algoritmy, ktoré ich majú nahradiť, aj na návrh bezpečných komunikačných protokolov. Zachytené požiadavky systém zaradí do novej kategórie „cryptanalysis“.

Anthropic vymenúva aj prácu, ktorú obmedzovať nechce. Vývojári môžu Claude naďalej používať na pridanie šifrovania do aplikácie, na hľadanie chýb v kryptografickom kóde, na opravu slabín, ako sú zastarané šifrovacie sady alebo slabé náhodné semienka, a na úpravu kódu podľa súčasných odporúčaní. Povolená je aj práca na kvantových algoritmoch, ktoré s kryptografiou nesúvisia.

Firma priznáva, že filtre nebudú presné. Môžu zablokovať aj legitímnu prácu, napríklad návrh novej kryptografie a matematický výskum, ktorý sa s ňou prekrýva, ako je teória čísel a teória výpočtovej zložitosti. Môžu tiež omylom označiť povolené požiadavky. Používatelia Claude Code môžu chybné zablokovanie nahlásiť príkazom `/feedback`.

Rozšírené ochrany bežia na modeloch Claude Opus 5.5, Fable 5.2 a Mythos 5.2. Anthropic očakáva, že sa dotknú menej ako 0,006 percenta relácií na Opuse. Pravidlá platia pre všetkých zákazníkov vrátane členov programu Cyber Verification Program a zoznam zmien neuvádza žiadnu osobitnú výnimku pre akademický výskum.

## Prečo práve teraz

Anthropic zmenu spája so „zrýchľujúcimi sa matematickými schopnosťami“ pokročilých modelov. Cieľom je podľa firmy zabrániť rozvoju metód na prelomenie kryptografie nasadenej v reálnych systémoch. Oznámenie prišlo po týždni, v ktorom sa veľa hovorilo o umelej inteligencii a šifrovaní. OpenAI a Anthropic 5. decembra v spoločnom vyhlásení uviedli, že ich výskumníci nezávisle od seba našli matematické slabiny v časti šifrovania, ktoré chráni internet, no bezprostrednú hrozbu nevidia. Axios a New York Times informovali, že americká Národná bezpečnostná agentúra (NSA) požiadala AI laboratóriá, aby tento výskum pozastavili.

O zmene ešte v ten deň písali Reuters, TechCrunch aj Bloomberg. Reakcie na Hacker News a sociálnych sieťach boli zmiešané. Niektorí výskumníci a obhajcovia digitálnych práv tvrdia, že blokovanie obranného kryptografického výskumu je krok nesprávnym smerom. Paul Grubbs z Michiganskej univerzity zverejnil esej, podľa ktorej je obmedzovanie jazykových modelov pri výskume kryptografie zlý nápad.

Krok zapadá aj do výzvy Microsoftu z toho istého dňa, podľa ktorej by AI navrhnutá na prelamovanie šifrovania mala byť pre súkromné subjekty zo zákona zakázaná.

## Čo to znamená pre vašu firmu

Pre väčšinu firiem sa v bežnej práci nič nemení. Zabudovanie šifrovania do produktov, kontrola kryptografického kódu a oprava slabých nastavení zostávajú povolené. Tímy, ktoré pracujú blízko hranice, napríklad bezpečnostné firmy, kryptografické startupy či univerzitné skupiny, by však mali na najvýkonnejších modeloch Anthropic počítať s občasným odmietnutím a chybné zablokovania nahlasovať. Ide tiež o jeden z prvých prípadov, keď poskytovateľ AI v podmienkach používania uzavrel celú oblasť výskumu, a ďalší ho môžu nasledovať.

Zdroj: [Claude changelog](https://claude.com/changelog/cyber-safeguards-cryptanalysis), [TechCrunch](https://techcrunch.com/2026/12/08/anthropic-bans-use-of-claude-to-research-vulnerabilities-in-widely-used-encryption/), [Reuters](https://www.reuters.com/legal/litigation/anthropic-bars-claude-use-new-methods-break-encryption-2026-12-08/)
