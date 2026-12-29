---
title: "Vegas Pro 2027.0.2 zrýchľuje export cez GPU a opravuje trhané MP4 videá"
description: "Druhá údržbová aktualizácia od Boris FX odstraňuje chyby exportu H.264 a AV1 aj viaceré pády. Videá zo starších verzií sa oplatí skontrolovať."
cover: "/images/library/lib-creative-video-edit-2/cover.webp"
coverAlt: "Študenti filmu strihajú na svojich pracoviskách"
coverCredit: "Foto: Faculty of Dramatic Arts in Belgrade / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Editing_Department_of_Faculty_of_Dramatic_Arts_in_Belgrade,_students_work_(1).jpg"
tags: [it-správy, video-production, strih-videa, aktualizácia]
date: 2026-12-29 07:01
image: /articles/vegas-pro-2027-0-2/share-sk.jpg
---

Boris FX vydal Vegas Pro 2027.0.2 pre Windows. Je to druhá údržbová aktualizácia strihového programu z radu 2027 a CineD o nej informuje 27. decembra 2026. Zrýchľuje export pomocou grafickej karty a odstraňuje chybu, pre ktorú sa niektoré hotové MP4 videá trhali.

## Skontrolujte staršie MP4 súbory

Najdôležitejšia oprava sa týka hotových videí. V niektorých exportoch H.264 do MP4 boli snímky uložené v nesprávnom poradí a určité prehrávače ich ukazovali trhane. Ten istý súbor mohol byť v jednom programe v poriadku a v druhom poskakovať.

CineD odporúča otvoriť súbory z verzií 2027.0.0 a 2027.0.1 vo viacerých prehrávačoch. Ak takéto video už dostal váš klient, pozrite si ho znova a v prípade potreby ho exportujte novou verziou.

## Rýchlejší export bez oficiálneho čísla

Podľa Boris FX sa pri exporte cez grafickú kartu presúva menej zbytočných dát. Koľko času to ušetrí, firma neuvádza.

Jeden používateľ hlási, že projekt dlhý necelých 11 minút sa vyrenderoval za 10 minút a 47 sekúnd namiesto 16 minút a 17 sekúnd. Počítač mal kartu Nvidia RTX 5090, nastavenia exportu nie sú uvedené. CineD upozorňuje, že ide o jediný neoverený výsledok. Vaše časy môžu byť úplne iné.

## Ďalšie opravy

- **AV1:** 10-bitové a 12-bitové 4K súbory sa už dajú prehrať a vo videách s vysokým rozlíšením nechýbajú snímky. Kódovanie na AMD už nespôsobuje nesprávne údaje o rozmere a pomere strán.
- **Náhľad:** pri hardvérovom dekódovaní Nvidia sa niektoré klipy H.264 a HEVC pri posune po časovej osi zobrazovali načierno. Chyba je odstránená.
- **Zvuk:** vyhľadávanie doplnkov VST3 je rýchlejšie a program pri úprave zvuku s efektmi VST na chvíľu nezamrzne.
- **Efekty:** opravená je stabilizácia obrazu, posun farieb vo vnorených 32-bitových projektoch aj Neat Video, ktoré spracovalo iba prvú snímku.
- **Hromadný export:** skript Batch Render opäť funguje.

Aktualizácia rieši aj viaceré pády a problémy s časovou osou.

## Pozor pri doplnku Neat Video

Doplnok na odstránenie šumu Neat Video mal s verziou 2027 vlastné ťažkosti. Digital Production 17. decembra informuje, že program môže spadnúť alebo nepozorovane vytvoriť chybné video. Vývojár doplnku vydal verziu 6.1.6 ako dočasné riešenie a odporúča ju používateľom Vegas Pro 2027.

Ak používate oboje, aktualizujte oboje a krátky nový export porovnajte s pôvodným záberom. Z článkov nie je jasné, či je dočasné riešenie po vydaní 2027.0.2 ešte potrebné.

## Cena a dostupnosť

Aktualizáciu nájdete v aplikácii Boris FX Hub. Je súčasťou aktívneho predplatného alebo plánu aktualizácií a podpory. Pri uvedení v októbri 2026 stál Vegas Pro 17,95 dolára mesačne, 99,95 dolára ročne alebo 219,95 dolára za trvalú licenciu. Edície Plus a Ultimate sú drahšie. Skúšobná verzia platí 15 dní.

## Čo to znamená pre vašu firmu

Chybný export sa môže dostať ku klientovi bez povšimnutia, pretože na počítači strihača sa možno prehráva správne. Zaveďte jednoduché pravidlo: každé hotové video si pred odoslaním pozrite v dvoch prehrávačoch a na telefóne.

Neaktualizujte uprostred naliehavej zákazky. Dokončite ju, uložte kópiu projektu, nainštalujte novú verziu a urobte skúšobný export. Zapisujte si, v ktorej verzii programu vznikol odovzdaný súbor. Pri ďalšej chybe tak rýchlo nájdete dotknuté videá.

Zdroje: [CineD](https://www.cined.com/vegas-pro-2027-0-2-released-faster-gpu-exports-smoother-mp4-playback/), [Digital Production](https://digitalproduction.com/2026/12/17/neat-video-6-1-6-works-around-a-vegas-pro-2027-issue/)
