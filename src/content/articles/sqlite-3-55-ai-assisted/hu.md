---
title: "Az SQLite alkotója szerint a 3.54.1 volt az utolsó, csak emberek által írt kiadás"
description: "Richard Hipp megerősítette: az SQLite fejlesztői AI-eszközökkel keresnek hibákat és kérnek javítási javaslatokat, de minden módosítást ember hagy jóvá."
cover: "/images/library/lib-keyboard-programmer-2/cover.webp"
coverAlt: "Programozáshoz használt osztott, ergonomikus billentyűzet"
coverCredit: "Fotó: Trougnouf / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Split_keyboard_(IMG_20210503_145935).jpg"
tags: [it-hírek, open-source, szoftver, ai]
date: 2026-12-09 07:33
---

Az SQLite, a telefonokba, böngészőkbe és rengeteg alkalmazásba beépített adatbázismotor fejlesztése AI-támogatásra váltott. Alkotója, D. Richard Hipp a HackerNoonon megjelent interjúban azt mondta, hogy az SQLite 3.54.1 volt az utolsó, teljes egészében emberek által írt kiadás. A Linuxiac december 7-i beszámolója szerint a 3.55-ös verzió az első, amely nagy nyelvi modellek segítségével készült, Hipp pedig a hivatalos SQLite-fórumon magyarázta el a változást.

## A fejlesztők kezében marad az irányítás

Hipp éles határt húzott az AI-támogatott fejlesztés és az AI által önállóan írt szoftver közé. Az SQLite fórumán így fogalmazott: „A fejlesztők továbbra is irányítanak. A fejlesztők végzik továbbra is az összes commitot.”

A Linuxiac szerint az LLM-eszközök javításokat javasolnak, és rámutatnak az SQLite fejlesztői által írt kód hiányosságaira. Azt, hogy mi kerül be a kódba, emberek döntik el. Hipp óvatos azzal kapcsolatban, hogy felügyelet nélkül dolgozzanak az AI-eszközök, és úgy látja, tapasztalt fejlesztők kezében működnek a legjobban. A váltást a gőzfúróhoz hasonlította, amely növelte a munkások termelékenységét, de a képzett kezelőkre továbbra is szükség volt.

A beszámolók nem nevezik meg, pontosan milyen AI-eszközöket használ a csapat, és azt sem sorolják fel, mi változott emiatt az SQLite 3.55-ben.

## Áradnak az AI által írt hibajelentések

A döntés előzménye az AI által generált hibajelentések gyors szaporodása. A Linuxiac szerint ezek 2026 október közepén kezdtek érkezni. A kis SQLite-csapat korábban naponta három-négy jelentést kezelt, egyes napokon viszont már 40 fölé ment a számuk. Sok közülük ritka szélsőséges esetet ír le, mások téves riasztások, mert az AI-eszköz félreértette a dokumentációt.

Az SQLite szigorú tesztelési kultúrájáról és nagyon kicsi magcsapatáról ismert, és a szokásos nyílt forrású módon nem fogad el külső kódhozzájárulást. Ezért figyelemre méltó a lépés: a világ egyik legszélesebb körben telepített szoftvere nyíltan AI-segítséget használ a saját fejlesztéséhez.

Más nyílt forrású projektek is most döntenek ugyanerről. A QEMU a héten jelentette be, hogy engedi az AI-támogatott hozzájárulásokat, és az Alpine Linux is hasonló szabályt tett közzé.

## Mit jelent ez a vállalkozásodnak

Az SQLite a cégek által használt és szállított szoftverek jelentős részében ott fut. Hipp modellje, amelyben az AI javasol, az ember pedig ellenőriz és commitol, gyakorlati minta azoknak a csapatoknak, amelyek a termelékenységet növelnék anélkül, hogy lemondanának a kódjukért viselt felelősségről. A hibajelentések áradata ugyanakkor figyelmeztetés a karbantartóknak: az AI-eszközök valódi szélsőséges eseteket is találnak, de zajt is termelnek, ami a bírálók idejét viszi el.

Forrás: [Linuxiac](https://linuxiac.com/sqlite-creator-confirms-shift-to-ai-assisted-development/), [HackerNoon](https://hackernoon.com/the-last-human-release-of-sqlite), [SQLite Forum](https://sqlite.org/forum/forumpost/7fcd6bdd39c08efc)
