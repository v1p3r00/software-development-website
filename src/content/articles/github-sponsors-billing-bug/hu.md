---
title: "A GitHub bocsánatot kér: a Sponsors hibája két évig díjként könyvelte el az egyszeri adományokat"
description: "A GitHub Sponsors számlázási hibája díjnak tekintette az egyszeri adományokat. Kevesebb mint 20 karbantartó vesztett közel 20 ezer dollárt, a GitHub szerint már fizet."
cover: "/images/library/lib-code-screen/cover.webp"
coverAlt: "Programkód egy számítógép-monitoron"
coverCredit: "Fotó: Markus Spiske markusspiske / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg"
tags: [it-hírek, open-source, github, github-sponsors]
date: 2026-12-12 07:19
image: /articles/github-sponsors-billing-bug/share-hu.jpg
---

A GitHub bocsánatot kért a nyílt forráskódú projektek karbantartóitól, miután kiderült, hogy a GitHub Sponsors számlázási hibája csendben díjként kezelte és visszatartotta az egyszeri adományokat. A problémára ezen a héten Zsolt Ero, az ingyenes OpenFreeMap térképszolgáltatás fejlesztője figyelt fel, amikor egy 1000 dolláros adományból mindössze 60 dollár érkezett meg hozzá. A GitHub szerint kevesebb mint 20 karbantartót érintett a hiba, összesen „valamivel kevesebb mint 20 ezer dollár” értékben (a bit less than $20k), és a céget állítása szerint már javította a hibát és kiküldte az elmaradt kifizetéseket. A történetről a The Register számolt be december 11-én, pénteken.

## 1000 dolláros díj egy 1000 dolláros adományon

Ero, aki hyperknot néven blogol, e-mailt kapott a GitHubtól, hogy egy szervezet egyszeri 1000 dollárral támogatja. Az ezt követő kifizetés 60 dollár volt. Amikor letöltötte a tranzakciós előzményeit, minden szervezeti egyszeri adománynál ugyanezt látta. Egy 2026. december 7-i, 1000 dolláros támogatásból 60 dollár lett, egy 2025-ös 100 dollárosból 6 dollár, egy 50 dollárosból pedig 3 dollár.

A támogatók által megosztott nyugták megmutatták, mi történt. Egy szervezeti nyugtán a támogatás összege 60 dollár, a díj 1000 dollár volt, összesen 1060 dollár. A két számot egyszerűen felcserélte a rendszer. A magánszemélyek adományainál még rosszabb volt a helyzet: az egyik nyugtán 0 dollár támogatás és 200 dollár díj szerepelt. A személyes támogatásokra a GitHub nem számol fel díjat, így az OpenFreeMapnek több mint 4200 dollárt kellett volna kapnia ezekből. Semmit sem kapott.

Ero a projekt első, 2024 szeptemberi egyszeri támogatásáig vezette vissza a hibát, és becslése szerint nagyjából 5400 dollárnyi egyszeri támogatás maradt a GitHubnál „díjként”. „A GitHub NEM fizeti ki ezt a pénzt, az egyszerűen csendben eltűnik” (GitHub does NOT pay out that money, it just silently goes missing), írta a blogján. Az OpenFreeMap havi 219 millió egyedi látogatót jelez, és havonta körülbelül 1100 euró támogatást kap.

A GitHub közzétett szabályai szerint a szervezeti fiókból érkező támogatásokra legfeljebb 6 százalék díj jön: 3 százalék feldolgozási díj és 3 százalék bankkártyás díj. Ezért érkezett meg pontosan 6 százalék minden szervezeti adományból.

## 2024-ben jelezték, javítás nélkül lezárták

A hiba nem volt új. 2024-ben Robin Goetz full-stack fejlesztő a GitHub közösségi fórumán jelezte, hogy elmaradnak a támogatási kifizetései, és „anyagi nehézségekre” (financial strain) hivatkozott. A szálat lezárták. Cassidy Williams, a GitHub fejlesztői kapcsolatokért felelős vezető igazgatója a GitHub közösségi fórumán elismerte, hogy a cég akkor „nem tudta reprodukálni a hibát” (not able to reproduce this bug), ezért nem tervezett javítást. „Sajnáljuk” (We're sorry), tette hozzá.

Williams szerint a GitHub vizsgálata kevesebb mint 20 érintett karbantartót talált. „A hibát kijavítottuk, a javítás telepítése folyamatban van. Az érintett karbantartók megkapják, amit a támogatóik szántak nekik” (The bug has been fixed and is being deployed. The affected maintainers will receive what their sponsors intended), írta. „Mélyen sajnáljuk az érintett karbantartók és támogatók miatt, és mindenki miatt, aki aggódik a kifizetései miatt” (We're deeply sorry to the maintainers and sponsors this affected, and to anyone worried about their payments).

A GitHub szóvivője a The Registernek azt mondta, hogy „egy hiba miatt egyes egyszeri GitHub Sponsor-kifizetéseket véletlenül díjként kezelt a rendszer” (A bug inadvertently caused some one-time GitHub Sponsor payments to be treated as fees), a javítás élesben van, a fennmaradó összegeket pedig elküldték.

## A fejlesztők részletes jelentést várnak

Nem mindenkit nyugtatott meg a bocsánatkérés. A beszélgetésben több fejlesztő nyilvános incidensjelentést kért, amely megmagyarázza, hogyan maradhatott ilyen sokáig észrevétlen a hiba. Egy hozzászóló szerint a hibát „minden állam főügyészének jelenteni kellene” (reported to every state's attorney general).

Az összegek a GitHub méretéhez képest kicsik, az érintetteknek viszont fontosak. A GitHub Sponsors az egyik fő csatorna, amelyen keresztül a széles körben használt nyílt forráskódú projektek egyéni karbantartói pénzt kapnak. A program idén nyáron átlépte a 100 millió dolláros összesített támogatást, a karbantartók nagy része mégis alulfinanszírozott.

## Mit jelent ez a vállalkozásodnak

Ha a céged a GitHubon keresztül támogat nyílt forráskódú projekteket, nézd át a 2024 szeptembere óta kiállított egyszeri támogatási nyugtákat. Ha a díj sor nagyobb, mint maga a támogatás, a pénzed nem jutott el a karbantartóhoz. A GitHub szerint az érintettek megkapják a pénzt, de érdemes megerősíteni a támogatott projektekkel. Ha karbantartó vagy, Ero esetéből egy egyszerű tanulság következik: időnként vesd össze a Sponsors aktivitási listáját a tranzakciós exporttal, mert a kifizetési értesítő önmagában nem mutatta meg a hibát.

Forrás: [The Register](https://www.theregister.com/saas/2026/12/11/github-deeply-sorry-after-billing-bug-slices-large-fees-from-one-time-donations-to-open-source-maintainers/5316149), [hyperknot blog](https://hyperknot.com/blog/github-sponsors-fee-bug/), [GitHub Community](https://github.com/orgs/community/discussions/146835), [GitHub Docs](https://docs.github.com/en/sponsors/getting-started-with-github-sponsors/about-github-sponsors), [Help Net Security](https://www.helpnetsecurity.com/2026/07/21/open-source-github-sponsors-100-million/)
