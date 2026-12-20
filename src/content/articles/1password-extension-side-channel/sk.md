---
title: "Rozšírenie 1Password prezrádzalo webom mená, e-maily a číslice kariet cez výšku ponuky automatického vypĺňania"
description: "Výskum firmy Terra ukazuje, že pri odomknutom trezore mohla údaje odvodiť ľubovoľná stránka. Únik kariet a mien je opravený, e-maily stále unikajú."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Visiaci zámok a reťaz na starých dverách"
coverCredit: "Foto: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-správy, bezpečnosť, správcovia-hesiel]
date: 2026-12-20 07:48
image: /articles/1password-extension-side-channel/share-sk.jpg
---

Webová stránka, ktorú používateľ otvorí pri odomknutom trezore 1Password, mohla zistiť jeho meno, e-mailové adresy a prvé a posledné štyri číslice uložených platobných kariet. Vyplýva to z výskumu, ktorý 17. decembra 2026 zverejnil Oren Yomtov z ofenzívnej bezpečnostnej spoločnosti Terra. Problém sa týka rozšírenia 1Password pre prehliadače postavené na Chromiu v predvolenom nastavení. Dve decembrové aktualizácie zastavili únik kariet a mien, e-mailové adresy však možno stále odvodiť, ak používateľ nezmení jedno nastavenie.

## Ako útok funguje

1Password zobrazuje návrhy automatického vypĺňania v ponuke, ktorá je v uzavretom shadow DOM, takže stránka nemôže jej obsah prečítať priamo. Dokáže však zmerať jej výšku. Keď rozšírenie filtruje návrhy podľa textu v poli, ponuka sa zmenšuje, zväčšuje alebo zmizne.

Škodlivá stránka to môže zneužiť tak, že do vlastného poľa formulára píše odhady a sleduje výsledok. Ak ponuka zmizne, odhad nezodpovedá ničomu v trezore a stránka ho zahodí. Ak ponuka zostane, pridá ďalší znak a pokračuje. Podľa firmy Terra trvá jeden pokus jeden vykresľovací snímok. Aby si obeť nič nevšimla, stránka skryje vlastné pole aj ponuku 1Password pomocou clickjackingu rozšírení cez DOM. Túto techniku predstavil Marek Tóth na konferencii DEF CON 33 v roku 2025.

Na trezore výskumného tímu stránka získala číslice troch kariet asi za 15 sekúnd a celú e-mailovú adresu za menej ako 30 sekúnd. Terra zverejnila aj ukážkovú stránku 1Leak, ktorá beží lokálne v prehliadači, takže si každý môže otestovať vlastný odomknutý trezor.

## Nahlásenie a opravy

Problém dostal 1Password cez HackerOne v októbri 2026, nahlásenie sa týkalo verzie rozšírenia 8.12.41.1 v predvolenom nastavení. Podľa časovej osi firmy Terra:

- 1. decembra verzia 8.12.48.25 opravila únik kariet, návrhy kariet sa odvtedy párujú podľa názvu položky, nie podľa čísla karty.
- 8. decembra 1Password oznámil, že z návrhov Identity odstráni párovanie podľa mena a priezviska a pridá nastavenie pre e-maily a používateľské mená.
- 15. decembra priniesla verzia 8.12.50.20 obe zmeny. Mená už neunikajú.

E-mailové adresy pri predvolenom nastavení unikajú ďalej, pretože dynamické filtrovanie zostalo a návrhy e-mailov a používateľských mien sú predvolene zapnuté. Terra cituje 1Password, podľa ktorého sa firma rozhodla „ponechať párovanie polí a akceptovať zvyškové riziko pre tieto polia”.

Výskum odkazuje aj na bezpečnostné upozornenie samotného 1Password, podľa ktorého žiadna stránka nemá priamy prístup k údajom bez interakcie s prvkom automatického vypĺňania. Terra uvádza, že jej stránka údaje prečítala bez akejkoľvek interakcie používateľa.

## Nejednoznačný výsledok nezávislého testu

BleepingComputer vyskúšal ukážku v Chrome a Edge s rozšírením 1Password a trezorom s najviac 10 prihlasovacími údajmi a so zapnutými všetkými možnosťami návrhov. V jeho teste ukážka žiadne údaje nezískala a dôvod nie je jasný. Počas behu ukážka hlásila, že 1Password prestal reagovať, nasledovala 25-sekundová pauza. Na Edge zaznamenala 26 pokusov o obnovenie, v Chrome 12. BleepingComputer požiadal 1Password o vyjadrenie, do zverejnenia však odpoveď nedostal.

Výskum prichádza krátko po tom, ako 1Password zverejnil analýzu samostatného novembrového incidentu, ktorý firma pripísala falošnému pracovnému pohovoru. Tieto dve veci spolu nesúvisia.

## Čo to znamená pre vašu firmu

Rozšírenia správcov hesiel sú prítomné na každej stránke, ktorú zamestnanec otvorí, takže aj malé úniky informácií z nich môžu pomôcť phishingovým skupinám. E-mailová adresa a posledné číslice firemnej karty sú presne tie údaje, vďaka ktorým cielená správa pôsobí dôveryhodne. IT tímy, ktoré spravujú 1Password, by mali overiť, že rozšírenie má verziu 8.12.50.20 alebo novšiu, a zvážiť vypnutie voľby „Show emails and usernames in autofill suggestions” v časti Settings, Autofill & save, Suggestions, čo odporúča aj Yomtov. Zamykanie trezoru, keď sa nepoužíva, tiež skracuje čas, počas ktorého ho môže stránka skúmať.

Zdroj: [BleepingComputer](https://www.bleepingcomputer.com/news/security/side-channel-attack-could-leak-1password-vault-data-to-any-site/), [Terra](https://www.terra.security/blog/1leak-1password-autofill-leak)
