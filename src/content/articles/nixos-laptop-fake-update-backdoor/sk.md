---
title: "Na notebooku s NixOS sa našiel zrejme backdoor, vydával sa za aktualizačnú službu Nixu"
description: "Program bol v domovskom priečinku a spájal sa s cudzím serverom. Ani po dvoch mesiacoch nie je jasné, ako sa tam dostal."
cover: "/images/library/lib-hw-laptop/cover.webp"
coverAlt: "Podsvietená klávesnica notebooku"
coverCredit: "Foto: Gre123gr / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Backlit_Laptop_Keyboard.jpg"
tags: [it-správy, linux, security, nixos]
date: 2026-12-27 07:38
image: /articles/nixos-laptop-fake-update-backdoor/share-sk.jpg
---

Na oficiálnom fóre NixOS je opísaný nález programu, ktorý vyzerá ako backdoor a na notebooku sa skrýval za službu s názvom nix-update. Vlákno založil 27. októbra 2026 účet yueyinqiu. Diskusia znova ožila 25. a 26. decembra, no stále sa nevie, ako sa program do počítača dostal.

Ide o svedectvo jedného človeka. Iná obeť sa vo vlákne neprihlásila a stanovisko tímu NixOS sme v ňom nenašli.

## Čo sa našlo

Podozrivý súbor bol 12 MB veľký program v domovskom priečinku, v adresári, ktorý vyzerá ako súčasť Nixu, teda správcu balíkov v NixOS. Spúšťali ho dva záznamy systemd, služba a časovač. Ani jeden nepochádzal z vlastnej konfigurácie používateľa.

Dátumy súborov ukazujú na inštaláciu 22. októbra medzi 22:04 a 22:07. História príkazov ani záznamy o prihlásení nič zodpovedajúce neobsahujú. Vo vlákne zaznieva aj upozornenie, že dátumy a spomienky nemusia byť presné.

Pri sledovaní sa program opakovane pripájal šifrovaným spojením k cudziemu serveru a nekontroloval certifikát tohto servera. Analýza vytvorená s pomocou modelu AI DeepSeek ho označila za upravenú verziu ligolo-ng, nástroja na vytváranie skrytých sieťových tunelov. Medzi funkciami uviedla vzdialené príkazy a prenos súborov. Je to však výstup modelu AI, ktorý nikto nezávisle nepotvrdil.

ClamAV nenašiel nič. Na VirusTotale súbor neskôr označili niektoré nástroje vrátane toho od Microsoftu.

## Začiatok mohol byť skôr

Našli sa aj stopy po druhej službe, ktorá používala názov fwupd. To je skutočný linuxový nástroj na aktualizáciu firmvéru. Táto služba bola zrejme tiež škodlivá a medzitým zmizla. V diskusii zaznelo aj to, že zapnutie pravej služby fwupd takúto nákazu nespôsobí.

Jednou z možných stôp je, že 22. októbra na notebooku vznikal s pomocou asistenta AI balík programu FastGithub. Iný účastník diskusie podozrieva proxy službu pre AI. Dôkaz nie je ani pre jedno.

## Čo radia ostatní

Všetky kľúče boli vymenené a systém bol do 3. novembra preinštalovaný. Koncom decembra sa diskusia presunula k prevencii:

- považovať za podozrivú každú službu a program mimo úložiska Nixu, hoci vývojárske prostredia prinášajú veľa výnimiek
- spúšťať asistentov AI na programovanie a neznáme projekty v izolovanom prostredí alebo vo virtuálnom počítači
- zapnúť auditd, ktorý zaznamenáva zmeny v systéme, ešte predtým, než sa niečo stane

Účet tstromberg 26. decembra uvádza, že skener Atomdrift Scan vzorku rozpoznáva od októbra.

## Čo to znamená pre vás

NixOS opisuje celý systém v konfiguračných súboroch, preto sa dá ľahko postaviť nanovo. Domovský priečinok je iný prípad. Program spustený pod vaším účtom tam môže ukladať súbory a spúšťať služby aj bez práv správcu a platí to aj v iných linuxových systémoch.

Vlastné služby a časovače si vypíšete týmito príkazmi:

```
systemctl --user list-units --type=service
systemctl --user list-timers
```

Neznámy záznam ešte nie je dôkazom útoku, preto najprv zistite, k čomu patrí. Ak naozaj nájdete škodlivý program, odpojte počítač od siete, z čistého zariadenia zmeňte heslá a kľúče a systém preinštalujte. Zmazať jeden súbor nestačí.

Zdroj: [NixOS Discourse](https://discourse.nixos.org/t/found-a-backdoor-on-my-nixos-laptop-disguised-as-a-nix-update-service/80793)
