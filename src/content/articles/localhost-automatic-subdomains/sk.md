---
title: "Každá adresa s koncovkou .localhost vedie na váš počítač, súbor hosts netreba upravovať"
description: "Krátky blogový príspevok pripomenul vývojárom užitočný trik na testovanie viacerých webov. Funguje vo väčšine prehliadačov, má však výnimky."
cover: "/images/library/lib-code-screen/cover.webp"
coverAlt: "Programový kód na monitore počítača"
coverCredit: "Foto: Markus Spiske markusspiske / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg"
tags: [it-správy, programming, web-development]
date: 2027-01-02 07:09
image: /articles/localhost-automatic-subdomains/share-sk.jpg
---

Weboví vývojári môžu na svojom počítači používať adresy ako `anything.localhost` bez akéhokoľvek nastavovania. Pripomína to krátky príspevok na blogu Michala Charemzu z 1. januára 2027, ktorý vzbudil veľký záujem na Hacker News. Tieto názvy vedú na `127.0.0.1`, teda na vlastný počítač, a platí to aj pre dlhšie podoby, napríklad `many.nested.subdomains.localhost`.

Nejde o novinku, mnohí vývojári však kvôli rovnakému výsledku stále ručne upravujú súbor `/etc/hosts`.

## Na čo je to dobré

Veľa projektov tvorí viac ako jeden web. E-shop môže mať verejnú stránku, administráciu a API, každé na vlastnej doméne. Ak všetko beží na obyčajnom `localhost`, líši sa iba číslo portu, a to nezodpovedá skutočnej prevádzke.

So subdoménami môžete pri vývoji používať zrozumiteľné názvy:

```
http://shop.localhost:3000
http://admin.localhost:3000
http://api.localhost:8080
```

Port treba naďalej uviesť, ak váš server nepočúva na štandardnom. Názov vedie iba k vášmu počítaču. O tom, ktorý projekt na ktorý názov odpovie, rozhoduje webový server alebo reverzný proxy server.

## Prehliadače ho považujú za bezpečný

Niektoré funkcie prehliadača fungujú iba na zabezpečených stránkach, čo zvyčajne znamená HTTPS. Charemza upozorňuje, že prehliadače považujú adresy `.localhost` za bezpečné aj pri obyčajnom HTTP. Takéto funkcie teda môžete skúšať bez vytvárania certifikátu.

Názov sa dá bez obáv používať aj dlhodobo. Dokumentácia Microsoftu k ASP.NET Core vysvetľuje, že koncovka `.localhost` je v štandardoch RFC 2606 a RFC 6761 vyhradená na miestne použitie. Nikto si ju nemôže zaregistrovať ako verejnú doménu. Pri vymyslených koncovkách to už spôsobilo problémy, keď sa z nich neskôr stali skutočné domény.

## Kde to nemusí fungovať

Príspevok na blogu žiadne obmedzenia neuvádza, existujú však:

- **Safari v staršom systéme macOS.** Podľa dokumentácie Microsoftu Safari tieto názvy nepodporuje. Hlásenie chyby vo WebKite je presnejšie: v systéme macOS 26 už podľa jedného z vývojárov fungujú, v macOS 15.7 ešte nie.
- **Programy mimo prehliadača.** Niektoré podľa Microsoftu považujú `shop.localhost` za bežnú doménu a pýtajú sa na ňu servera DNS. Ak ju server nepozná, spojenie zlyhá.

Druhý prípad môže miasť. Adresa sa v Chrome otvorí, ale skript, databázový nástroj alebo mobilná aplikácia na tom istom počítači hlási, že taký hostiteľ neexistuje. Vtedy použite `localhost` alebo názov predsa len pridajte do súboru hosts.

Pozor aj na kontajnery. Vnútri kontajnera Docker znamená `localhost` samotný kontajner, nie váš počítač. Služba v jednom kontajneri takto druhú nenájde, na to slúžia názvy služieb v sieti kontajnerov.

Vývojový server môže neznámy názov hostiteľa z bezpečnostných dôvodov aj odmietnuť. V nastaveniach hľadajte zoznam povolených hostiteľov.

## Podpora pribúda aj vo frameworkoch

ASP.NET Core podporuje tieto názvy od verzie .NET 10. Nový projekt možno vytvoriť s voľbou `--localhost-tld` a potom beží napríklad na adrese `myapp.dev.localhost`. Časť `dev` tam má svoj dôvod. Vývojový certifikát Microsoftu platí pre `*.dev.localhost`, pretože zástupný certifikát priamo pre názov najvyššej úrovne nie je platný.

## Čo to znamená pre vašu firmu

Ak si dávate vyvíjať web alebo aplikáciu, tento drobný zvyk môže predísť chybám, ktoré by sa ukázali až po spustení. Súbory cookie, prihlasovanie a odkazy medzi subdoménami sa viac podobajú ostrej prevádzke, keď subdomény používa aj testovacie prostredie.

Jednoduchší začiatok bude mať aj nový člen tímu, lebo na počítači upravuje o jeden súbor menej. Zvolené názvy zapíšte do súboru README v projekte spolu s portmi a výnimkami pre staršie Macy a nástroje príkazového riadka.

Adresy `.localhost` nepoužívajte na nič, čo majú otvoriť iní ľudia. Na ich počítači vedie tá istá adresa k nim samým.

Zdroj: [Michal Charemza](https://charemza.name/blog/posts/development/tips/subdomains-of-localhost/), [Microsoft Learn](https://learn.microsoft.com/aspnet/core/test/localhost-tld), [WebKit Bugzilla](https://bugs.webkit.org/show_bug.cgi?id=160504)
