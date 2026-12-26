---
title: "Fermion zmenšil model AI s 26 miliardami parametrov na 4,8 GB"
description: "Neutrino-2 beží aj na MacBooku Air bez ventilátora a podľa výrobcu si zachováva 98,8 percenta presnosti originálu. Nezávislé overenie zatiaľ chýba."
cover: "/images/library/lib-hw-laptop-2/cover.webp"
coverAlt: "Notebook otvorený na servis"
coverCredit: "Foto: Solutionservice21 / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Laptop_open_servicing.jpg"
tags: [it-správy, ai, open-models]
date: 2026-12-26 07:36
image: /articles/neutrino-2-26b-in-4-8-gb/share-sk.jpg
---

Spoločnosť Fermion Research vydala Neutrino-2, uvažujúci model s 26,4 miliardy parametrov, ktorý zaberá iba 4,8 GB. Podľa firmy dosahuje na MacBooku Air s čipom M5 a 16 GB pamäte až 102 tokenov za sekundu, hoci tento notebook nemá ventilátor. Notebookcheck o modeli informoval 24. decembra a upozornil, že všetky merania robil samotný Fermion a nikto iný ich zatiaľ neoveril.

## Zmenšená verzia iného modelu

Neutrino-2 nevznikol od nuly. Je to komprimovaná verzia modelu Inkling-2-Mini od Thinking Machines Lab. Originál má pri plnej 16-bitovej presnosti 52,14 GB, menšie oficiálne vydanie 19,53 GB. Neutrino-2 je v porovnaní s ním približne štyrikrát menší.

Váhy modelu sú čísla, ktoré sa naučil počas tréningu. Ak sa uložia pomocou menšieho počtu bitov, súbor sa zmenší, no časť presnosti sa zvyčajne stratí. Bežné úsporné formáty podľa Fermionu nevyhovovali cyklickej stavbe modelu Inkling-2-Mini, preto firma napísala vlastný kód na jeho spúšťanie.

## Čo ukazujú merania firmy

Fermion porovnal zmenšený model s oficiálnym vydaním v deviatich testoch. Priemer vyšiel 86,97 percenta oproti 88,01 percenta. Odtiaľ pochádza údaj o zachovaní 98,8 percenta presnosti.

- **MATH-500 (matematika):** oba modely 98,40 percenta
- **HumanEval+ (programovanie):** 93,29 oproti 92,68 percenta
- **MMLU-Pro (všeobecné vedomosti):** 82,20 oproti 84,05 percenta
- **IFEval (dodržiavanie pokynov):** 89,65 oproti 92,98 percenta
- **GPQA-Diamond (ťažké vedecké otázky):** 78,79 oproti 85,61 percenta

Za priemerom sú nerovnomerné výsledky. Matematika a programovanie prežili kompresiu takmer bez straty, pri ťažkých vedeckých otázkach sa však stratilo takmer sedem percentuálnych bodov.

## Rýchlosť závisí od pomocného modelu

Na dosiahnutie 102 tokenov za sekundu treba aj druhý model s veľkosťou 131 MB, ktorý vopred háda ďalšie slová. Veľký model každý odhad skontroluje, takže presnosť sa podľa Fermionu nemení. Bez pomocníka zvládne ten istý MacBook Air 44,4 tokenu za sekundu, s vypnutou grafickou jednotkou 17,3.

Nízka je aj spotreba pamäte. S kompresiou pracovnej pamäte od Fermionu sa celý kontext 131 072 tokenov zmestí približne do 6,3 GB RAM. Tento nástroj je zatiaľ dostupný len ako skompilovaný program, zdrojový kód firma sľubuje neskôr.

Model sa dá spustiť aj na starších Macoch s čipmi M1 a M2, tie však podľa firmy strácajú najviac rýchlosti.

## Licencia a dostupnosť

Váhy sú na stiahnutie na Hugging Face. Softvér funguje na Macoch s čipom Apple a na počítačoch s Linuxom alebo Windowsom, ktoré majú kartu Nvidia generácie Turing alebo novšej a aspoň 8 GB jej pamäte.

Nejde o klasickú open-source licenciu. Výskum, vzdelávanie a osobné použitie sú bezplatné. Po jednorazovej registrácii ho môžu zadarmo používať aj firmy s ročnými príjmami do 1 milióna dolárov a s investíciami do 1 milióna dolárov. Väčšie firmy potrebujú komerčnú licenciu.

## Čo to znamená pre vašu firmu

Model, ktorý beží na bežnom notebooku, dokáže spracovať interné dokumenty bez odosielania do cloudu. Funguje aj offline a neplatíte za jednotlivé požiadavky. Hodiť sa môže na zhrnutia, triedenie textov alebo pomoc s kódom.

Nerozhodujte sa podľa zverejnenej tabuľky. Vyberte 30 až 50 typických úloh z vlastnej praxe, vyskúšajte ich na modeli a výsledky porovnajte so službou, ktorú používate dnes. Slovenčinu otestujte osobitne, pretože zo zverejnených meraní nezistíte, ako dobre v nej model píše. Pred použitím v produkte si prečítajte aj licenčné podmienky, keďže rastúca firma môže hranicu 1 milióna dolárov rýchlo prekročiť.

Zdroje: [Fermion Research](https://www.fermionresearch.com/research/neutrino-2/), [Notebookcheck](https://www.notebookcheck.net/26B-reasoning-model-squeezed-into-4-8-GB-runs-on-a-fanless-MacBook-Air.1487762.0.html)
