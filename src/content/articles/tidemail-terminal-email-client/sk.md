---
title: "TideMail je open-source e-mailový klient pre terminál"
description: "V jednom rozdelenom okne ukáže účty, štítky, správy aj čítanie a ovláda sa klávesnicou aj myšou."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Obrazovka notebooku s terminálom, v ktorom beží aktualizácia Linuxu"
coverCredit: "Foto: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-správy, linux, open source, aplikácie]
date: 2026-12-05 04:15
---

TideMail je nový otvorený e-mailový klient, ktorý beží v termináli. Je napísaný v jazyku Go a pochádza od Allie Bayless, ktorá má podľa OMG! Ubuntu za sebou prácu v pôvodnom vývojárskom tíme SimCity v 80. rokoch. Recenzia Joeyho Sneddona vyšla na OMG! Ubuntu 4. decembra 2026 a podľa nej program presvedčivo dokazuje, že má zmysel vybavovať poštu v termináli.

## Moderné rozloženie v textovom režime

TideMail používa rozdelené rozloženie s účtami, štítkami, zoznamom správ a panelom na čítanie vedľa seba. Podľa Sneddona sa dá ovládať úplne z klávesnice, podporuje však aj myš. Zvládne viac účtov so spoločnou doručenou poštou aj samostatnými zobrazeniami.

Sprievodca nastavením pokrýva Gmail, Yahoo, iCloud, Outlook a vlastné servery IMAP. V teste bol použitý webmailový účet Vivaldi. Poštu možno obnoviť ručne alebo v nastavenom intervale a upozornenia na ploche obsahujú akcie ako označenie správy za prečítanú či jej vymazanie.

## Funkcie

Klient podporuje štítky, vyhľadávanie, odloženie správ, koncepty, filter len neprečítaných a režim lokálnych značiek. Obrázky v e-mailoch zobrazí na požiadanie klávesom `I` v termináloch, ktoré dokážu zobraziť grafiku. V teste šlo o terminál Ghostty. Dôveryhodných odosielateľov možno schváliť, aby sa ich obrázky načítali automaticky.

Editor, ktorý sa otvorí klávesom `c`, podporuje prílohy, koncepty a plánované odoslanie a odoslanú správu možno do niekoľkých sekúnd vrátiť cez `ctrl` + `z`. Kontrola pravopisu je k dispozícii, musí sa však zapnúť. Nastavenia sú priamo v rozhraní s jedným háčikom: podľa Sneddona treba po zmenách stlačiť `alt` + `s`, pretože pri odchode cez `esc` sa zmeny neuložia.

TideMail má aj voliteľné funkcie AI, predvolene vypnuté, na zhrnutia, triedenie a kontrolu gramatiky. Fungujú s API kľúčmi v štýle OpenAI alebo s lokálnym serverom Ollama. Recenzia ich netestovala. Možnosti príkazového riadka umožňujú skriptovanie.

## Inštalácia

Na Ubuntu sa TideMail inštaluje skriptom z [repozitára na GitHube](https://github.com/allisonhere/tidemail). Uloží sa do `~/.local/bin` a pridá odkaz do mriežky aplikácií. Ten otvára predvolený terminál Ubuntu Ptyxis, ktorý nevie zobraziť obrázky, takže kto chce obrázky, mal by TideMail spustiť v termináli, ktorý ich podporuje. Klient sám kontroluje aktualizácie, čo sa dá vypnúť. Na Sneddonovom počítači používal pri štarte asi 80 MB a pri behu na pozadí asi 200 MB pamäte.

## Kam patrí

Terminálové poštové klienty ako mutt, NeoMutt a aerc majú verných používateľov. Recenzia ich s TideMailom priamo neporovnáva. Upozornenia, plánované odosielanie a grafické prvky však mieria na ľudí, ktorí chcú rýchlosť terminálovej aplikácie s funkciami známymi z desktopových klientov.

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/12/tidemail-terminal-email-client), 4. decembra 2026
