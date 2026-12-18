---
title: "A Perplexity kódoló ügynöke feladat közben is válthat MI-modellt"
description: "A Perplexity for Engineering a Mac alkalmazásban és a parancssorban érhető el Pro és Max előfizetőknek, távoli gépekkel és tovább dolgozó ügynökökkel."
cover: "/images/library/lib-keyboard-programmer/cover.webp"
coverAlt: "Klasszikus IBM Model M mechanikus billentyűzet"
coverCredit: "Fotó: Wilfredo Rodríguez (Wilfredor) / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:IBM_Model_M_Spanish_layout_Keyboard.jpg"
tags: [it-hírek, programozás, mesterséges-intelligencia]
date: 2026-12-18 07:28
image: /articles/perplexity-engineering-coding-agent/share-hu.jpg
---

A Perplexity kiadta a Perplexity for Engineering nevű MI-alapú kódoló ügynököt, amely a cég Mac alkalmazásában és a Perplexity parancssori eszközében fut. A 2026. december 17-i bejelentéssel a keresőcég határozottan belép a szoftverfejlesztési eszközök piacára. A legfőbb érv a rugalmasság: a fejlesztők egy feladat közepén is átválthatnak különböző szolgáltatók modelljei között, és a feladat előzménye megmarad.

"Perplexity is now a coding agent", azaz a Perplexity mostantól kódoló ügynök, írta Aravind Srinivas vezérigazgató az X-en az indulás napján.

## Házon belül kipróbálva

A Perplexity szerint az eszköz a cégen belül nem új. A mérnökeik már most sokat használják, és Srinivas a 9to5Mac szerint azt mondta, hogy december első hetében a cég pull requestjeinek 80 százaléka ezen keresztül készült.

A cég korábban leírta, hogyan épített fel két mérnök több száz MI-ügynök segítségével két hónap alatt a CobbleDB magját. Ez az adatbázis szolgálja ki a webes tartalmat a Perplexity keresőjének. Az ügynökök jelezték a mentési és visszaállítási hibákat, teszteket írtak és javításokat készítettek elő, a mérnökök pedig döntöttek arról, mi kerül élesbe. Akkor a Perplexity "an internal system that operates a swarm of coding agents" néven hivatkozott rá, most pedig elárulta, hogy ez volt a Perplexity for Engineering. A cég szerint a CobbleDB medián oldalköteg-olvasási ideje 31,4 ms-ról 5,6 ms-ra csökkent.

## Modellváltás és párban dolgozás

Minden modell ugyanabban a keretben fut, ezt a Perplexity Code Mode-nak hívja. A fejlesztők bármely élvonalbeli szolgáltató modelljét használhatják, és üzenetről üzenetre válthatnak köztük. Modellváltáskor a feladat teljes előzménye megmarad. Két modell párban is dolgozhat: az egyik kódot ír, a másik átnézi.

A Perplexity az Artificial Analysis Coding Agent Index eredményeire hivatkozik, ahol a CLI 60,2 pontot ért el úgy, hogy a Gemini 4 Carbon írta a kódot, a Claude Opus 5.5 pedig ellenőrizte. A cég szerint ugyanez a két modell a saját szolgáltatója eszközében 55, illetve 58 pontot kapott. Saját tesztjeiben alacsonyabb API-költséget is mért, mint az OpenAI Codex és az Anthropic Claude Code esetében. Ezek a gyártó számai, nem független mérések.

## Ügynökök más gépeken

Az ügynököknek nem kell ugyanazon a számítógépen futniuk. A Connected Devices funkció összeköthet egy laptopot, egy munkaállomást vagy távoli Linux- és GPU-szervereket, a meglévő SSH-beállítások pedig importálhatók. A fejlesztő elindíthat egy feladatot a MacBookon, lecsukhatja a gépet, és az ügynök máshol tovább dolgozik.

Új a Teammates is: ezek tartós ügynökök hosszabb feladatokra. Rendszeresen jelentkeznek, beszámolnak a haladásról, és jóváhagyást kérnek a fontosabb lépések előtt. A munka Perplexityben vagy Slackben adható át, a Macen vagy terminálban indított feladatok pedig weben, Slackben, iOS-en vagy Androidon is követhetők, a változások átnézésével együtt.

## Elérhetőség

A Perplexity for Engineering minden Pro és Max előfizetés része. A CLI macOS-en és Linuxon fut, Windows-támogatásról nincs szó. A felhasználók átköltöztethetik a csevegéseiket, skilljeiket és távoli MCP-szervereiket a Claude Code-ból vagy a Codexből. A vállalati változat identitás- és jogosultságkezelést, erőforrás-szabályozást és közös, modellfüggetlen keretet ad.

## Mit jelent ez a vállalkozásodnak

- **Kisebb kitettség egy szolgáltatónak.** Egy eszközön belüli modellváltással valódi munkán lehet összehasonlítani a szolgáltatókat.
- **A meglévő előfizetés fedezheti.** Akinek már van Perplexity Pro vagy Max csomagja, új szerződés nélkül kipróbálhatja.
- **Szabályozás kell.** A laptop lecsukása után távoli szervereken dolgozó ügynököknél egyértelmű hozzáférési, jóváhagyási és kódellenőrzési szabályok kellenek.
- **Óvatosan a benchmarkokkal.** A számok a Perplexitytől származnak, ezért egy rövid belső próba biztosabb alap a döntéshez.

## Mi következik

A kódoló ügynökök piacán már ott van a Claude Code, a Codex és a Cursor. A Perplexity arra fogad, hogy a modellsemleges eszköz vonzó azoknak a csapatoknak, amelyek nem akarnak egyetlen MI-szolgáltató mellett elköteleződni. Hogy ez beválik-e, azt a független tesztek és a vállalati felhasználás mutatja majd meg.

Forrás: [9to5Mac](https://9to5mac.com/2026/12/17/perplexity-for-engineering-mac-ai-coding-agent/), [Perplexity](https://www.perplexity.ai/hub/blog/introducing-perplexity-for-engineering)
