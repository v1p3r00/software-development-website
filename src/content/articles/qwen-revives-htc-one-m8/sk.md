---
title: "Lokálny AI agent Qwen4 oživil HTC One M8, ktorý sa roky zasekával pri štarte, tvrdí používateľ Redditu"
description: "Používateľ Redditu uvádza, že lokálne spustený model Qwen4-35B-A3B ako agent opravil softvérovo zničený HTC One M8 a obnovil jeho Wi-Fi."
cover: "/images/library/lib-mobile-smartphones/cover.webp"
coverAlt: "Päť smartfónov vedľa seba"
coverCredit: "Foto: Kskhh / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:5_different_Smartphones.jpg"
tags: [it-správy, umelá inteligencia, android, lokálne llm]
date: 2026-12-13 07:15
image: /articles/qwen-revives-htc-one-m8/share-sk.jpg
---

Používateľ Redditu tvrdí, že lokálne spustený model umelej inteligencie oživil 12 rokov starý smartfón HTC One M8, ktorý sa roky zasekával v nekonečnom reštarte. O príspevku z komunity r/LocalLLM v sobotu informoval web Wccftech. Podľa neho väčšinu opravy urobila necenzurovaná verzia modelu Qwen4-35B-A3B v úlohe agenta, zatiaľ čo úlohou majiteľa bolo hlavne stláčať kombinácie tlačidiel.

Ide o osobnú skúsenosť zdieľanú na Reddite. Nezávisle overená nie je a správa neuvádza presné príkazy ani použité nástroje na flashovanie.

## Telefón nefunkčný od roku 2015

Podľa Wccftech sa HTC One M8 od roku 2015 zasekával v slučke reštartov s Androidom 5. Používateľ s prezývkou u/motsanity vysvetľuje, že novší ROM bol nahratý na zastaraný firmvér. Výsledkom bol softvérovo zablokovaný telefón, ktorý sa neustále reštartoval a nefungovalo v ňom Wi-Fi.

Oživenie takého zariadenia zvyčajne znamená hľadať staré programy na flashovanie, k nim pasujúce súbory firmvéru a návody na fórach, ktoré už nemusia byť dostupné. Namiesto ručnej práce sa celý problém dostal do rúk AI agenta.

## Aký model a hardvér pracoval

Prvý pokus prebehol s modelom DeepSeek Flash. Podľa príspevku odmietol sťahovať externé utility a platené softvérové nástroje.

Ďalším krokom bol prechod na necenzurovanú verziu modelu Qwen4-35B-A3B s architektúrou Mixture-of-Experts, kvantovanú na Q4. Model bežal na Polystrata spolu s agentovým prostredím Hermes Agent. Počítač mal dve grafické karty RTX 5060 a 64 GB systémovej pamäte. Wccftech uvádza rýchlosť 75 až 105 tokenov za sekundu pri kontextovom okne 500 tisíc tokenov a spotrebe zhruba 45 GB pamäte.

Model dostal celý kontext hardvérového problému a pokyn, aby si vytvoril vlastné nástroje, ak vhodné neexistujú. Systémový prompt obsahoval aj pravidlo, aby model neznáme fakty overoval na internete a nevymýšľal si postupy.

## Výsledok

Firmvér telefónu sa podarilo aktualizovať z verzie pre Android 4.4.4 na najvyššie vydanie podporované pre M8 a Wi-Fi opäť funguje. Úloha majiteľa spočívala hlavne v tom, aby telefón v správnej chvíli prepol do režimu obnovy. „95 % času robí prácu on, ja len niekedy prepnem do režimu obnovy, niekedy to urobí aj qwen4,“ píše používateľ o AI agentovi.

Wccftech dodáva, že podobné lokálne modely bežia aj na starších kartách. RTX 3060 podľa webu po istom ladení dosiahne asi 77 tokenov za sekundu. Lokálne jazykové modely by tak podľa Wccftech mohli pomôcť udržať desať rokov staré zariadenia použiteľné ako záložné.

## Čo to znamená pre vašu firmu

Ide o ojedinelú skúsenosť, ukazuje však, kam sa posunuli lokálne modely bežiace na spotrebiteľských grafických kartách. Dokážu s pomocou nástrojov naplánovať a vykonať viacstupňové technické úlohy bez toho, aby dáta odchádzali do cloudovej služby.

- Lokálne modely môžu pomôcť pri opravách, diagnostike a práci so staršími systémami, kde dáta musia zostať vo firme. Najprv ich skúšajte na nekritických úlohách.
- Agent, ktorý môže sťahovať nástroje a spúšťať príkazy na pripojenom zariadení, má v rukách skutočnú moc. Spúšťajte ho v izolovanom prostredí bez prístupu k produkčným systémom a citlivým prihlasovacím údajom.
- Pravidlo zo systémového promptu sa oplatí prevziať. Pokyn overovať fakty namiesto hádania lacno znižuje počet vymyslených krokov, príkazy zapisujúce do zariadenia by však mal stále skontrolovať človek.
- Odstránenie ochranných obmedzení modelu, ako pri necenzurovanej verzii, odstraňuje aj ochranu pred škodlivými krokmi. Zvážte to skôr, než takýto model nasadíte v práci.

Zdroj: [Wccftech](https://wccftech.com/htc-one-m8-android-5-bootloop-revived-qwen4-35b-a3b/)
