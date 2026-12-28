---
title: "Na Internet Archive sa objavil zdrojový kód Windows 3.1, ukrytý na starom disku IBM OS/2"
description: "Obraz disku z júla 1997 obsahuje 15 071 súborov, podľa všetkého pôvodný kód Windows 3.10. Stále ho chránia autorské práva."
cover: "/images/library/lib-retro-computer/cover.webp"
coverAlt: "Zbierka 8-bitových domácich počítačov z 80. rokov"
coverCredit: "Foto: Simon Inns / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Acorn_8-bit_microcomputers.jpg"
tags: [it-správy, software, retro]
date: 2026-12-28 07:38
image: /articles/windows-3-1-source-code-leak/share-sk.jpg
---

Zdrojový kód systému Windows 3.1 sa dostal na internet viac ako 34 rokov po uvedení do predaja. Bol v obraze starého disku IBM OS/2, ktorý niekto 25. decembra nahral na Internet Archive, píše Notebookcheck. V čase vydania článku 27. decembra boli súbory stále dostupné a o žiadosti na ich stiahnutie sa nevedelo.

Zdrojový kód je podoba programu, ktorú dokáže čítať človek. Microsoft ho pri Windows 3.1 nikdy nezverejnil.

## Čo je na disku

Obraz má dátum 19. júl 1997 a v popise sú uvedené IBM aj Microsoft. Táto zvláštna dvojica má vysvetlenie. Systém IBM OS/2 vedel spúšťať programy pre Windows a používal na to kód Windows od Microsoftu. IBM túto časť volala Win-OS/2.

Podľa Notebookchecku na disku nie je hotová práca IBM na Win-OS/2. Vyzerá to na vlastný kód Microsoftu v stave, v akom bol Windows 3.10 dokončený v marci 1992 ako build 103. Zbierka má 15 071 súborov a zdá sa, že je prevažne nedotknutá.

Potvrdenie od Microsoftu ani IBM článok neuvádza. Pôvod je teda odhad založený na samotných súboroch.

## Kód sa dá zostaviť

Podľa návodu na GitHube, na ktorý sa Notebookcheck odvoláva, už vývojári z kódu zostavili funkčný Windows 3.1. Použili systém MS-DOS 6.22 v emulátore 86Box. Potrebných je asi 500 MB miesta a celé to môže trvať až päť hodín.

Je to silný náznak, že zbierka je úplná. Uniknutý zlomok sa zvyčajne zostaviť nedá.

## Vtipy, obedy a skrytý prepínač

Súbory ukazujú aj to, ako vývojári pracovali. V komentároch sú priame poznámky a jeden súbor žartuje na účet „gabena“, teda Gabea Newella, ktorý pred založením Valve pracoval v Microsofte. V inom zostali e-maily a ankety o obedoch pre stážistov.

Pre historikov je najzaujímavejšia časť s názvom AARD. Bola to skrytá kontrola, ktorá mala zobrazovať falošné chybové hlásenia, ak Windows bežal na konkurenčnom systéme DOS, napríklad DR-DOS. Diagnostický program Microsoftu MSD má nezdokumentovaný prepínač, ktorý ju vypne. Spor o takéto postupy sa podľa Notebookchecku skončil dohodou s firmou Caldera za 280 miliónov dolárov.

## Starý, ale nie voľný

Vek kódu nič nemení na jeho právnom postavení. Stále ho chránia autorské práva a to, že sa dá stiahnuť, z neho nerobí otvorený softvér.

Najdôležitejšie je to pre projekty ako Wine a ReactOS, ktoré vytvárajú funkcie Windows nanovo bez kódu Microsoftu. Ich vývojári sa musia uniknutým zdrojom vyhýbať, pretože ich čítanie by mohlo ohroziť právny základ projektu.

Kód Windows unikol už aj v minulosti. V roku 2004 to boli časti Windows 2000. V roku 2020 sa objavil kód Windows NT 3.5, Windows XP a Server 2003.

## Čo to znamená pre vás

Bežní používatelia sa o bezpečnosť obávať nemusia. Podpora Windows 3.1 sa skončila pred mnohými rokmi a dnešný Windows 11 stojí na samostatnej línii NT.

Ak ste vývojár alebo vývojárka, nič z týchto súborov nekopírujte do vlastného projektu. Ak prispievate do Wine alebo ReactOS, vôbec ich neotvárajte. Ak vás zaujíma len samotné obdobie, Internet Archive už roky ponúka staré programy pre Windows 3.1, ktoré bežia v prehliadači.

Na uniknuté súbory neodkazujeme.

Zdroje: [Notebookcheck](https://www.notebookcheck.net/Windows-3-1-source-code-leaks-on-the-Internet-Archive-via-an-old-IBM-OS-2-disc.1488345.0.html), [Tom's Hardware o zbierke Windows 3.1 na Internet Archive](https://www.tomshardware.com/uk/news/internet-archive-windows-3-1-programs,31194.html)
