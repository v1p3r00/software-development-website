---
title: "Linux 7.5 zrýchli čítanie z Cephu až päťnásobne a pomôže serverom s mnohými jadrami"
description: "Koncom decembra 2026 pribudli do Linuxu 7.5 dve zmeny pre servery. Jedna zrýchľuje úložisko Ceph, druhá počítadlo, ktoré brzdilo stroje s mnohými jadrami."
cover: "/images/library/lib-hw-server/cover.webp"
coverAlt: "Blade servery v racku"
coverCredit: "Foto: devopstom / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Viglen_blade_servers.jpg"
tags: [it-správy, linux, open-source]
date: 2027-01-01 07:16
image: /articles/linux-7-5-ceph-dentry-speedups/share-sk.jpg
---

Do pripravovaného jadra Linux 7.5 pribudli v posledných dňoch decembra 2026 dve zrýchlenia určené pre servery. Prvé zvyšuje pri niektorých záťažiach systému Ceph rýchlosť čítania až na 4- až 5-násobok. Druhé upravuje základné počítadlo súborového systému a v testoch prináša až 4,2-násobný výkon. O oboch informoval 30. decembra Phoronix.

Ide o horné hodnoty z vybraných testov. Väčšina počítačov získa oveľa menej a mnohé nepocítia žiadny rozdiel.

## Ceph je rýchlejší pri voľnejších pravidlách

Ceph je softvér s otvoreným kódom, ktorý spája disky mnohých serverov do jedného úložiska. Často sa používa v privátnych cloudoch a výskumných centrách.

Podľa Phoronixu rastie pri niektorých záťažiach aj rýchlosť zápisu, a to až na 2- až 3-násobok. Veľká časť práce sa týka režimu LazyIO. Keď ten istý súbor otvorí viac počítačov, Ceph bežne zaručuje, že každý hneď uvidí zápisy ostatných. LazyIO túto záruku uvoľňuje a klienti môžu viac využívať vyrovnávaciu pamäť. Prístup potom musí koordinovať samotná aplikácia.

Časť ladenia mieri na IO500, test úložísk superpočítačov. Aktualizácia obsahuje aj množstvo opráv proti chybným vstupom, odstraňuje miesto v sieťovom kóde, kde na seba vlákna čakali, a rieši zriedkavé prípady odvolania správ.

## Jedno počítadlo, o ktoré sa bili jadrá

Druhá zmena sa týka objektu dentry, teda položky adresára. Jadro si v ňom pamätá, ktoré meno patrí ktorému súboru, a počíta, koľko používateľov položka práve má. Na serveri s mnohými jadrami môže to isté počítadlo naraz meniť veľa procesorov.

Opravy, ktoré do jadra poslal Christian Brauner, oddeľujú toto počítanie od zámku chrániaceho položku. Menej operácií tak musí čakať v rade. Priložené merania pochádzajú zo serverov Intel, AMD a ARM.

Opravy prišli neskoro, až po otvorení začleňovacieho okna pre Linux 7.5. Linus Torvalds ich napriek tomu prijal, pretože sa mu veľmi páčili a zmena bola oveľa menšia, než čakal. Doterajší návrh pochádza z roku 2013.

## Čo bude nasledovať

V začleňovacom okne sa do jadra dostávajú nové funkcie. Nasledujú týždenné testovacie verzie, zvyčajne sedem alebo osem, a až potom stabilné vydanie. Ak sa objavia problémy, zmena sa ešte môže upraviť alebo stiahnuť. Serverové distribúcie často prevezmú nové jadro oveľa neskôr.

## Čo to znamená pre vašu firmu

Pri bežnom webovom serveri alebo kancelárskom počítači nemusíte robiť nič. Správa je dôležitá, ak prevádzkujete Ceph alebo servery s desiatkami jadier, ktoré otvárajú obrovské množstvo súborov.

- **S aktualizáciou jadra sa neponáhľajte.** Počkajte na stabilnú verziu a na podporu vo vašej distribúcii.
- **Zmerajte vlastnú záťaž.** Zaznamenajte si priepustnosť a odozvu už teraz, aby ste mali s čím porovnávať.
- **Pred zapnutím LazyIO sa poraďte.** Bezpečný je iba vtedy, keď je naň aplikácia pripravená. Inak môže počítač čítať staré údaje.
- **Zistite, kde beží klient Cephu.** Zmeny sa týkajú klienta zabudovaného v jadre Linuxu, aktualizovať teda treba stroje, ktoré súborový systém pripájajú.

Zdroj: [Phoronix o Cephe](https://www.phoronix.com/news/Linux-7.5-Ceph), [Phoronix o počítadle dentry](https://www.phoronix.com/news/Linux-7.5-Dentry-Refcounts)
