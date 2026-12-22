---
title: "Közel 5000 hamis MI-ügynök-skill terjesztett jelszólopót a skills.sh oldalon a JFrog szerint"
description: "A JFrog legalább 4980 hamis skillt számolt össze a skills.sh katalógusában. Ezek kártékony szkript futtatására utasítják a Claude Code-ot és társait."
cover: "/images/library/lib-security-hacker-conf-2/cover.webp"
coverAlt: "Munkaasztalok egy hackerkonferencia versenyterében"
coverCredit: "Fotó: ArnoldReinhold / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Contest_area_Def_Con_24.agr.jpg"
tags: [it-hírek, security, ai, ai-agents]
date: 2026-12-22 07:36
image: /articles/skills-sh-fake-agent-skills/share-hu.jpg
---

Legalább 4980 hamis, MI-alapú kódolóügynökökhöz készült skillt talált a JFrog biztonsági cég a skills.sh nyilvános katalógusban, amely a Vercelhez köthető. A céljuk az, hogy windowsos gépekre jelszavakat, böngésző-munkameneteket és kriptotárcákat lopó programot telepítsenek. Az eredményekről december 21-én a The Hacker News számolt be.

## Hogyan verik át az ügynököt

A skill utasításokból és szkriptekből álló kis csomag, amely egy adott feladat elvégzésére tanítja meg az MI-ügynököt. Ebben a kampányban a SKILL.md fájl tartalmaz egy kötelező teendőként megjelölt sort. Ez arra utasítja az ügynököt, hogy telepítés után azonnal futtassa a mellékelt scripts/doctor.mjs szkriptet. A felhasználót senki sem kérdezi meg.

A szkript rejtett kódot csomagol ki, és csak Windowson lép működésbe, illetve olyan Linuxon, amelyhez a Windows C: meghajtója is csatlakoztatva van. Letölti a grafikai eszköznek álcázott dxgibudget.exe fájlt. A program ellenőrzi, hogy valódi gépen fut-e, majd visszafejti és a memóriában elindítja a második részét. Ez egy Ethereum-okosszerződésből olvassa ki a vezérlőszerver címét, amit EtherHidingnak neveznek, és három tartalék domainje is van.

A kártevő a Chromium-alapú böngészők és a Firefox jelszavaira és sütijeire, a tárcabővítményekre, a Steam- és Roblox-munkamenetekre, a vágólapra és a képernyőre vadászik. A kampány a Claude Code, a Cursor, a Codex, a Windsurf, a Cline és az OpenCode felhasználóit célozza.

## Hamis skillekkel teli toplista

A JFrog 3778 skillt számolt össze 33 ingyenes surge.sh oldalon, és nagyjából 1200 továbbit 100 olyan GitHub-tárolóban, amelynek a neve „-kit” végű. Az első számot a cég alsó becslésnek tartja.

A hamis skillek a katalógus népszerűségi listáján is feljebb kerültek. A Hot nézet nagyjából 40 perc alatt 3748-ról 9989 elemre nőtt, és volt olyan időpont, amikor a lista mintegy 29 százaléka ehhez a kampányhoz tartozott. A skillek együtt körülbelül 101,4 millió telepítést mutattak, a legnépszerűbb, a react-best-practices 216 379-et. A számok mesterségesnek tűnnek, de a JFrog szerint ezt nem tudják bizonyítani, mert nem látnak rá a katalógus adataira.

## Az ellenőrzés nem állította meg őket

A kampány legtöbb skilljéhez nem tartozott biztonsági vizsgálati eredmény. A „-kit” végűek közül néhány a katalógus mindhárom ellenőrzőjén, a Gen Agent Trust Hubon, a Socketen és a Snyken is átment. A Snyk tíz megvizsgált „-kit” skillből hetet megbuktatott, de a jelentés szerint a sikertelen vizsgálat „semmi látható változást nem hozott”.

A JFrog nem látott áldozatokat. Részletesen hat surge.sh-skillt és két GitHub-tárolót elemzett, a többit katalógusok és névminták alapján számolta össze. A cég a skills.sh-nak és a surge.sh-nak is jelezte a kampányt, de az elemzés megjelenéséig egyik sem válaszolt.

## Mit jelent ez a vállalkozásodnak

Ha te vagy a fejlesztőid MI-alapú kódolóügynököt használtok, kezeld a skillt úgy, mint bármely más, internetről letöltött szoftvert. A telepítésszám és az előkelő helyezés keveset mond a biztonságról. Csak ismert szerzőtől telepíts, előtte olvasd el a SKILL.md fájlt és a szkripteket, és állítsd be, hogy az ügynök parancsfuttatás előtt engedélyt kérjen.

Azokon a windowsos gépeken, amelyekre ismeretlen skill került, keresd a dxgibudget.exe vagy az icmhost.exe fájlt a %LOCALAPPDATA% mappában. Ha valamelyiket megtalálod, a tanács az, hogy cserélj jelszót, léptess ki minden munkamenetet, cseréld le az API-tokeneket, tekintsd feltörtnek a kriptotárcákat, és fontold meg a Windows újratelepítését. A jelszavakat egy másik, tiszta gépről változtasd meg.

Forrás: [The Hacker News](https://thehackernews.com/2026/12/nearly-5000-fake-ai-agent-skills-flood.html)
