---
title: "Az 1Password böngészőbővítménye az automatikus kitöltés menüjén át nevet, e-mail-címet és kártyaszámjegyeket szivárogtatott"
description: "A Terra kutatója kimutatta, hogy feloldott széf mellett bármely weboldal kikövetkeztethette az adatokat. A kártya- és névszivárgást javították, az e-mailt nem."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Lakat és lánc egy régi ajtón"
coverCredit: "Fotó: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-hírek, biztonság, jelszókezelők]
date: 2026-12-20 07:48
image: /articles/1password-extension-side-channel/share-hu.jpg
---

Ha a felhasználó 1Password-széfje fel volt oldva, egy meglátogatott weboldal kikövetkeztethette a nevét, az e-mail-címeit, valamint a mentett bankkártyák első és utolsó négy számjegyét. Ezt a Terra nevű offenzív biztonsági cég kutatója, Oren Yomtov mutatta ki a december 17-én közzétett elemzésében. A hiba a Chromium-alapú böngészőkhöz készült 1Password-bővítményt érinti, alapbeállítások mellett. A decemberben kiadott két frissítés megszüntette a kártyaadatok és a nevek kiszivárgását, az e-mail-címek viszont továbbra is kinyerhetők, ha a felhasználó nem módosít egy beállítást.

## Így működik a támadás

Az 1Password az automatikus kitöltési javaslatokat egy zárt shadow DOM-ban lévő menüben jeleníti meg, így a weboldal közvetlenül nem tudja kiolvasni a tartalmát. A menü magasságát viszont meg tudja mérni. Ahogy a bővítmény a mezőbe gépelt szöveg alapján szűri a javaslatokat, a menü zsugorodik, nő vagy eltűnik.

Egy rosszindulatú oldal ezt úgy használhatja ki, hogy tippeket ír a saját űrlapmezőjébe, és figyeli az eredményt. Ha a menü eltűnik, a tipp semmire sem illik a széfben, ezért az oldal elveti. Ha a menü megmarad, hozzáad egy újabb karaktert, és folytatja. A Terra szerint egy próbálkozás egyetlen képkockányi renderelési időt vesz igénybe. Hogy az áldozat ne vegyen észre semmit, az oldal a saját mezőjét és az 1Password menüjét is elrejti DOM-alapú bővítmény-clickjackinggel. Ezt a technikát Marek Tóth mutatta be a DEF CON 33 konferencián 2025-ben.

A kutatók saját széfjén az oldal nagyjából 15 másodperc alatt szerezte meg három kártya számjegyeit, és kevesebb mint 30 másodperc alatt egy teljes e-mail-címet is. A Terra 1Leak néven bemutatóoldalt is közzétett, amely helyben, a böngészőben fut, így bárki kipróbálhatja a saját feloldott széfjén.

## Bejelentés és javítások

Yomtov 2026 októberében jelentette a hibát az 1Passwordnek a HackerOne platformon keresztül, a bővítmény 8.12.41.1-es verzióján, alapbeállítások mellett. A Terra idővonala szerint:

- December 1-jén a 8.12.48.25-ös verzió javította a kártyaszivárgást: a kártyajavaslatok azóta az elem címére illeszkednek, nem a kártyaszámra.
- December 8-án az 1Password jelezte, hogy az Identity javaslatokból kiveszi a vezeték- és keresztnév szerinti egyeztetést, és új beállítást ad az e-mail-címekhez és felhasználónevekhez.
- December 15-én a 8.12.50.20-as verzió mindkét változtatást elhozta. A nevek azóta nem szivárognak.

Az e-mail-címek alapbeállítás mellett továbbra is kinyerhetők, mert a dinamikus szűrés megmaradt, és az e-mail- és felhasználónév-javaslatok alapból be vannak kapcsolva. A Terra idézete szerint az 1Password úgy döntött, hogy „megtartja a mezőegyeztetést, és elfogadja a fennmaradó kockázatot ezeknél a mezőknél”.

A kutatók az 1Password saját biztonsági közleményére is utalnak, amely szerint egyetlen weboldal sem férhet hozzá közvetlenül az adatokhoz a bővítmény kitöltőelemével való interakció nélkül. A Terra szerint az ő oldaluk a felhasználó bármilyen közreműködése nélkül olvasta ki az adatokat.

## Vegyes eredmény a független teszten

A BleepingComputer Chrome és Edge alatt próbálta ki a bemutatót az 1Password-bővítménnyel és egy legfeljebb 10 belépést tartalmazó széffel, minden javaslatbeállítást bekapcsolva. A tesztjükben a bemutató nem szivárogtatott ki adatot, és ennek oka nem világos. Futás közben a demó jelezte, hogy az 1Password nem válaszol, majd 25 másodperces szünet következett. Az Edge-en 26, a Chrome-on 12 helyreállítási kísérletet naplózott. A BleepingComputer megkereste az 1Passwordöt, de a cikk megjelenéséig nem kapott választ.

A kutatás nem sokkal azután jelent meg, hogy az 1Password közzétette egy novemberi, külön incidens elemzését, amelyet egy hamis állásinterjúra vezetett vissza. A két ügy nem függ össze.

## Mit jelent ez a vállalkozásodnak

A jelszókezelők böngészőbővítményei minden oldalon jelen vannak, amelyet egy munkatárs megnyit, így az ott keletkező apró adatszivárgások is jól jöhetnek az adathalászoknak. Egy e-mail-cím és a céges kártya utolsó számjegyei éppen azok az adatok, amelyektől egy célzott üzenet hitelesnek tűnik. Az 1Passwordöt üzemeltető IT-csapatok ellenőrizzék, hogy a bővítmény legalább 8.12.50.20-as verziójú-e, és fontolják meg a „Show emails and usernames in autofill suggestions” opció kikapcsolását a Settings, Autofill & save, Suggestions menüben, ahogy Yomtov javasolja. Ha a széfet zárva tartják, amikor nincs rá szükség, az is rövidíti azt az időt, amíg egy oldal próbálgathatja.

Forrás: [BleepingComputer](https://www.bleepingcomputer.com/news/security/side-channel-attack-could-leak-1password-vault-data-to-any-site/), [Terra](https://www.terra.security/blog/1leak-1password-autofill-leak)
