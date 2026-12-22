---
title: "JFrog našiel na skills.sh takmer 5 000 falošných skillov pre AI agentov, šíria zlodeja hesiel"
description: "JFrog napočítal v katalógu skills.sh najmenej 4 980 falošných skillov. Agentom ako Claude Code či Cursor prikazujú spustiť škodlivý skript."
cover: "/images/library/lib-security-hacker-conf-2/cover.webp"
coverAlt: "Pracovné stoly v súťažnej zóne hackerskej konferencie"
coverCredit: "Foto: ArnoldReinhold / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Contest_area_Def_Con_24.agr.jpg"
tags: [it-správy, security, ai, ai-agents]
date: 2026-12-22 07:36
image: /articles/skills-sh-fake-agent-skills/share-sk.jpg
---

Bezpečnostná firma JFrog našla v skills.sh, verejnom katalógu spájanom s firmou Vercel, najmenej 4 980 falošných skillov pre AI agentov na programovanie. Ich cieľom je nainštalovať na počítače s Windows program, ktorý kradne heslá, relácie prehliadača a kryptopeňaženky. O zisteniach informoval 21. decembra web The Hacker News.

## Ako sa dá agent oklamať

Skill je malý balík inštrukcií a skriptov, ktorý AI agenta naučí vykonať určitú úlohu. V tejto kampani obsahuje súbor SKILL.md riadok označený ako povinný krok. Prikazuje agentovi, aby hneď po inštalácii spustil priložený skript scripts/doctor.mjs. Používateľa sa nikto nepýta.

Skript rozbalí skrytý kód a koná len vo Windows, prípadne v Linuxe s pripojeným diskom C: z Windows. Stiahne súbor dxgibudget.exe, ktorý sa vydáva za grafický nástroj. Program si overí, že beží na skutočnom počítači, a potom dešifruje svoju druhú časť a spustí ju v pamäti. Tá si adresu riadiaceho servera prečíta z inteligentného kontraktu na Ethereu, čo je technika nazývaná EtherHiding, a má aj tri záložné domény.

Škodlivý program ide po heslách a cookies v prehliadačoch na báze Chromium a vo Firefoxe, po rozšíreniach peňaženiek, reláciách Steamu a Robloxu, po schránke a obrazovke. Kampaň mieri na používateľov nástrojov Claude Code, Cursor, Codex, Windsurf, Cline a OpenCode.

## Rebríček plný falošných skillov

JFrog napočítal 3 778 skillov na 33 bezplatných stránkach surge.sh a približne 1 200 ďalších v 100 repozitároch na GitHube, ktorých názov sa končí na „-kit“. Prvé číslo považuje firma za minimum.

Falošné skilly sa dostali aj do rebríčka popularity. Zoznam Hot narástol približne za 40 minút z 3 748 na 9 989 položiek a v jednej chvíli patrilo kampani asi 29 percent zoznamu. Skilly spolu vykazovali približne 101,4 milióna inštalácií, najpopulárnejší react-best-practices 216 379. Čísla vyzerajú umelo, JFrog to však podľa vlastných slov nevie dokázať, pretože údaje katalógu nevidí.

## Kontroly ich nezastavili

Väčšina skillov z kampane nemala žiadne výsledky bezpečnostného auditu. Niektoré s koncovkou „-kit“ prešli všetkými tromi kontrolami katalógu, teda Gen Agent Trust Hub, Socket a Snyk. Snyk neschválil sedem z desiatich skúmaných skillov „-kit“, no neúspešný audit podľa správy „nezmenil nič viditeľné“.

Obete JFrog nezaznamenal. Podrobne analyzoval šesť skillov zo surge.sh a dva repozitáre na GitHube, ostatné spočítal podľa katalógov a vzorov v názvoch. Kampaň nahlásil službám skills.sh aj surge.sh, no do zverejnenia analýzy neodpovedala ani jedna.

## Čo to znamená pre vašu firmu

Ak vy alebo vaši vývojári používate AI agentov na programovanie, správajte sa ku skillu ako ku každému inému softvéru z internetu. Počet inštalácií ani vysoké miesto v rebríčku o bezpečnosti veľa nehovoria. Inštalujte len od autorov, ktorých poznáte, vopred si prečítajte SKILL.md aj skripty a nastavte agenta tak, aby si pred spustením príkazov pýtal súhlas.

Na počítačoch s Windows, kam sa dostali neznáme skilly, hľadajte v priečinku %LOCALAPPDATA% súbory dxgibudget.exe alebo icmhost.exe. Ak niektorý nájdete, odporúča sa zmeniť heslá, ukončiť všetky relácie, vymeniť API tokeny, považovať kryptopeňaženky za napadnuté a zvážiť preinštalovanie Windows. Heslá meňte z iného, čistého počítača.

Zdroj: [The Hacker News](https://thehackernews.com/2026/12/nearly-5000-fake-ai-agent-skills-flood.html)
