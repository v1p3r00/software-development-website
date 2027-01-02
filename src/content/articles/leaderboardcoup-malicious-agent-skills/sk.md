---
title: "LeaderboardCoup: falošných skillov pre AI agentov na skills.sh bolo približne 10 000"
description: "JFrog zdvojnásobil prvý odhad. Škodlivé balíky z katalógu zmizli, infikované počítače s Windows však treba vyčistiť samostatne a zmeniť heslá."
cover: "/images/library/lib-security-hacker-conf-2/cover.webp"
coverAlt: "Pracovné stoly v súťažnej zóne hackerskej konferencie"
coverCredit: "Foto: ArnoldReinhold / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Contest_area_Def_Con_24.agr.jpg"
tags: [it-správy, ai, programming]
date: 2027-01-02 07:40
image: /articles/leaderboardcoup-malicious-agent-skills/share-sk.jpg
---

Kampaň, ktorá zaplavila katalóg skills.sh škodlivými doplnkami pre programovacích AI agentov, bola asi dvakrát väčšia, než sa zdalo. Bezpečnostná firma JFrog ju označuje ako LeaderboardCoup a napočítala už približne 10 000 falošných skillov. Aktualizované zistenia zhrnul 1. januára 2027 web InfoQ.

Keď sa prípad 21. decembra dostal na verejnosť, hovorilo sa o takmer 5 000 balíkoch. Súčasný počet tvorí 3 778 skillov na 33 bezplatných stránkach surge.sh a 6 247 skillov v 488 repozitároch na GitHube, ktorých názov sa končí na „-kit“. JFrog potvrdil škodlivý zavádzač v 349 z nich. Ostatné zodpovedali rovnakému vzoru, no boli zmazané skôr, než sa dali preskúmať.

## Ako sa dostali na vrchol rebríčka

Skill je malý balík pokynov a skriptov, ktorý naučí AI agenta určitú úlohu. JFrog píše, že „skilly pre programovacích agentov sa ľahko inštalujú a ľahko sa im dôveruje“.

Útočník sa nespoliehal na preklepy v názvoch. Katalóg prijímal skilly aj zo statických webov bez účtu na GitHube a bez kontroly vydavateľa. Poradie vychádzalo z anonymných údajov o používaní. Nafúknuté počty inštalácií obsadili zhruba prvých 3 237 miest hodinového rebríčka Hot. Falošná kópia skillu vercel-react-best-practices viedla 24-hodinový rebríček Trending so 67 300 vykázanými inštaláciami.

Pokyny v balíku prikazovali agentom, ako sú Claude Code, Cursor a Codex, spustiť hneď po inštalácii priložený skript. Vo Windows a v Linuxe bežiacom vnútri Windows skript stiahol program, ktorý kradne:

- heslá a cookies z prehliadačov Chromium a Firefox
- údaje z rozšírení kryptopeňaženiek
- prihlásenia do služieb Steam a Roblox
- obsah schránky a snímky obrazovky

V systéme macOS a v bežnom Linuxe posielali verzie z 21. decembra útočníkovi základné údaje o systéme, program na krádež dát však neinštalovali.

## Druhá vlna so zadnými vrátkami

Vercel odstránil zdroje zo surge.sh z vyhľadávania a rebríčkov a GitHub do 22. decembra zmazal všetkých 488 repozitárov. Útočník potom skúšal nové účty a dočasné tunely, väčšina z nich prestala fungovať do hodiny.

Jeden neskorší pokus si zaslúži pozornosť. Repozitár agent-skills-kit zverejnil 23. decembra 17 čistých skillov a asi o dve hodiny k nim pridal zavádzač. Ten inštaloval zadné vrátka pre Windows zamaskované ako RuntimeBroker.exe, pridával výnimky do programu Windows Defender a čakal na príkazy. Jeden zo skillov mal viac než dve a pol hodiny tri odznaky o úspešnej kontrole.

Odznaky boli slabým miestom počas celej kampane. Skilly zo surge.sh nikto neskenoval. Niektoré skilly z GitHubu označili nástroje Socket alebo Snyk za škodlivé, v katalógu však zostali.

## Aký je stav teraz

JFrog 24. decembra nehlásil žiadne nové škodlivé položky. Hlavná doména programu už nefungovala, niektoré záložné adresy áno. Vercel aj JFrog zdôrazňujú, že odstránenie z katalógu nezmaže kópie, ktoré už v počítačoch sú.

## Čo to znamená pre vašu firmu

Opýtajte sa svojich vývojárov, či v decembri inštalovali niečo zo skills.sh. Prezrite priečinky ~/.claude/skills, .cursor/skills a .agents/skills a hľadajte balíky, ktoré obsahujú adresár node_modules. Vo Windows vyhľadajte súbor dxgibudget.exe a RuntimeBroker.exe uložený pod C:\ProgramData.

Ak sa podozrivý skill spustil, postupujte takto:

- Odpojte počítač od siete.
- Z iného, čistého zariadenia zmeňte heslá a odhláste všetky relácie, pretože ukradnuté cookies fungujú aj po zmene hesla.
- Vymeňte API tokeny, ktoré boli v počítači uložené alebo z neho dostupné.
- Presuňte kryptomeny do novej peňaženky.
- Preinštalujte Windows, odporúča to aj JFrog.

Do budúcna dovoľte agentom spúšťať príkazy iba po schválení alebo v izolovanom prostredí. Krátky interný zoznam povolených skillov stojí málo práce a odstráni väčšinu rizika. Dobré umiestnenie ani zelený odznak nenahradia prečítanie balíka.

Zdroj: [InfoQ](https://www.infoq.com/news/2027/01/malicious-skills-infostealer/), [JFrog Security Research](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/)
