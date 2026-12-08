---
title: "Microsoft čelí kritike za vyhrážky voči bezpečnostnému výskumu"
description: "Verejný spor oživil debatu o tom, kto zodpovedá za bezpečnosť softvéru."
cover: "/images/library/lib-security-locks/cover.webp"
coverAlt: "Súprava nástrojov na otváranie zámkov"
coverCredit: "Foto: Lukkojaska / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Rake_Lock_Picks.png"
tags: [it-správy, bezpečnosť, zraniteľnosti]
date: 2026-05-29 20:15
---

Microsoft čelí ostrej kritike bezpečnostnej komunity po tom, čo naznačil, že proti zverejňovaniu zero-day exploitov pre Windows môže zasiahnuť jeho Digital Crimes Unit. TechCrunch 29. mája 2026 informoval, že známe osobnosti odboru označili postoj firmy za prehnaný a katastrofálny.

## Zraniteľnosti

Pod prezývkou Nightmare Eclipse vyšla počas niekoľkých týždňov séria chýb vo Windows Defender a BitLocker. Patria k nim BlueHammer (CVE-2026-33825), RedSun (CVE-2026-41091), UnDefend (CVE-2026-45498) a YellowKey (CVE-2026-45585). Ku každej pribudol aj exploitový kód, zverejnený na blogu a na GitHube a GitLabe ešte pred opravami. Podľa TechCrunch boli niektoré z chýb odvtedy zneužité pri skutočných útokoch.

Podľa blogu Nightmare Eclipse predchádzalo zverejneniu zlé zaobchádzanie zo strany Microsoftu vrátane straty prístupu k účtu v Microsoft Security Response Center (MSRC). TechCrunch podrobnosti tohto sporu nemal. Oba účty na hostingu kódu boli medzitým zablokované.

## Postoj Microsoftu

MSRC 27. mája zverejnilo blogový príspevok o koordinovanom zverejňovaní zraniteľností. Okrem RedSun, UnDefend, BlueHammer a YellowKey v ňom uviedlo ďalšie dve chyby, GreenPlasma a MiniPlasma, ako zverejnené bez predchádzajúceho oznámenia Microsoftu. Firma sa podľa vlastných slov proti takým krokom rozhodne stavia a zverejnenie kódu proof-of-concept pre neopravené chyby podľa nej nie je nikdy opodstatnené.

Veta, ktorá vyvolala pobúrenie, prišla potom: Digital Crimes Unit bude naďalej viesť konania proti týmto aktérom aj proti tým, ktorí umožňujú ich trestnú činnosť. Microsoft tiež napísal, že hlásenia cez svoj portál pre výskum prijíma bez ohľadu na minulé vzťahy či povesť. Pre TechCrunch sa firma ďalej nevyjadrila.

## Reakcie

Výhrady k formulácii mala Katie Moussouris, zakladajúca osobnosť firmy Luta Security a priekopnícka postava programov odmien za chyby v Microsofte. Podľa vyjadrenia pre TechCrunch bolo už použitie výrazu „zodpovedné“ zverejnenie prvým prehreškom a zmienka o Digital Crimes Unit prehnaná. Microsoft v roku 2010 s prispením Moussouris zaviedol výraz „koordinované zverejnenie“ práve preto, aby sa odpútal od zaťaženého slova „zodpovedné“.

Kevin Beaumont, bývalý zamestnanec Microsoftu a známy bezpečnostný expert, v blogovom príspevku napísal, že postoj firmy je katastrofa, ktorú si spôsobila sama. Pýtal sa tiež, či je tvorba a šírenie proof-of-concept exploitov pre zero-day chyby odteraz trestnou činnosťou.

## Starý spor

Spor otvára starú debatu o tom, kto znáša náklady hľadania chýb. Výskumná komunita od kampane „No More Free Bugs“ z roku 2009 tvrdí, že výrobcovia profitujú z bezplatnej práce, a preto by nemali diktovať podmienky. Výrobcovia odpovedajú, že zverejnenie funkčných exploitov pred opravou ohrozuje ich zákazníkov. Že sú chyby skutočné, nespochybňuje ani jedna strana: Microsoft vydal záznamy CVE pre všetky štyri.

Písali o tom aj: [MSRC Blog](https://www.microsoft.com/en-us/msrc/blog/2026/05/a-shared-responsibility-protecting-customers-through-coordinated-vulnerability-disclosure), [DoublePulsar](https://doublepulsar.com/microsofts-stance-on-zero-day-exploits-is-a-dumpster-fire-of-their-own-making-0946117940a4)

Zdroj: [TechCrunch](https://techcrunch.com/2026/05/29/microsoft-under-fire-for-threatening-security-researcher-with-criminal-investigation/), 29. mája 2026
