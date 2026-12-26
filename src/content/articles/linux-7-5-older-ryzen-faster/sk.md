---
title: "Linux 7.5 maže 67 riadkov kódu a na starších procesoroch AMD Ryzen zrýchľuje prácu s pamäťou"
description: "Bez zbytočných kontrol sú niektoré pamäťové operácie na Zen 4 vo virtuálnom počítači o 5 až 8 percent rýchlejšie. Zen 5 z toho nič nezíska."
cover: "/images/library/lib-hw-cpu/cover.webp"
coverAlt: "Zbierka historických procesorov"
coverCredit: "Foto: Martijn Boer / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Collection_of_historical_CPUs.jpg"
tags: [it-správy, linux, amd]
date: 2026-12-26 07:27
image: /articles/linux-7-5-older-ryzen-faster/share-sk.jpg
---

Úprava, ktorá kód iba odstraňuje, zrýchľuje v Linuxe 7.5 niektoré pamäťové operácie na starších procesoroch AMD. Pod zmenou z firmy Meta je podpísané meno Kiryl Shutsemau. Maže 67 riadkov a žiadny nepridáva. Podľa správy Phoronixu z 24. decembra je už vo vývojovej verzii jadra.

Pomôcť môže generáciám Zen 1 až Zen 4, teda väčšine procesorov Ryzen pre päticu AM4, časti modelov pre AM5 a serverovým procesorom EPYC.

## Čo z jadra zmizlo

Keď program vráti pamäť systému, jadro vymaže záznamy, ktoré opisujú dané pamäťové stránky. Doteraz pri týchto vymazaných záznamoch spúšťalo ešte jednu kontrolu. Mala upozorniť na neplatné záznamy súvisiace s tieňovými zásobníkmi, čo je ochrana proti určitým útokom.

Podľa Wccftechu takýmto záznamom bránia už iné časti správy pamäte, takže kontrola bola zbytočná. Jej cena však zostala. Podľa opisu zmeny sa funkcia volala pri každej dávke záznamov, čo pri malých pamäťových jednotkách znamená pri každej stránke.

## Prečo pomáha práve AMD

Procesory Zen 1 až Zen 4 potrebujú ochranu pred bezpečnostným problémom SRSO, známym aj ako Inception. V Linuxe sa táto ochrana volá Safe RET a je predvolene zapnutá. Predražuje každý návrat z funkcie, preto veľmi často volaná a neužitočná funkcia stojí na týchto čipoch viac.

Zen 5 a pripravovaný Zen 6 túto ochranu nepotrebujú, takže zmena im citeľne nepomôže. To isté platí pre systémy s vypnutými ochranami.

## Čísla

Merania priložené k zmene vznikli na procesore Zen 4, vo virtuálnom počítači KVM a so zapnutou ochranou Safe RET:

- uvoľnenie 1 GiB bežnej (anonymnej) pamäte cez `MADV_DONTNEED`: o 6 percent rýchlejšie
- to isté pri zdieľanej pamäti: o 8 percent rýchlejšie
- volanie `munmap()`: o 5 percent rýchlejšie
- veľké pamäťové stránky (THP): bez zmeny

Bez Safe RET sa rozdiel stratil v nepresnosti merania.

Ide o testy jednotlivých operácií. Neznamená to, že hry alebo aplikácie pobežia o 5 až 8 percent rýchlejšie. Účinok si skôr všimnete pri programoch, ktoré veľmi často žiadajú o pamäť a vracajú ju. Merania celých aplikácií zdroje neuvádzajú.

## Kedy príde

Zmena je súčasťou úprav správy pamäte prijatých do Linuxu 7.5. Rovnaký balík zaraďuje medzi recenzentov tejto oblasti aj meno Rik van Riel. Verzia 7.5 je ešte vo vývoji a distribúcie ju ponúknu neskôr podľa vlastného plánu.

## Čo to znamená pre vás

Nemusíte robiť nič. Ak máte starší počítač s Ryzenom alebo server s EPYC, zmena príde s jadrom 7.5.

Nevypínajte bezpečnostné ochrany pre pár percent výkonu. Táto úprava ukazuje lepšiu cestu: ochrana zostáva a mizne zbytočná práca okolo nej. Ak prevádzkujete veľa virtuálnych počítačov na serveroch so Zen 4 alebo staršími procesormi, zmerajte si vlastnú záťaž pred aktualizáciou aj po nej.

Zdroje: [Phoronix](https://www.phoronix.com/news/Linux-7.5-x86-mm), [Wccftech](https://wccftech.com/amd-ryzen-receive-performance-boost-on-linux-with-removal-of-67-lines-of-redundant-code/)
