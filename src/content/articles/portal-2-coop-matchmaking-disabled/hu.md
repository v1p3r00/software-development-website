---
title: "A Valve kikapcsolta a Portal 2 kooperatív párkeresőjét a Source-motoros sebezhetőségtől tartva"
description: "Egy „biztonsági javításokat” ígérő Steam-frissítés eltávolította a Portal 2 véletlen partnerkeresőjét. A játékosok távoli kódfuttatási hibától tartanak."
cover: "/images/library/lib-gaming-pc-2/cover.webp"
coverAlt: "Gamer PC világító alkatrészekkel, üveg oldallap mögött"
coverCredit: "Fotó: PantheraLeo1359531 / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Gaming-PC_20240426_HOF2496-HDR_RAW-Export.png"
tags: [it-hírek, gaming, biztonság, valve]
date: 2026-12-08 07:22
---

A Valve december 7-én a hajnali órákban kiadott Steam-frissítéssel kikapcsolta a Portal 2 „Find a Partner Online" funkcióját, vagyis a véletlenszerű kooperatív párkeresést. A javítás leírása mindössze annyi, hogy „Security fixes and improvements", azaz biztonsági javítások és fejlesztések. A lépés akkor jött, amikor játékosok egy régebbi Source-motoros játékokat érintő, távoli kódfuttatást lehetővé tevő hibára figyelmeztetnek, írta a GamesRadar, a VGTimes és a Press Continue.

## Mi változott

A Press Continue szerint a frissítés keleti parti idő szerint december 7-én hajnali 1 óra 52 perckor jelent meg, ami a Valve székhelyén még december 6. késő estéje volt. A Find a Partner Online eddig idegen játékosokat párosított össze a kétszemélyes kampányhoz. A VGTimes szerint ha valakinek nincs meghívható barátja, most egyáltalán nem tudja elkezdeni a kooperatív kampányt.

A Valve nem indokolta a döntést. A GamesRadar szerint a cég nem erősítette meg, hogy a frissítésnek köze van a biztonsági aggodalmakhoz, de az időzítés „mindenképp sokatmondó". A VGTimes hozzáteszi, hogy a Valve a sajtó kérdéseire sem válaszolt.

## A sebezhetőség körüli félelmek

Discordos közösségi moderátorok és a Portal subreddit felhasználói azt tanácsolták a játékosoknak, hogy kerüljék az online párkeresést. Szerintük hackerek olyan távoli kódfuttatási (RCE) hibát találtak a Source 1 motoros játékokban, amellyel kártevőt lehet telepíteni. Egyik lap sem tudta megerősíteni, hogy ez valóban történik.

A Press Continue utánajárt a technikai állításoknak. Egy december 6-án nyitott GitHub-bejegyzés a régi CELT hangkodek hibáját írja le: egy rosszindulatú közösségi szerver érvénytelen verziószámot küldhet, és ettől egy javítatlan kliens összeomlik. A bejegyzés szerint ez önmagában „will only cause a crash", vagyis csak összeomlást okoz. Kódfuttatáshoz más hibákat is össze kellene fűzni az ASLR védelem megkerüléséhez, ilyen láncot azonban senki nem mutatott be. A koncepcióbizonyítás szerzője később visszavonta az „RCE" címkét, és „a remote crash with the potential for RCE if ASLR is bypassed" megfogalmazást használta.

A Steam fórumain terjedő figyelmeztetés RCE-t emlegetett „minden Source 1 játékra", a Press Continue azonban nem talált nyilvános kódfuttatási demót vagy igazolt fertőzést. A lap a GameByte-ot is idézi, amely szerint a moderátorok tudnak „legalább egy" játékosról, aki egy régebbi verzión, a Portal 2 párkeresőjén keresztül fertőződött meg. Ez sincs megerősítve.

## Kiszivárgott forráskód a háttérben

A pánik kódszivárgások sorozatát követi. A VGTimes szerint november végén felbukkant a Portal 2 teljes forráskódja, benne a törölt Half-Life 2: Episode Three-ra utaló részekkel, december 5-én pedig a Left 4 Dead 2 kódja szivárgott ki. A Press Continue szerint a szivárgások és a jelentett sebezhetőségek közötti kapcsolatot senki nem igazolta.

A Valve már a figyelmeztetések előtt foltozott más Source-játékokat. A Left 4 Dead és a Left 4 Dead 2 november 24-én kapott javítást „több távoli összeomlás és exploit" ellen, a Team Fortress 2 pedig november 23-án „biztonsági és stabilitási fejlesztéseket". A játékosok a Counter-Strike: Global Offensive-ot is veszélyeztetettnek tartják, ezekben a játékokban azonban nem kapcsolták ki a párkeresést.

## Kiket érint

A probléma a jelek szerint csak a Steam-verziót érinti. A GamesRadar szerint semmi nem utal arra, hogy a Portal: Companion Collection részeként megjelent Switch-változat sebezhető lenne, a PS3-as és Xbox 360-as kiadásban pedig nem is volt ilyen párkereső. A VGTimes szerint a játékosok azt kifogásolják, hogy a Valve „szike" helyett „kalapáccsal" nyúlt a problémához, és attól tartanak, hogy a funkció nem tér vissza.

## Mit jelent ez a vállalkozásodnak

A régi többjátékos címek gyakran évtizede érintetlen kódon futnak, a kiszivárgott forráskód pedig megkönnyíti a hibák felkutatását. A céges laptopokon vagy közös gépeken telepített régi Steam-játékok kicsi, de valós támadási felületet jelentenek. Amíg a Valve nem mond többet, érdemes frissen tartani a játékokat, és kerülni az ismeretlen közösségi szervereket a Source 1 címekben.

## Mit jelent ez neked

A Portal 2 kooperatív módja továbbra is játszható, ha meghívsz egy barátot. A véletlen partnerkeresés egyelőre megszűnt, és a Valve nem közölte, visszatér-e.

Forrás: [GamesRadar](https://www.gamesradar.com/games/platformer/valve-disables-portal-2-co-op-matchmaking-amid-source-engine-hacking-scare/), [VGTimes](https://vgtimes.com/gaming-news/177111-portal-2-disables-random-co-op-matchmaking-amid-exploit-warnings.html), [Press Continue](https://www.press-continue.com/news/portal-2-patch-coop-matchmaking-off-source-exploit-warning/)
