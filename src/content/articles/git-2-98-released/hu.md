---
title: "Megjelent a Git 2.98: gyorsabb push, új squash parancs, és már közel a Git 3.0"
description: "A verziószám 2.56-ról 2.98-ra ugrott, ezzel jelzik a fejlesztők, hogy közeleg a Git 3.0. A kiadásban 161 közreműködő 707 commitja van."
cover: "/images/library/lib-open-source-hackathon/cover.webp"
coverAlt: "Fejlesztők laptopokon dolgoznak egy hackathonon"
coverCredit: "Fotó: Vmuru / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Junction_2015.jpg"
tags: [it-hírek, open-source, programming]
date: 2026-12-23 07:24
image: /articles/git-2-98-released/share-hu.jpg
---

December 21-én megjelent a Git 2.98, a verziókezelő következő funkcionális kiadása a 2.56 után. A nagy ugrás a verziószámban szándékos, azt jelzi, hogy közeleg a Git 3.0. A GitHub blogja szerint a kiadásba 161 közreműködő 707 commitja került be, az összefésüléseket nem számítva.

## Út a Git 3.0-ig

A következő szokásos kiadás a Git 2.99 lesz. Utána ugyanazok a hibajavítások két változatban jelennek meg. A Git 3.0.0 a javítások mellett új alapbeállításokat is hoz, a Git 2.99.1 csak a javításokat. Ha még nem állsz készen az új alapértékekre, egy ideig maradhatsz a 2.99-es ágon.

A 3.0 legfontosabb tervezett változásai:

- az új tárolók alapértelmezett objektumformátuma az SHA-256 lesz
- az új tárolók alapból reftable formátumban tárolják a hivatkozásokat
- a Git forráskódból való fordításához Rust kell
- a Phoronix szerint az alapértelmezett ág neve "master" helyett "main" lesz

Pontos dátum nincs, a GitHub blogja szerint az időzítés még nincs kőbe vésve.

## Commitok összevonása egy paranccsal

A kísérleti `git history` parancs `squash` alparancsot kapott. Ez egy commit-tartományt egyetlen commitba von össze, majd újra ráépíti a későbbieket. A `git history squash HEAD~3..HEAD~1` például két commitot egyesít, megtartja a régebbi szerzőjét és az újabb tartalmát.

Vannak korlátai. Az összefésüléseket még nem tudja újrajátszani, ütközéskor pedig megszakad, míg az interaktív rebase megáll, és hagyja, hogy megoldd a helyzetet. A `--dry-run` kapcsolóval előre megnézheted, mely hivatkozások változnának.

## Gyorsabb push nagy tárolókban

Amikor a Git új commitokat fogad, ellenőrzi, hogy nem hiányzik-e objektum. Az új `transfer.connectivityCheck` beállítással elég a megváltozott részeket átnéznie. Alapból továbbra is a teljes ellenőrzés fut, a gyorsabb módot neked kell bekapcsolnod.

Egy 200 000 fájlos mesterséges tesztben egy fájl módosításának feltöltése 19-20 ezredmásodpercig tartott, korábban 68-72 kellett hozzá. A GitHub a saját rendszerében már használja az automatikus módot. Közlése szerint tizenegy nagy tárolónál 68-98 százalékkal csökkent az ellenőrzés processzorideje. Sok commit egyszerre történő küldésekor viszont az új módszer lassabb is lehet.

## Apróbb változások, amelyeket észrevehetsz

- A `git blame` magától beolvassa a `.git-blame-ignore-revs` fájlt, így külön kapcsoló nélkül kihagyhatod a csak formázást végző commitokat.
- A `git status` ütközéses összefésüléskor a `git merge --continue` parancsot ajánlja.
- Helyreálltak a reflog lejárati idői, amelyek a Git 2.50 óta fel voltak cserélve: az elérhető bejegyzéseknél 90, az elérhetetleneknél 30 nap.
- Kijavítottak egy reftable-hibát. Összeomlás után előfordulhatott, hogy a Git egyetlen hivatkozást sem látott, és egy takarítás minden objektumot törölhetett.

## Mit jelent ez neked

Egy átlagos projektnél külön felkészülés nélkül frissíthetsz a 2.98-ra. A 3.0 előtti időt tesztelésre érdemes fordítani. Hozz létre egy SHA-256-os, reftable-t használó tárolót, és nézd meg, elboldogul-e vele a build szervered, a szerkesztőd és a szkriptjeid. Ha magad fordítod a Gitet, ellenőrizd, hogy van-e Rust a környezetben. Nagyon nagy tárolónál próbáld ki a `git config transfer.connectivityCheck auto` parancsot, és mérd meg a különbséget.

Források: [Phoronix](https://www.phoronix.com/news/Git-2.98-Released), [GitHub Blog](https://blog.github.com/open-source/git/highlights-from-git-2-98/)
