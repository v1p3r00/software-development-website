---
title: "OpenAI ukončí 15. januára podporu ChatGPT a Codexu na Macoch s Intelom"
description: "Zmena sa týka aplikácie ChatGPT pre počítač, nástroja Codex CLI aj rozšírenia Codex do editorov. Nainštalované verzie pobežia ďalej, no bez záruky opráv."
cover: "/images/library/lib-hw-laptop/cover.webp"
coverAlt: "Podsvietená klávesnica notebooku"
coverCredit: "Foto: Gre123gr / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Backlit_Laptop_Keyboard.jpg"
tags: [it-správy, apple, ai]
date: 2026-12-24 07:39
image: /articles/openai-ends-intel-mac-support/share-sk.jpg
---

OpenAI prestane 15. januára 2027 podporovať počítače Mac s procesorom Intel pri troch svojich produktoch. Zmena sa týka aplikácie ChatGPT pre počítač, nástroja Codex pre príkazový riadok a rozšírenia Codex do editorov kódu, informoval 23. decembra web 9to5Mac.

Oznámenie sa nachádza v poznámkach k vydaniu ChatGPT z 18. decembra. Podľa 9to5Mac si ho ako prvý všimol web MacMagazine.

## Čo sa končí a čo funguje ďalej

V daný deň sa nič nevypne. OpenAI uvádza, že existujúce inštalácie nezablokuje, a aktualizované verzie môže vydať aj po termíne.

Končí sa však záruka. Od 15. januára OpenAI negarantuje kompatibilitu ani opravy na počítačoch s Intelom. Ak neskoršia verzia aplikácie na takom Macu spadne alebo v nej prestane fungovať niektorá funkcia, s opravou nerátajte.

Zmena sa týka týchto produktov:

- aplikácia ChatGPT pre macOS
- Codex CLI vrátane príkazu `codex exec`
- rozšírenie Codex pre vývojové prostredia

ChatGPT v prehliadači sa zmena netýka a na bežné konverzácie ho môžete používať aj na Macu s Intelom. Stránka pomoci OpenAI pripomína, že ďalej sa posunul aj samotný Apple: macOS 27 je prvá veľká verzia systému, ktorá vyžaduje čip Apple.

## Overte si, ktorú verziu máte

Aj na Macu s čipom Apple môže byť nainštalovaná verzia aplikácie pre Intel, pretože ju tam dokáže spustiť technológia Rosetta od Applu. V takom prípade stačí na tom istom počítači prejsť na natívnu verziu pre čipy Apple.

Ak to chcete zistiť, označte aplikáciu vo Finderi, otvorte ponuku File a položku Get Info (v slovenskom systéme jej slovenský ekvivalent) a pozrite si riadok Kind, teda druh. Uvidíte v ňom, či ide o verziu pre Intel alebo pre čip Apple.

## Pozor na automatizované úlohy

Zmena môže najskôr zaskočiť vývojárov, ktorí spúšťajú `codex exec` v skriptoch alebo v systéme priebežnej integrácie. Takéto úlohy často bežia na stroji, ktorý nikto denne nekontroluje, a na starý Mac mini s Intelom niekde v kúte sa ľahko zabudne.

Odporúča sa zistiť, na ktorom počítači beží každá úloha, a tie z počítačov s Intelom presunúť na Mac s čipom Apple alebo na kompatibilný linuxový stroj. Starý počítač odstavte až vtedy, keď všetky úlohy na novom prebehnú bez chýb.

## Čo to znamená pre vašu firmu

Do termínu zostávajú tri týždne a časť z nich pripadá na sviatky. Väčšine firiem postačí krátka inventúra:

- Spíšte používané Macy a označte modely s Intelom. Procesor nájdete v ponuke Apple v informáciách o počítači.
- Na počítačoch s čipom Apple overte, či je nainštalovaná natívna verzia ChatGPT.
- Opýtajte sa vývojárov, či Codex beží v niektorom zostavovacom alebo nasadzovacom skripte a na ktorom stroji.
- Pri výmene počítača si súbory, repozitáre a projekty skopírujte sami. Konverzácie zostávajú v účte, súbory k nim sa však automaticky neprenesú.
- Ak musí Mac s Intelom zostať v prevádzke, nestavajte na ChatGPT ani Codexe, ktorý na ňom beží, žiadny kritický proces.

Len kvôli tejto zmene nemusíte vymeniť počítač, ktorý ostatnú prácu zvláda dobre. ChatGPT na ňom naďalej otvoríte v prehliadači.

Zdroje: [OpenAI](https://help.openai.com/en/articles/20001756), [9to5Mac](https://9to5mac.com/2026/12/23/openai-is-dropping-intel-mac-support-for-chatgpt-and-codex-next-month/)
