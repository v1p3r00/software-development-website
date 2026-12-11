---
title: "ChatGPT na webe a Codex Web mali 10. decembra približne hodinový výpadok, OpenAI nasadil opravu"
description: "Vo štvrtok sa nedali načítať konverzácie, Projects, GPT a ďalšie webové funkcie ChatGPT. Podľa OpenAI sa chybovosť po zhruba hodine vrátila do normálu."
cover: "/images/library/lib-hw-server-2/cover.webp"
coverAlt: "Káble na zadnej strane servera"
coverCredit: "Foto: Jemimus / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Server_cabling_-_IMG_3460.jpg"
tags: [it-správy, umelá inteligencia, openai]
date: 2026-12-11 07:33
image: /articles/chatgpt-codex-outage-december/share-sk.jpg
---

Webová verzia ChatGPT a Codex Web od OpenAI mali vo štvrtok 10. decembra približne hodinu zvýšenú chybovosť. Podľa stavovej stránky OpenAI používatelia narážali na chyby pri načítaní konverzácií v ChatGPT a Dots, na zlyhania pri nastavovaní ChatGPT Work a na problémy s ďalšími webovými funkciami. OpenAI identifikoval príčinu, nasadil opravu a incident označil za vyriešený približne 67 minút po prvom hlásení. Portál BleepingComputer o výpadku informoval ešte počas nasadzovania opravy.

Incident s názvom "Elevated errors with ChatGPT web and Codex Web" bol na stavovej stránke zaradený ako zhoršený výkon, nie úplný výpadok. OpenAI neuviedol, čo ho spôsobilo, ani koľko používateľov zasiahol.

## Čo prestalo fungovať

Prvá aktualizácia OpenAI znela: "Vyšetrujeme chyby pri načítaní konverzácií ChatGPT na webe a Dots, ako aj zlyhania nastavenia v ChatGPT Work" (We are investigating errors loading ChatGPT conversations on the web and Dots, along with setup failures in ChatGPT Work). Asi o pol hodiny neskôr firma napísala: "Identifikovali sme príčinu zvýšenej chybovosti ChatGPT na webe a nasadzujeme opravu na zmiernenie problému" (We have identified the cause of elevated errors affecting ChatGPT on the web and are deploying a fix to mitigate the issue).

Druhá aktualizácia uviedla širší zoznam dotknutých úkonov: načítanie Dots, Projects, GPT, Pages a Sites, prístup do Admin Console a sťahovanie súborov. Oficiálny zoznam komponentov na stavovej stránke uvádza na strane ChatGPT položky Conversations, ChatGPT Work, Dots, Space a Sites, plus Codex on Web. Oba zoznamy sa úplne nezhodujú, takže presný rozsah výpadku nie je jasný. Uvedené boli len webové komponenty a pri API OpenAI problémy nehlásil.

## Ako prišla oprava

Približne hodinu po prvom hlásení OpenAI oznámil, že "uplatnil opatrenie na zmiernenie zvýšenej chybovosti webových funkcií ChatGPT" (applied a mitigation for elevated errors affecting ChatGPT web features), niektoré metriky sa zlepšili a ChatGPT Work sa z veľkej časti zotavil. O pár minút neskôr napísal: "Chybovosť sa vrátila do normálu vo všetkých dotknutých funkciách ChatGPT a v Codex Web" (Error rates have returned to normal across the affected ChatGPT features and Codex Web). Posledná aktualizácia uviedla, že "problém postihujúci ChatGPT a Codex Web je vyriešený" (The issue affecting ChatGPT and Codex Web is resolved), a obsahovala ospravedlnenie.

Stavová stránka OpenAI meria dostupnosť súhrnne naprieč všetkými úrovňami predplatného, modelmi a typmi chýb, takže skúsenosti jednotlivcov sa mohli líšiť. Niekomu zlyhalo len pár načítaní, iní sa k svojej práci nedostali vôbec.

## Nie prvýkrát

Výpadky spotrebiteľských služieb OpenAI nie sú zriedkavé. Sledovače výpadkov, napríklad UptimeRobot, zaznamenali problém aj 4. decembra a tento rok postihlo ChatGPT a Codex aj niekoľko väčších incidentov, okrem iného v apríli a v júli. Pri niektorých veľkých incidentoch firma zverejňuje na stavovej stránke podrobný rozbor, či tak urobí aj teraz, zatiaľ neuviedla.

Pre vývojárov je dôležitý aj kontext. Codex Web je prehliadačová verzia kódovacieho agenta OpenAI, ktorý spúšťa programátorské úlohy v cloude. Výpadok webového rozhrania môže túto prácu prerušiť, aj keď samotné modely naďalej bežia.

## Čo to znamená pre vašu firmu

Hodina výpadku je krátka doba, no ukazuje, ako veľmi sa mnohé pracovné postupy spoliehajú na webové rozhranie jediného poskytovateľa AI. Ak váš tím denne používa ChatGPT Projects, GPT alebo Codex, ukladajte dôležité prompty, súbory a výstupy aj vo vlastných systémoch, nielen v službe, a dbajte na to, aby ľudia vedeli, kde si overiť stav (status.openai.com), skôr než začnú riešiť vlastnú sieť. Pri kritických automatizovaných procesoch znižuje dopad podobných incidentov použitie API s opakovanými pokusmi alebo záložný druhý poskytovateľ.

Zdroj: [OpenAI Status](https://status.openai.com/incidents/01M9FMQASSJSZ0Q3SJ4NW2ZMPN), [BleepingComputer](https://www.bleepingcomputer.com/news/artificial-intelligence/chatgpt-web-and-codex-are-experiencing-outages-openai-is-rolling-out-a-fix/), [Let's Data Science](https://letsdatascience.com/news/openai-resolves-elevated-errors-across-chatgpt-web-and-codex-f2423be6)
