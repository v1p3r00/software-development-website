---
title: "Vyšiel Kali Linux 2026.4 s piatimi novými nástrojmi, GNOME 51 a jadrom 7.2"
description: "Posledné vydanie Kali v tomto roku aktualizuje 148 balíkov a podporuje okrúhle hodinky. Súčasní používatelia by mali aktualizovať aj Anacron."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Obrazovka notebooku s terminálom, v ktorom beží aktualizácia Linuxu"
coverCredit: "Foto: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-správy, linux, security, kali]
date: 2026-12-27 07:33
image: /articles/kali-linux-2026-4-released/share-sk.jpg
---

Kali Linux 2026.4, posledné vydanie tohto roka, vyšiel 24. decembra 2026. Prináša päť nových nástrojov, prostredie GNOME 51 a prechod z linuxového jadra 7.1.5 na 7.2.15. Vývojári aktualizovali spolu 148 balíkov.

Kali je bezplatný linuxový systém na testovanie bezpečnosti. Odborníci s ním hľadajú slabé miesta sietí a aplikácií, a to so súhlasom majiteľa. Vychádza z testovacej vetvy Debianu a odtiaľ dostáva aj bezpečnostné opravy.

## Päť nových nástrojov

- **cryptolyzer** zisťuje, aké šifrovacie protokoly server používa a ako sú nastavené
- **koi** počas testu spravuje viac vzdialených príkazových relácií naraz
- **rekono** automaticky hľadá časti systému, na ktoré sa dá zaútočiť
- **scrappy** vytvára z dokumentov PDF zoznamy slov na testovanie hesiel
- **zeditor** je rýchly editor kódu, ktorý podporuje spoluprácu

## Čo sa mení na pracovnej ploche

GNOME 51 má plynulejšie animácie pri veľkej záťaži a efektívnejšie nahráva obrazovku. Oblasť snímky obrazovky sa dá vybrať klávesnicou a správca súborov lepšie zvláda veľké priečinky. Ponuka aplikácií na hornom paneli má nový vzhľad s ikonami kategórií.

Jedna stará funkcia zmizla. Sieťové nastavenia GNOME už nepodporujú WEP, ranú ochranu Wi-Fi, ktorá sa už dávno nepovažuje za bezpečnú. Kto sa pri testovaní ešte stretne s takýmto zariadením, odtiaľto sa k nemu nepripojí.

## Telefóny, hodinky a Raspberry Pi

NetHunter, mobilná verzia Kali, sa už prispôsobí aj okrúhlym displejom. Aplikácie sa dajú nainštalovať na hodinky TicWatch Pro 3. Nothing Phone 3 a Samsung Galaxy A13 dostali nové funkcie na testovanie bezdrôtových sietí a približne desať zariadení má nové jadrá.

Na Raspberry Pi sa jadro posúva z 6.12.34 na 6.12.119. Prechod na vetvu 6.18 plánujú vývojári na budúci rok.

## Anacron aktualizujte zvlášť

Jedna naliehavá vec v poznámkach k vydaniu nie je. Kali podľa BleepingComputer po vydaní sprístupnil nový balík Anacron, malý program na spúšťanie naplánovaných úloh. Predchádzajúci balík obsahoval približne rok zadné vrátka, ktoré objavil Google. Človeku, ktorý už má k počítaču prístup, mohli dať plné práva správcu.

Ak už Kali používate, opravený balík nainštalujete týmito dvoma príkazmi:

```
sudo apt update
sudo apt install --only-upgrade anacron
```

## Čo to znamená pre vás

Ak máte Kali nainštalovaný, nemusíte začínať odznova. Na verziu 2026.4 sa dostanete bežnou úplnou aktualizáciou systému a na webe projektu sú aj nové inštalačné obrazy. Výsledok overíte príkazom `grep VERSION /etc/os-release`.

Pred aktualizáciou si zálohujte poznámky a výsledky testov, pretože sa mení jadro aj pracovná plocha. Ak potrebujete špeciálny adaptér Wi-Fi, vyskúšajte ho najprv na inom počítači alebo v živom systéme.

Ako prvý Linux na každodennú prácu sa Kali nehodí. Ak sa chcete učiť testovať bezpečnosť, spustite ho vo virtuálnom počítači a cvičte len na systémoch, ktoré vám patria alebo na ktoré máte písomný súhlas.

Zdroje: [Kali Linux](https://www.kali.org/blog/kali-linux-2026.4-release/), [BleepingComputer](https://www.bleepingcomputer.com/news/security/kali-linux-20264-released-with-5-new-tools-gnome-51/)
