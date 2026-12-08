---
title: "Windows 365 for Agents dáva AI agentom spravované cloudové PC"
description: "Tvorcovia nemusia spravovať infraštruktúru."
cover: "/images/library/lib-ai-gpu/cover.webp"
coverAlt: "Grafický procesor na grafickej karte"
coverCredit: "Foto: Marco123456789~enwiki / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_G94_GPU_9600_GT.jpg"
tags: [it-správy, Windows, AI]
date: 2026-02-24 14:15
---

Microsoft ponúka službu Windows 365 for Agents, ktorá dáva AI agentom vlastné spravované cloudové počítače. Firmy tak môžu vo Windows spúšťať copilotov, agentov a automatizované pracovné postupy bez toho, aby sa museli starať o samotné stroje. Help Net Security službu opísal 24. februára 2026 na základe blogu Microsoftu a vyjadrení produktového tímu.

## Cloudové PC pre softvér, nie pre ľudí

Windows 365 doteraz poskytoval cloudové počítače ľuďom. Verzia pre agentov beží na virtuálnych strojoch v Azure, spravuje sa cez Microsoft Intune a zabezpečuje ju Microsoft Entra ID. Agenti si berú stroje zo spoločných skupín, ktoré sa dajú rozdeliť podľa tímu alebo typu práce. Kapacitu možno pripraviť vopred alebo naplánovať podľa dopytu.

Microsoft používa model zapožičania: agent si na úlohu vezme cloudové PC a po jej dokončení ho vráti, pričom sa platí podľa využitia. Agenti, ktorí ovládajú počítač, čítajú obrazovku pomocou AI videnia, plánujú kroky a prispôsobia sa, keď sa rozhranie zmení. Vďaka tomu zvládnu aj aplikácie bez API.

## Kontrola a audit

Človek môže reláciu kedykoľvek prevziať, napríklad aby rozhodol alebo zadal prihlasovacie údaje, a potom vrátiť ovládanie agentovi. Každý agent dostane vlastné Microsoft Entra Agent ID s kryptografickými povereniami a auditné záznamy oddeľujú činnosť agentov od činnosti ľudí. Spojenia sú len odchádzajúce cez STUN a TURN, takže netreba otvárať prichádzajúce porty.

Podľa Elaine You z tímu Microsoftu pre agentovú AI je Windows 365 navrhnutý tak, aby podporoval široké spektrum agentových riešení, operačných systémov a spôsobov riadenia prístupu k dátam.

## Pozadie

Microsoft prvýkrát predstavil Windows 365 for Agents ako verejnú ukážku na konferencii Ignite v novembri 2025. Vtedy spomenul externé firmy vyvíjajúce agentov ako Manus AI, Fellou, Genspark, Simular a TinyFish, aj vlastné nástroje vrátane funkcie ovládania počítača v Copilot Studio a služby Researcher with Computer Use v Microsoft 365 Copilot. Podľa novembrového príspevku platforma podporuje Windows, Linux aj prostredia v prehliadači a zákazníci Copilot Studio dostanú 50 hodín využívania cloudových PC zadarmo.

Pre IT tímy je podstatné, že agentov na firemných systémoch môžu spravovať rovnakými nástrojmi ako zariadenia zamestnancov, s pravidlami, identitami a záznamami na jednom mieste.
Písali o tom aj: [Microsoft Tech Community](https://techcommunity.microsoft.com/blog/windows-itpro-blog/windows-365-for-agents-unlocks-secured-scalable-ai-automation/4468107)

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/02/24/microsoft-windows-365-for-agents/), 24. februára 2026
