---
title: "GitHub: májový útok zasiahol asi 4 300 interných repozitárov a unikli aj údaje firemných zákazníkov"
description: "GitHub zvýšil počet ukradnutých interných repozitárov z približne 3 800 na 4 300 a potvrdil, že unikli aj niektoré údaje, ktoré mu poskytli firemní zákazníci."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Sieťové prepínače s prepojovacími káblami"
coverCredit: "Foto: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [it-správy, bezpečnosť, github, supply-chain]
date: 2026-12-12 07:49
image: /articles/github-internal-repos-breach/share-sk.jpg
---

GitHub zverejnil novú správu o prieniku do svojich interných systémov z mája 2026. Útočníci podľa nej skopírovali približne 4 300 interných repozitárov, teda asi o 500 viac, než firma pôvodne potvrdila. Platforma na hosťovanie kódu, ktorú vlastní Microsoft, vo štvrtkovej aktualizácii zároveň priznala, že medzi ukradnutými dátami boli aj údaje, ktoré GitHubu poskytli firemní zákazníci. Tieto údaje boli uložené vo vlastných interných repozitároch GitHubu, nie v zákazníckych účtoch.

Podľa The Hacker News GitHub uvádza, že „údaje uložené v zákazníckych podnikových prostrediach, organizáciách ani repozitároch neboli zasiahnuté“ (No data hosted within customer enterprises, organizations, or repositories was impacted). Koľkých zákazníkov sa únik týka, firma neuviedla a označuje ho za obmedzený.

## Čo uniklo

Podľa The Hacker News ide najmä o prevádzkové a administratívne záznamy o nastavení účtov, podpore, správe platformy a konfigurácii. Niektoré obsahujú mená a firemné kontaktné údaje. GitHub dotknuté organizácie informoval cez ich určené bezpečnostné kontakty. Organizácie, ktoré správu nedostali, v preverených dátach žiadne zákaznícke údaje nemali.

Jeden zo skopírovaných repozitárov obsahoval súkromný kľúč, ktorým GitHub podpisuje aktualizačné balíky pre GitHub Enterprise Server. Firma ho v máji vymenila a návod na výmenu poslala 26. mája. O zneužití nevie, no správcovia samostatne prevádzkovaného GitHub Enterprise Server, ktorí ešte neprešli na nový kľúč, by to mali urobiť hneď.

## Ako sa útočníci dostali dnu

Prienik sa začal útokom na dodávateľský reťazec softvéru. Jedenásteho mája kradli škodlivé verzie 42 npm balíkov `@tanstack/*` prihlasovacie údaje z počítačov, na ktoré ich niekto nainštaloval. Osemnásteho mája útočník pomocou ukradnutého tokenu zverejnil škodlivú verziu 18.95.0 rozšírenia Nx Console pre VS Code. Automatická aktualizácia ju nainštalovala na notebook zamestnanca GitHubu.

Malvér ukradol zamestnancov OAuth token pre GitHub CLI. S ním a s kompromitovanými prihlasovacími údajmi botov útočník skopíroval interné repozitáre a v 11 z nich spustil neoprávnené workflowy GitHub Actions, ktoré vypísali dostupné tajné kľúče. Podľa BleepingComputer útočníci prehľadávali aj interné API GitHubu a jeho pracovný priestor v Slacku.

Škodlivé rozšírenie je evidované ako CVE-2026-48027 so skóre CVSS 9,3 a od 27. mája je v katalógu aktívne zneužívaných zraniteľností agentúry CISA. Prvá čistá verzia je 18.100.0. Kto nainštaloval verziu 18.95.0, mal by vymeniť všetky prihlasovacie údaje, ku ktorým mal daný počítač prístup.

GitHub incident oznámil 20. mája. Deň predtým skupina kyberzločincov, ktorá sa nazýva TeamPCP, na fóre tvrdila, že má približne 4 000 súkromných repozitárov GitHubu, a pýtala za ne najmenej 50 000 dolárov. GitHub označil toto tvrdenie za „v zásade zhodné“ (directionally consistent) so svojimi zisteniami, útočníka však oficiálne nepomenoval.

## Reakcia GitHubu

Podľa GitHubu bol prienik zastavený k 23. máju. Firma vymenila a zrušila prihlasovacie údaje, preinštalovala zasiahnuté notebooky a opravila obmedzený počet chýb, ktoré našla pri kontrole ukradnutého kódu. Od 10. júna v približne 1 950 interných repozitároch vynucuje pripnutie externých GitHub Actions na plný commit SHA.

V príprave je zoznam povolených rozšírení VS Code, automatické rušenie tokenov s neobvyklým správaním, logy workflowov, ktoré sa nedajú vymazať, a prísnejšie obmedzenia integrácií so Slackom. GitHub ďalšie dopady neočakáva a ak sa to zmení, bude zákazníkov kontaktovať priamo.

## Čo to znamená pre vašu firmu

Prípad ukazuje, ako sa cez jediný kompromitovaný vývojársky nástroj dá dostať ku kľúčovým systémom veľkej platformy. Z otráveného npm balíka vzniklo škodlivé rozšírenie editora a z neho ukradnutý token na jednom notebooku. Ak vaše tímy používajú automaticky aktualizované rozšírenia VS Code alebo npm balíky, rovnaký reťazec sa týka aj vás.

Praktické kroky: overte, či niekto vo vašom tíme nenainštaloval Nx Console 18.95.0, a ak áno, vymeňte prihlasovacie údaje. Ak prevádzkujete GitHub Enterprise Server, skontrolujte, či používate nový podpisový kľúč aktualizácií. Externé GitHub Actions pripínajte na commit SHA namiesto tagov a prehodnoťte, aké rozšírenia môžu vývojári inštalovať. Ak GitHub kontaktoval váš bezpečnostný kontakt, preverte, aké údaje o účte a podpore ste firme poskytli.

Zdroj: [The Hacker News](https://thehackernews.com/2026/12/github-confirms-enterprise-customer.html), [BleepingComputer](https://www.bleepingcomputer.com/news/security/github-says-hackers-breached-4-300-internal-repos-in-may-incident/)
