---
title: "SVT-AV2, prvý open source kodér AV2, je k dispozícii na skoré testovanie"
description: "Vyšla skorá verzia SVT-AV2 v0.1-rc2 pod hlavičkou AOMedia. Mieri na streaming, videohovory a statické obrázky, no zatiaľ jej chýba viacero funkcií."
cover: "/images/library/lib-creative-video-edit-2/cover.webp"
coverAlt: "Študenti filmu strihajú na svojich pracoviskách"
coverCredit: "Foto: Faculty of Dramatic Arts in Belgrade / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Editing_Department_of_Faculty_of_Dramatic_Arts_in_Belgrade,_students_work_(1).jpg"
tags: [it-správy, tvorba videa, open source, videokodeky]
date: 2026-12-21 07:27
image: /articles/svt-av2-open-source-encoder/share-sk.jpg
---

Open source videokodér SVT-AV2 je v skorej podobe dostupný pre každého, kto ho chce vyskúšať, informoval v sobotu 19. decembra web Phoronix. Projekt nadväzuje na kodér SVT-AV1 a vyvíja sa ako oficiálny projekt aliancie Alliance for Open Media (AOMedia), medzi firmami za ním je aj Intel. Aktuálna verzia nesie označenie v0.1-rc2 a zdrojový kód je verejný v organizácii AOMediaCodec na GitHube.

AV2 je nástupcom AV1, bezlicenčného videoformátu, ktorý podporujú členovia AOMedia. Verzia 1.0 špecifikácie AV2 vyšla tento rok, v roku 2026. Vývoj SVT-AV2 sa podľa Phoronixu začal niekoľko mesiacov pred týmto prvým verejným vydaním.

## Čo kodér ponúka dnes

SVT-AV2 cieli na rovnako široké použitie ako jeho predchodca. Phoronix uvádza video na požiadanie, komunikáciu v reálnom čase, napríklad videohovory, živé vysielanie a statické obrázky. Súčasťou vydania je aj príkazový kodér `svtav2`, ktorý je najjednoduchšou cestou, ako kód vyskúšať na počítači alebo serveri.

Softvér má licenciu BSD-3-Clause-Clear. Ide o permisívnu licenciu, firmy môžu kodér zabudovať do vlastných produktov a služieb, aj komerčných, ak zachovajú licenčné upozornenia.

## Čo ešte chýba

Projekt je zjavne na začiatku. Phoronix vymenúva viacero funkcií, ktoré zatiaľ nie sú hotové:

- syntéza filmového zrna
- metadáta HDR
- signalizácia farebného popisu
- zmena rozlíšenia a škálovanie referencií
- prepínacie snímky (switch frames)
- bezstratové kódovanie
- segmentácia

Viaceré z nich sú dôležité pre ostrú prevádzku. Metadáta HDR a farebná signalizácia sú potrebné pre väčšinu dnešných streamingových katalógov a syntéza filmového zrna je jedným z nástrojov, ktorými kodéry šetria dátový tok pri zrnitom filmovom obraze. Kým nebudú hotové, SVT-AV2 slúži skôr ako testovacie prostredie a spôsob, ako začať merať nový formát, nie na distribúciu videa.

## Prečo na značke SVT záleží

Rodina SVT má za sebou výsledky. SVT-AV1 vznikol tiež ako projekt pod vedením Intelu, stal sa jedným z najrozšírenejších kodérov AV1 a dnes ho spravuje AOMedia. Je známy tým, že dobre škáluje na mnohých jadrách procesora, preto je obľúbený pri kódovaní na serveroch. Ak SVT-AV2 pôjde podobnou cestou, AV2 získa bezplatný kodér pripravený na produkciu už na začiatku svojej existencie, čo zvyčajne urýchľuje nástup formátu u streamingových služieb a nástrojov.

Zakladateľ Phoronixu Michael Larabel uvádza, že SVT-AV2 bude s pribúdajúcou zrelosťou merať v benchmarkoch, podobne ako roky sleduje výkon SVT-AV1. Tieto čísla prinesú prvý nezávislý pohľad na to, aký rýchly je kodér a ako si stojí v porovnaní s AV1.

## Čo to znamená pre vašu firmu

- Tímy, ktoré prevádzkujú videoplatformy, e-learning alebo videokonferencie, môžu už teraz bez licenčných nákladov začať pokusy s AV2 a pripraviť testovacie procesy skôr, než sa formát vo veľkom objaví v prehliadačoch a zariadeniach.
- Ostré nasadenie zatiaľ neplánujte. Už chýbajúce funkcie pre HDR a farby vylučujú väčšinu komerčných katalógov.
- Pri každom novom kodeku je hlavnou otázkou cena kódovania. Sledujte pripravované merania, pretože úspora dát pri AV2 sa oplatí, iba ak čas kódovania a náklady na hardvér zostanú prijateľné.
- Permisívna licencia BSD zjednodušuje právnu kontrolu, ak by ste kodér neskôr chceli dodávať v produkte.

Zdroj: [Phoronix](https://www.phoronix.com/news/SVT-AV2-Available), [SVT-AV2 na GitHube](https://github.com/AOMediaCodec/SVT-AV2)
