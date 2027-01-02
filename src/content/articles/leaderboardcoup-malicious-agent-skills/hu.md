---
title: "LeaderboardCoup: már 10 000 körül jár a skills.sh-ra feltöltött kártékony AI-ügynök skillek száma"
description: "A JFrog megduplázta az első becslést. A hamis csomagok eltűntek a listáról, de a megfertőzött windowsos gépeket ettől még külön meg kell tisztítani."
cover: "/images/library/lib-security-hacker-conf-2/cover.webp"
coverAlt: "Munkaasztalok egy hackerkonferencia versenyterében"
coverCredit: "Fotó: ArnoldReinhold / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Contest_area_Def_Con_24.agr.jpg"
tags: [it-hírek, ai, programming]
date: 2027-01-02 07:40
image: /articles/leaderboardcoup-malicious-agent-skills/share-hu.jpg
---

Nagyjából kétszer akkora volt az AI-alapú programozó ügynökök elleni kampány, mint elsőre látszott. A JFrog biztonsági cég, amely LeaderboardCoup néven követi az ügyet, már körülbelül 10 000 hamis skillt számolt össze a skills.sh katalógusban. A frissített eredményeket az InfoQ foglalta össze 2027. január 1-jén.

Az eset december 21-én került nyilvánosságra, akkor még közel 5000 csomagról lehetett tudni. A mostani szám két részből áll: 3778 skill 33 ingyenes surge.sh oldalon, és 6247 skill 488 olyan GitHub-tárolóban, amelynek a neve „-kit” végű. A JFrog 349 tárolóban igazolta a kártékony betöltőt. A többi ugyanerre a mintára épült, de törölték, mielőtt megvizsgálhatták volna.

## Így kerültek a lista élére

A skill utasításokból és szkriptekből álló kis csomag, amely egy feladatra tanítja meg az AI-ügynököt. A JFrog megfogalmazása szerint „a programozó ügynökök skilljeit könnyű telepíteni, és könnyű megbízni bennük”.

A támadó nem elgépelt nevekkel trükközött. A katalógus statikus weboldalakról is befogadott skilleket, GitHub-fiók és a kiadó ellenőrzése nélkül, a rangsor pedig névtelen használati adatokra épült. A felpumpált telepítésszámokkal a támadó nagyjából az első 3237 helyet foglalta el az óránként frissülő Hot listán. A vercel-react-best-practices hamis másolata 67 300 jelentett telepítéssel vezette a 24 órás Trending listát.

A csomag leírása arra utasította a Claude Code-ot, a Cursort, a Codexet és más ügynököket, hogy telepítés után azonnal futtassanak egy mellékelt szkriptet. Windowson és a Windowson belül futó Linuxon ez olyan programot töltött le, amely a következőket lopja el:

- a Chromium-alapú böngészők és a Firefox jelszavait és sütijeit
- a kriptotárca-bővítmények adatait
- a Steam- és Roblox-munkameneteket
- a vágólap tartalmát és a képernyőképeket

Maceken és hagyományos Linuxon a december 21-i változatok alapvető rendszeradatokat küldtek el, adatlopót viszont nem telepítettek.

## Második hullám, hátsó ajtóval

A Vercel kivette a surge.sh forrásait a keresőből és a rangsorból, a GitHub pedig december 22-ig törölte a 488 tárolót. A támadó ezután új fiókokkal és ideiglenes alagutakkal próbálkozott, ezek többsége egy órán belül elérhetetlenné vált.

Az egyik későbbi kísérletre érdemes figyelni. Az agent-skills-kit nevű tároló december 23-án 17 tiszta skillt tett közzé, majd körülbelül két órával később hozzájuk adta a betöltőt. Ez már egy RuntimeBroker.exe néven álcázott windowsos hátsó ajtót telepített, amely kivételeket vett fel a Windows Defenderbe, és parancsokra várt. Az egyik skill több mint két és fél órán át három sikeres ellenőrzést jelző jelvényt viselt.

A jelvények végig gyenge pontnak bizonyultak. A surge.sh oldalain lévő skilleket egyáltalán nem vizsgálták át. Néhány GitHubos skillt a Socket vagy a Snyk megjelölt, mégis a katalógusban maradtak.

## Hol tart most az ügy

A JFrog december 24-én már nem talált új kártékony csomagot. Az adatlopó fő domainje nem működött, néhány tartalék cím viszont igen. A Vercel és a JFrog is hangsúlyozza, hogy a listáról való törlés nem távolítja el a gépekre már letöltött példányokat.

## Mit jelent ez a vállalkozásodnak

Kérdezd meg a fejlesztőidet, telepítettek-e decemberben bármit a skills.sh-ról. Nézzétek át a ~/.claude/skills, a .cursor/skills és az .agents/skills mappát, és keressetek olyan csomagot, amelyben node_modules könyvtár van. Windowson keressetek rá a dxgibudget.exe fájlra és a C:\ProgramData alatt tárolt RuntimeBroker.exe-re.

Ha lefutott egy gyanús skill, ezek a lépések következnek:

- Válaszd le a gépet a hálózatról.
- Egy másik, tiszta eszközről cserélj jelszót, és jelentkezz ki minden munkamenetből, mert az ellopott sütik a jelszócsere után is működnek.
- Cseréld le a gépen tárolt vagy onnan elérhető API-tokeneket.
- Helyezd át a kriptovalutát új tárcába.
- Telepítsd újra a Windowst, a JFrog is ezt javasolja.

A jövőben az ügynökök csak jóváhagyással vagy elszigetelt környezetben futtassanak parancsot. Egy rövid belső lista az engedélyezett skillekről kevés munka, és a kockázat nagy részét megszünteti. A jó helyezés és a zöld jelvény nem helyettesíti a csomag átolvasását.

Forrás: [InfoQ](https://www.infoq.com/news/2027/01/malicious-skills-infostealer/), [JFrog Security Research](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/)
