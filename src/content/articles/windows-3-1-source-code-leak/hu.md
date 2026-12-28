---
title: "Előkerült a Windows 3.1 forráskódja: egy régi IBM OS/2-lemez képfájljában lapult"
description: "Egy 1997. júliusi lemezkép 15 071 fájlban tartalmazza azt, ami a jelek szerint az eredeti Windows 3.10 kódja. A szerzői jog továbbra is védi."
cover: "/images/library/lib-retro-computer/cover.webp"
coverAlt: "1980-as évekbeli 8 bites otthoni számítógépek gyűjteménye"
coverCredit: "Fotó: Simon Inns / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Acorn_8-bit_microcomputers.jpg"
tags: [it-hírek, software, retro]
date: 2026-12-28 07:38
image: /articles/windows-3-1-source-code-leak/share-hu.jpg
---

Több mint 34 évvel a rendszer megjelenése után felkerült a netre a Windows 3.1 forráskódja. Egy régi IBM OS/2-lemez képfájljában volt, amelyet valaki december 25-én töltött fel az Internet Archive-ra, írja a Notebookcheck. A december 27-i cikk írásakor a feltöltés még elérhető volt, és eltávolítási kérelemről sem lehetett tudni.

A forráskód a program ember által olvasható változata. A Microsoft a Windows 3.1-ét soha nem tette közzé.

## Mi van a lemezen

A lemezkép dátuma 1997. július 19., a leírása az IBM-et és a Microsoftot is megnevezi. A furcsa párosításnak oka van. Az IBM OS/2 rendszere windowsos programokat is tudott futtatni, ehhez pedig a Microsoft Windows-kódját használta. Ezt a részt az IBM Win-OS/2-nek hívta.

A Notebookcheck szerint a lemezen nem az IBM kész Win-OS/2 munkája található. A jelek szerint a Microsoft saját kódja az, abban az állapotban, ahogy a Windows 3.10 1992 márciusában, 103-as buildszámmal elkészült. A gyűjtemény 15 071 fájlból áll, és nagyrészt érintetlennek látszik.

A cikk sem a Microsofttól, sem az IBM-től nem idéz megerősítést. Az eredetre tehát magukból a fájlokból következtetnek.

## Le is lehet fordítani

Egy GitHubon közölt útmutató szerint fejlesztők már működő Windows 3.1-et készítettek a kódból. Ehhez az MS-DOS 6.22-t használták a 86Box emulátorban. A művelet körülbelül 500 MB helyet igényel, és akár öt óráig is tarthat.

Ez erősen arra utal, hogy a gyűjtemény teljes. Egy kiszivárgott töredéket általában nem lehet lefordítani.

## Viccek, ebédek és egy rejtett kapcsoló

A fájlokból az is látszik, hogyan dolgoztak a fejlesztők. A megjegyzések között nyers beszólások is vannak. Az egyik fájl „gabennel” viccelődik, vagyis Gabe Newell-lel, aki a Valve megalapítása előtt a Microsoftnál dolgozott. Egy másikban a gyakornokok ebédjéről szóló levelek és kérdőívek maradtak meg.

A történészeknek az AARD nevű rész a legérdekesebb. Ez egy rejtett ellenőrzés volt, amelynek hamis hibaüzeneteket kellett volna mutatnia, ha a Windows egy versenytárs DOS-án, például DR-DOS-on fut. A Microsoft MSD nevű diagnosztikai programjában van egy dokumentálatlan kapcsoló, amely ezt kikapcsolja. Az ilyen módszerek körüli vita a Notebookcheck szerint 280 millió dolláros megállapodással zárult a Caldera céggel.

## Régi, de nem szabad

A kód kora nem változtat a jogi helyzetén. Továbbra is szerzői jog védi, és attól, hogy letölthető, még nem nyílt forráskódú.

Ez leginkább a Wine-hoz és a ReactOS-hez hasonló projekteknek fontos, amelyek a Microsoft kódja nélkül építik újra a Windows működését. A fejlesztőiknek kerülniük kell a kiszivárgott forrást, mert az elolvasása veszélyeztetheti a munkájuk jogi alapját.

Windows-kód korábban is szivárgott már ki. 2004-ben a Windows 2000 részletei jutottak ki. 2020-ban a Windows NT 3.5, a Windows XP és a Server 2003 kódja került elő.

## Mit jelent ez neked

Hétköznapi felhasználóként nincs biztonsági okod az aggodalomra. A Windows 3.1 támogatása sok éve megszűnt, a mai Windows 11 pedig a különálló NT-vonalra épül.

Ha fejlesztő vagy, semmit se másolj át a fájlokból a saját projektedbe, és ha a Wine-on vagy a ReactOS-en dolgozol, meg se nyisd őket. Ha csak a korszakra vagy kíváncsi, az Internet Archive évek óta kínál böngészőben futó régi Windows 3.1-es programokat.

A kiszivárgott fájlokra nem adunk linket.

Források: [Notebookcheck](https://www.notebookcheck.net/Windows-3-1-source-code-leaks-on-the-Internet-Archive-via-an-old-IBM-OS-2-disc.1488345.0.html), [Tom's Hardware az Internet Archive Windows 3.1-gyűjteményéről](https://www.tomshardware.com/uk/news/internet-archive-windows-3-1-programs,31194.html)
