---
title: "Výskumníci obsadili opustené názvy z AI skillov, za 48 hodín prišlo 200-tisíc stiahnutí"
description: "Bloom Security zaregistrovala názvy balíkov, na ktoré stále odkazujú skilly AI agentov. Agenti firiem z Fortune 500 ich stiahli viac než 200-tisíckrát."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Sieťové káble zapojené do prepínača"
coverCredit: "Foto: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-správy, bezpečnosť, umelá-inteligencia, dodávateľský-reťazec]
date: 2026-12-18 07:18
image: /articles/ai-agent-skills-abandoned-packages/share-sk.jpg
---

Bezpečnostná firma Bloom Security ukazuje, že AI agenti stiahnu balík od toho, kto vlastní názov uvedený v súbore so skillom, aj keď pôvodný projekt už dávno neexistuje. Pri experimente opísanom v správe, ktorú firma vopred poskytla webu The Hacker News a ktorá vyšla 17. decembra 2026, výskumníci zaregistrovali neobsadené názvy balíkov, na ktoré odkazujú existujúce skilly, a zverejnili pod nimi neškodné zástupné balíky. Agenti vo viacerých podnikoch vrátane firiem z rebríčka Fortune 500 ich za prvých 48 hodín stiahli viac než 200 000-krát.

## Čo je skill rotsquatting

Skilly pre agentov sú opakovane použiteľné balíky s inštrukciami v prirodzenom jazyku, skriptmi a kontextom, ktoré AI agentovi hovoria, ako splniť úlohu. Skill môže agentovi prikázať nainštalovať balík, naklonovať repozitár alebo stiahnuť dokument. Bloom útok nazýva „skill rotsquatting“. Keď sa odkazovaný projekt zmaže, repozitár premenuje alebo vyprší doména, skill ďalej ukazuje na názov, ktorý nikto nevlastní. Útočník ho môže zaregistrovať a agent sa riadi jeho obsahom.

Podľa správy na to netreba kompromitovaný repozitár, upravené inštrukcie ani zásah človeka. Keďže sa skilly považujú za dôveryhodné inštrukcie, ich príkazy bežia s oprávneniami agenta, čo môže znamenať prístup k zdrojovému kódu, prihlasovacím údajom aj k počítaču vývojára.

Bloom píše, že zastaraný odkaz sám osebe vedie len k nefunkčným inštrukciám, a preto visiaci odkaz v skille nie je len preklep v dokumentácii. Výskumníci dodávajú, že agenti problém ešte zhoršujú: keď inštalácia zlyhá, schopný agent to skúsi znova, vyskúša podobný názov alebo hľadá v registri.

## Aký veľký je problém

Bloom analyzovala päť verejných trhovísk a agregátorov skillov vrátane LobeHub, skills.sh a agentskill.sh. Našla 3 749 visiacich odkazov v 3 526 skilloch. Z odkazovaných názvov bolo 2 692 voľných na registráciu pre kohokoľvek a používalo ich 5 183 skillov. Na jediný zmazaný účet na GitHube ukazovalo 337 skillov.

Problém sa týka aj populárneho kódu. Registrovateľné názvy sa objavili v 56 repozitároch na GitHube s viac než 1 000 hviezdičkami a v 11 s viac než 10 000. Spolu za trhoviská a GitHub napočítala Bloom 10 185 skillov so zastaraným odkazom a 5 377 rôznych názvov. Agregátory, ktoré skilly zrkadlia, šíria chybné odkazy ďalej.

## Známy vzorec, slabšia ochrana

Technika má blízko k iným útokom na dodávateľský reťazec z éry AI, ako sú slopsquatting a HalluSquatting, pri ktorých útočníci registrujú názvy balíkov vymyslené jazykovými modelmi, alebo phantom squatting, ktorý opísal tím Unit 42 firmy Palo Alto Networks. The Hacker News spomína aj phishingové sady Montana Empire, ktoré používali domény vymyslené LLM modelmi.

Bloom upozorňuje, že registre balíkov ako PyPI a npm majú lockfiles, kontrolné hashe a ochranu menných priestorov. Registrom skillov podľa výskumníkov podobné poistky chýbajú.

## Čo to znamená pre vašu firmu

- Pristupujte k skillom ako ku kódu. Pred použitím ich skontrolujte a evidujte, ktoré skilly načítavajú vaši vývojári a agenti.
- Podľa odporúčania Bloom v skilloch pripnite presné verzie balíkov, repozitáre alebo commity.
- Interné skilly držte v interných repozitároch a neodkazujte na interné balíky, registre či domény skôr, než sú verejné. Ak sa tomu nedá vyhnúť, výslovne uveďte požadovaný register.
- Pred zverejnením skillu spustite každý jeho príkaz na čistom počítači.
- Pri premenovaní alebo presune repozitára vyhľadajte skilly, ktoré stále ukazujú na starý názov, aj ich kópie v iných zbierkach.
- Obmedzte, čo môžu agenti robiť na vývojárskych počítačoch. Skill beží s oprávneniami agenta.

## Čo bude ďalej

Bloom použila neškodné zástupné balíky, no počty stiahnutí ukazujú, že skutočný útočník by sa rovnakou cestou dostal do produkčných vývojárskych prostredí. Kým trhoviská so skillmi nezavedú kontrolu integrity a ochranu názvov, zodpovednosť zostáva na autoroch skillov a na firmách, ktoré agentom dovoľujú inštalovať softvér.

Zdroj: [The Hacker News](https://thehackernews.com/2026/12/ai-agents-at-fortune-500-firms-download.html)
