---
title: "GitHub sa ospravedlňuje: chyba v Sponsors dva roky účtovala jednorazové dary ako poplatky"
description: "Chyba v GitHub Sponsors považovala jednorazové dary za poplatky. Menej ako 20 správcov prišlo takmer o 20 000 dolárov. GitHub hovorí, že chybu opravil a platby poslal."
cover: "/images/library/lib-code-screen/cover.webp"
coverAlt: "Programový kód na monitore počítača"
coverCredit: "Foto: Markus Spiske markusspiske / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg"
tags: [it-správy, open-source, github, github-sponsors]
date: 2026-12-12 07:19
image: /articles/github-sponsors-billing-bug/share-sk.jpg
---

GitHub sa ospravedlnil správcom open source projektov po tom, čo vyšlo najavo, že chyba v účtovaní služby GitHub Sponsors potichu považovala jednorazové dary za poplatky a peniaze si ponechávala. Na problém tento týždeň upozornil Zsolt Ero, vývojár bezplatnej mapovej služby OpenFreeMap, ktorému z daru vo výške 1 000 dolárov prišlo iba 60 dolárov. Podľa GitHubu chyba zasiahla menej ako 20 správcov a celkovo „o niečo menej ako 20 000 dolárov“ (a bit less than $20k). Firma uvádza, že chybu opravila a chýbajúce platby odoslala. O prípade informoval server The Register v piatok 11. decembra.

## Poplatok 1 000 dolárov z daru 1 000 dolárov

Ero, ktorý bloguje pod menom hyperknot, dostal od GitHubu e-mail, že ho istá organizácia jednorazovo podporuje sumou 1 000 dolárov. Výplata, ktorá nasledovala, mala 60 dolárov. Keď si exportoval históriu transakcií, rovnaký vzorec videl pri každom jednorazovom dare od organizácie. Z podpory 1 000 dolárov zo 7. decembra 2026 sa stalo 60 dolárov, zo 100 dolárov z roku 2025 6 dolárov a z 50 dolárov 3 doláre.

Potvrdenky, ktoré poskytli podporovatelia, ukázali, čo sa stalo. Na potvrdenke jednej organizácie bola suma podpory 60 dolárov a poplatky 1 000 dolárov, spolu 1 060 dolárov. Systém tieto dve čísla jednoducho vymenil. Pri daroch od jednotlivcov to bolo ešte horšie. Jedna potvrdenka uvádzala podporu 0 dolárov a poplatky 200 dolárov. Osobné podpory sú na GitHube bez poplatku, takže OpenFreeMap mal z nich dostať viac ako 4 200 dolárov. Nedostal nič.

Ero vystopoval problém až k prvej jednorazovej podpore projektu zo septembra 2024. Odhaduje, že približne 5 400 dolárov z jednorazových podpôr zostalo u GitHubu ako „poplatky“. „GitHub tie peniaze NEVYPLÁCA, jednoducho potichu zmiznú“ (GitHub does NOT pay out that money, it just silently goes missing), píše na svojom blogu. OpenFreeMap uvádza 219 miliónov unikátnych návštevníkov mesačne a dostáva približne 1 100 eur mesačne na podpore.

Podľa zverejnených pravidiel GitHubu majú podpory z účtu organizácie poplatky do 6 percent: 3 percentá za spracovanie a 3 percentá za platbu kartou. Preto sa k správcovi dostalo presne 6 percent z každého daru od organizácie.

## Nahlásené v roku 2024, uzavreté bez opravy

Chyba nebola nová. V roku 2024 full-stack vývojár Robin Goetz nahlásil v komunitnej diskusii GitHubu chýbajúce výplaty a spomenul „finančný tlak“ (financial strain). Vlákno bolo uzavreté. Cassidy Williams, vedúca riaditeľka pre vzťahy s vývojármi v GitHube, v komunitnej diskusii GitHubu priznáva, že firma vtedy „nedokázala chybu zreprodukovať“ (not able to reproduce this bug), a preto opravu neplánovala. „Je nám to ľúto“ (We're sorry), dodáva.

Podľa Williams preverenie GitHubu našlo menej ako 20 zasiahnutých správcov. „Chyba je opravená a oprava sa nasadzuje. Dotknutí správcovia dostanú to, čo im podporovatelia chceli dať“ (The bug has been fixed and is being deployed. The affected maintainers will receive what their sponsors intended), uvádza. „Hlboko sa ospravedlňujeme správcom a podporovateľom, ktorých sa to dotklo, aj všetkým, ktorí sa obávajú o svoje platby“ (We're deeply sorry to the maintainers and sponsors this affected, and to anyone worried about their payments).

Hovorca GitHubu pre The Register uviedol, že „chyba neúmyselne spôsobila, že niektoré jednorazové platby GitHub Sponsors sa považovali za poplatky“ (A bug inadvertently caused some one-time GitHub Sponsor payments to be treated as fees). Oprava je podľa neho nasadená a zostávajúce platby boli odoslané.

## Vývojári chcú podrobnú správu

Ospravedlnenie neuspokojilo všetkých. Niektorí vývojári v diskusii žiadajú verejnú správu o incidente, ktorá vysvetlí, ako mohla chyba zostať tak dlho nepovšimnutá. Jeden z komentujúcich píše, že chybu by mali „nahlásiť generálnemu prokurátorovi každého štátu“ (reported to every state's attorney general).

Pre GitHub sú to malé sumy, pre dotknutých ľudí však dôležité. GitHub Sponsors je jedným z hlavných kanálov, cez ktoré dostávajú peniaze jednotliví správcovia široko používaných open source projektov. Program v lete prekročil hranicu 100 miliónov dolárov celkovej podpory, mnohí správcovia však stále pracujú s nedostatkom financií.

## Čo to znamená pre vašu firmu

Ak vaša firma podporuje open source projekty cez GitHub, skontrolujte potvrdenky o jednorazovej podpore od septembra 2024. Ak je riadok s poplatkom vyšší ako samotná podpora, peniaze sa k správcovi nedostali. GitHub tvrdí, že dotknutí správcovia peniaze dostanú, ale oplatí sa to overiť priamo s projektmi, ktoré podporujete. Pre správcov z prípadu vyplýva jednoduché ponaučenie: z času na čas porovnajte prehľad aktivity v Sponsors s exportom transakcií, pretože samotné oznámenie o výplate problém neodhalilo.

Zdroj: [The Register](https://www.theregister.com/saas/2026/12/11/github-deeply-sorry-after-billing-bug-slices-large-fees-from-one-time-donations-to-open-source-maintainers/5316149), [hyperknot blog](https://hyperknot.com/blog/github-sponsors-fee-bug/), [GitHub Community](https://github.com/orgs/community/discussions/146835), [GitHub Docs](https://docs.github.com/en/sponsors/getting-started-with-github-sponsors/about-github-sponsors), [Help Net Security](https://www.helpnetsecurity.com/2026/07/21/open-source-github-sponsors-100-million/)
