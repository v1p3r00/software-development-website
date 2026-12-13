---
title: "Projekt MOAT od AMD preniesol pomocou AI agentov 127 CUDA projektov na ROCm"
description: "Open source nástroj MOAT od AMD využíva agentov Claude Code alebo Codex na portovanie CUDA programov na HIP. Zo 119 pull requestov je 38 začlenených."
cover: "/images/library/lib-ai-gpu/cover.webp"
coverAlt: "Grafický procesor na grafickej karte"
coverCredit: "Foto: Marco123456789~enwiki / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_G94_GPU_9600_GT.jpg"
tags: [it-správy, hardvér, umelá inteligencia, rocm]
date: 2026-12-13 07:34
image: /articles/amd-moat-cuda-rocm-ai-agents/share-sk.jpg
---
AMD predstavilo projekt MOAT (Migration Orchestration via Automated Translation), ktorý pomocou AI agentov na programovanie prenáša open source programy pre NVIDIA CUDA na vlastnú výpočtovú platformu ROCm a HIP pre grafické karty Radeon a Instinct. Podľa údajov z blogu AMD ROCm, o ktorých v piatok informoval Phoronix, bolo k 30. novembru hotových 127 portov a v pôvodných projektoch vzniklo 119 pull requestov.

Z nich 38 už bolo začlenených, 77 je stále otvorených a 4 boli uzavreté. Podľa Phoronixu je kód MOAT open source pod licenciou MIT a nachádza sa v organizácii AMD-Ecosystem na GitHube.

## Ako agenti pracujú

Projekt sa začal koncom mája 2026. Podľa blogu ROCm prechádza každý projekt piatimi agentskými rolami: príjem, plánovanie, portovanie, revízia a validácia. Nástroj riadi bežne dostupných agentov, podľa blogu „Claude Code alebo Codex“, nie vlastný model.

Príjem overuje licenciu a realizovateľnosť portu, fork však vytvára človek. Plánovač zvolí stratégiu: pre čisté CMake projekty kompatibilnú hlavičku, pre rozšírenia PyTorch krok hipify z PyTorchu a pre všetko ostatné vlastnú prácu.

Validátor spúšťa testy projektu na skutočných GPU od AMD. Port sa ráta za hotový až po prechode tromi bránami: wave64, wave32 a Windows. Blog to zhŕňa vetou „Kompilácia nie je dôkaz.“ Pred predložením človeku sa kód skompiluje aj kompilátorom nvcc od NVIDIA, aby existujúcim používateľom CUDA build fungoval ďalej.

Rozhodnutia zostávajú na ľuďoch. Každý pull request schvaľuje človek, na projekt pripadá najviac jeden a správcovia projektov sa môžu odhlásiť, čo nástroj rešpektuje.

## Čísla

AMD preverilo 587 repozitárov a 179 z nich forklo. Zo 127 hotových portov prechádza 105 testami na oboch šírkach wavefrontu aj vo Windows.

Agenti spotrebovali približne 111 miliónov tokenov. Validácia si vzala asi 48 miliónov, portovanie 32 miliónov, revízia 12 miliónov a plánovanie 7 miliónov. AMD tieto čísla považuje za dolnú hranicu. Agenti spustili 6 257 build príkazov, z ktorých 1 992 zlyhalo, a 6 411 testovacích príkazov, z ktorých 1 760 skončilo chybou.

Práca odhalila aj problémy inde: najmenej 70 skrytých chýb v portovaných projektoch, 45 hlásení voči knižniciam ROCm a AMD a 8 chýb v kompilátore LLVM.

Podporu AMD dnes majú napríklad COLMAP, simulátor ALIEN, ktorého nočný inštalátor pre Windows obsahuje build pre AMD, knižnica k2, ku ktorej správcovia pridali balíčky a CI pre ROCm, či TornadoVM s natívnym backendom HIP. PyTorch3D pridal úlohu CI pre ROCm.

## Čo to znamená pre vašu firmu

Závislosť od CUDA je jedným z hlavných dôvodov, prečo firmy zostávajú pri hardvéri NVIDIA. MOAT ju neodstraňuje, ale zlacňuje vyskúšanie GPU od AMD pri konkrétnych open source úlohách.

- Overte, či knižnice, ktoré používate, už majú vetvu `moat-port` v organizácii AMD-Ecosystem na GitHube.
- Ak dôležitá závislosť chýba, cez repozitár MOAT môžete požiadať o port.
- AMD zverejnilo postupy aj ako zručnosť pre agentov (`npx skills add amd/skills --skill moat-cuda-to-rocm`), ktorú si interné tímy môžu vyskúšať na vlastnom CUDA kóde.
- Každý port berte ako nový kód a pred nákupom hardvéru spustite vlastné testy.

Zdroj: [Phoronix](https://www.phoronix.com/news/AMD-MOAT-AI-Porting-CUDA-Code), [AMD ROCm Blogs](https://rocm.blogs.amd.com/software-tools-optimization/moat-agent-ports/README.html)
