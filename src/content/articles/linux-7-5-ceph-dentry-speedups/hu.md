---
title: "Linux 7.5: akár ötször gyorsabb Ceph-olvasás és jobb teljesítmény a sokmagos szervereken"
description: "Két szerveres javítás került be december végén a készülő Linux 7.5-be. Az egyik a Ceph tárolórendszert, a másik egy sokmagos gépeket fékező számlálót gyorsít."
cover: "/images/library/lib-hw-server/cover.webp"
coverAlt: "Blade szerverek egy rackben"
coverCredit: "Fotó: devopstom / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Viglen_blade_servers.jpg"
tags: [it-hírek, linux, open-source]
date: 2027-01-01 07:16
image: /articles/linux-7-5-ceph-dentry-speedups/share-hu.jpg
---

Két, szervereknek szánt gyorsítás is bekerült 2026 decemberének utolsó napjaiban a készülő Linux 7.5 kernelbe. Az egyik bizonyos Ceph-terheléseknél a korábbi 4-5-szörösére emeli az olvasási sávszélességet. A másik a fájlrendszer egyik alapvető számlálóját javítja, a méréseken akár 4,2-szeres eredménnyel. Mindkettőről a Phoronix írt december 30-án.

Ezek kiválasztott tesztek felső értékei. A legtöbb gépen jóval kisebb lesz a nyereség, sok helyen pedig semmi sem változik.

## Ceph: gyorsabb, ha lazább a szabály

A Ceph nyílt forráskódú szoftver, amely sok szerver lemezeit egyetlen tárolórendszerré fogja össze. Gyakran használják privát felhőkben és kutatóközpontokban.

A Phoronix szerint egyes terheléseknél az írási sávszélesség is nő, legfeljebb a 2-3-szorosára. A munka nagy része a LazyIO nevű módot érinti. Ha több gép nyitja meg ugyanazt a fájlt, a Ceph alapesetben gondoskodik róla, hogy mindegyik azonnal lássa a többiek írásait. A LazyIO lazít ezen, így a kliensek szabadabban használhatják a gyorsítótárukat. A hozzáférést ilyenkor az alkalmazásnak kell összehangolnia.

A hangolás egy része az IO500-hoz készült, amely szuperszámítógépek tárolóit méri. A frissítés sok javítást is hoz a hibás bemenetek ellen, megszüntet egy pontot a hálózati kódban, ahol a szálak egymásra vártak, és kezeli az üzenetek visszavonásának ritka eseteit.

## Egy számláló, amelyért sok mag versengett

A másik változás a dentryt érinti, vagyis a könyvtárbejegyzést. A kernel ezekben az objektumokban jegyzi meg, melyik név melyik fájlhoz tartozik, és számolja, hányan használják éppen az adott bejegyzést. Egy sokmagos szerveren egyszerre több processzormag is módosítaná ugyanazt a számlálót.

A Christian Brauner által beküldött javítások leválasztják ezt a számlálást a bejegyzést védő zárról. Így kevesebb műveletnek kell sorban állnia. A mellékelt mérések Intel, AMD és ARM szervereken készültek.

A javítások későn, a Linux 7.5 beolvasztási időszakának megnyitása után érkeztek. Linus Torvalds mégis elfogadta őket, mert nagyon tetszettek neki, és a vártnál jóval kisebb módosításnak bizonyultak. A mostani megoldás alapja 2013-ból való.

## Mi következik

Az új funkciók a beolvasztási időszakban kerülnek a kernelbe. Ezt hetente kiadott tesztverziók követik, általában hét vagy nyolc, és csak utána jön a stabil kiadás. Ha közben hiba derül ki, a javítás még módosulhat vagy ki is kerülhet. A szerveres disztribúciók gyakran jóval később veszik át az új kernelt.

## Mit jelent ez a vállalkozásodnak

Egy átlagos webszerverrel vagy irodai géppel nincs teendőd. A hír akkor érdekes, ha Cephet üzemeltetsz, vagy ha több tucat magos szervereid rengeteg fájlt nyitnak meg.

- **Ne siess a kernelfrissítéssel.** Várd meg a stabil verziót és a disztribúciód támogatását.
- **Mérd meg a saját terhelésedet.** Jegyezd fel most az átviteli sebességet és a késleltetést, hogy legyen mihez hasonlítanod.
- **A LazyIO bekapcsolása előtt kérdezz.** Csak akkor biztonságos, ha az alkalmazásod fel van rá készítve. Különben egy gép régi adatot olvashat.
- **Nézd meg, hol fut a Ceph-kliens.** A változások a Linux-kernel beépített kliensét érintik, tehát a fájlrendszert csatoló gépeket kell majd frissítened.

Forrás: [Phoronix a Cephről](https://www.phoronix.com/news/Linux-7.5-Ceph), [Phoronix a dentry-számlálóról](https://www.phoronix.com/news/Linux-7.5-Dentry-Refcounts)
