---
title: "Mastodon-idézéseket és gyűjteményeket hoz a Tuba 0.11"
description: "A linuxos kliens UnifiedPush támogatást és kísérleti Android-változatot is kapott."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Önkéntes számítógépet javít egy Linux-napi rendezvényen"
coverCredit: "Fotó: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-hírek, linux, nyílt forráskód, alkalmazások]
date: 2026-08-20 05:15
---

Megjelent a Tuba 0.11.0, a Mastodonhoz és más fediverzum-szolgáltatásokhoz készült GTK4-es, libadwaitás kliens. Az OMG! Ubuntu 2026. augusztus 20-án úgy írt róla, hogy ez a közösségi app egy év óta első nagy frissítése. A legfontosabb újdonságok a Mastodon idézett bejegyzéseinek és gyűjteményeinek (Collections) támogatása, valamint az értesítések jobb fogadása Linux asztalon.

## Idézés beleegyezéssel

A Mastodon sokáig ellenállt az idézett bejegyzéseknek, mert ezekkel össze lehet fogni valaki ellen. Az ő változata a beleegyezésre épül, és a Tuba most teljesen támogatja. A felhasználók idézhetnek más bejegyzéseket, eldönthetik, hogy mások idézhetik-e az övéiket, és visszavonhatják az engedélyt azoktól, akik már idézték őket. Az OMG! Ubuntu ezt beleegyezésen alapuló idézésnek nevezi.

## Gyűjtemények és hashtaglisták

A gyűjtemények megosztható, összeválogatott fióklisták. Az ezt támogató szervereken a Tuba böngészheti a gyűjteményeket, létrehozhat és szerkeszthet sajátot, és egyenként követhetők belőlük a fiókok. Az összes követése gomb szándékosan hiányzik. Egy másik új funkció, a Hashtag Lists, több hashtagből épít egyedi idővonalat.

## Értesítések háttérfolyamat nélkül

A UnifiedPush szolgáltatással rendelkező asztali környezetekben a Tubának már nem kell a háttérben futnia, hogy figyelje az értesítéseket. A kapcsolatot a push szolgáltatás tartja fenn, ami erőforrást takarít meg, és jobban hasonlít a telefonos értesítésekhez.

## Kisebb változások

A bejegyzésszerkesztőben egyedi bélyegkép állítható be videó- és hangmellékletekhez, és a támogató szervereken a melléklet szavazással is kombinálható. A profilok a teljes leírást mutatják, és könnyebben szerkeszthetők. Van billentyűparancs-áttekintő, betűméret-csúszka, újraírt egyedi emojiválasztó, tömörebb elrendezés keskeny ablakban, és Mappa megnyitása gomb médiamentés után. A Tuba figyelmeztet, ha alternatív szöveg nélküli mellékletű bejegyzést oszt meg tovább, elrejthetők a Kiemelt és Média profilfülek, és a program már Haiku OS-en is fut.

## Kísérleti androidos változat

A projekt korai androidos változatot is kínál éjszakai buildként a gtk4android.geopjr.dev oldalon, ez egy GTK4-es alkalmazás Androidon való futtatásának kísérlete. Nincs fent a Google Playen és az F-Droidon, és a kiadási megjegyzések maguk is azt írják, hogy Androidon sokkal jobb Mastodon-alkalmazások vannak.

## Hogyan lehet hozzájutni

A legújabb verzió a Flathubon érhető el dev.geopjr.Tuba néven. Az Ubuntu 24.04 LTS és újabb kiadások tárolójában is van Tuba, de régebbi verzió. A 0.11 az Ubuntu 26.10-be várható. A projekt honlapján más Linux-csomagok és Windows-telepítő is van.

Erről írt még a [newreleases.io](https://newreleases.io/project/codeberg/GeopJr/Tuba/release/v0.11.0).

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/08/tuba-mastodon-quote-support-collections), 2026. augusztus 20.
