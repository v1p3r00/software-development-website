---
title: "Berkeleyský FreeToken spúšťa AI model so 753 miliardami parametrov na jednej GPU"
description: "Open source systém FreeToken od výskumníkov z UC Berkeley uvádza 14,9 tokenu/s pre 753B GLM-5.2 na jednej RTX PRO 6000 a 39,3 tokenu/s na 8 GB notebookovej GPU."
cover: "/images/library/lib-ai-datacenter/cover.webp"
coverAlt: "Ulička medzi serverovými rackmi v dátovom centre"
coverCredit: "Foto: BalticServers.com / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:BalticServers_data_center.jpg"
tags: [it-správy, ai, open source, llm]
date: 2026-12-19 07:19
image: /articles/berkeley-freetoken-753b-single-gpu/share-sk.jpg
---

Výskumný tím pod vedením UC Berkeley zverejnil FreeToken, open source nástroj, ktorý spúšťa veľmi veľké jazykové modely typu Mixture-of-Experts (MoE) na jednej spotrebiteľskej alebo pracovnej grafickej karte. Podľa štúdie a meraní projektu systém obsluhuje model GLM-5.2 so 753 miliardami parametrov na jednej karte NVIDIA RTX PRO 6000 rýchlosťou 14,9 tokenu za sekundu a 35-miliardový MoE model rýchlosťou 39,3 tokenu za sekundu na notebooku s 8 GB RTX 4060. Na výsledky upozornil 18. decembra 2026 web Wccftech. Samotný projekt je však verejný už od leta, MarkTechPost ho predstavil 23. augusta.

## Ako to funguje

Modely MoE obsahujú veľa takzvaných expertov, teda podsietí, z ktorých je pri každom tokene aktívna len malá časť. GLM-5.2 má celkovo 753 miliárd parametrov a približne 40 miliárd aktívnych. Na obmedzenom hardvéri sa takéto modely bežne spúšťajú so statickým presúvaním vrstiev: časť vrstiev zostáva na GPU, zvyšok v systémovej pamäti. FreeToken namiesto toho chápe GPU, procesor, pamäť a zbernicu PCIe ako jednu koordinovanú platformu.

Základom je vykonávanie prispôsobené priepustnosti. Ak experti potrební pre daný krok nie sú vo videopamäti, plánovač podľa nameranej priepustnosti rozdelí prácu: časť váh skopíruje cez PCIe a zvyšok vypočíta priamo na procesore. Oba čiastkové výsledky sa presne spoja. MarkTechPost pripomína rozdiel: dvojkanálová pamäť DDR5 zvláda približne 80 až 90 GB/s, pamäť GPU 1 až 1,8 TB/s.

Súčasťou návrhu je spoločná vyrovnávacia pamäť pre expertov, ktorá vyraďuje najdlhšie nepoužité položky, ukladanie KV cache pri špeciálnych tokenoch, vďaka čomu sa pri upravenom prompte spracúva znova len nová časť, a možnosť bez reštartu prerozdeliť videopamäť medzi expertov a KV cache.

## Čísla

Výsledky, ktoré tím zverejnil a ktoré citujú oba weby:

- GLM-5.2 (753B, 40B aktívnych) na jednej RTX PRO 6000 s 96 GB VRAM: 14,9 tokenu/s, kým llama.cpp na rovnakej zostave 7,3 tokenu/s.
- DeepSeek-V4-Flash (284B) na RTX 5090: 22 až 25 tokenov/s.
- Qwen3.6-35B-A3B na RTX 5090: 77 až 83 tokenov/s.
- 35B MoE model vo formáte NVFP4 na notebooku s 8 GB RTX 4060: 39,3 tokenu/s.

V testoch bola rýchlosť dekódovania 1,5 až 2,3-násobkom najsilnejšej porovnávanej alternatívy spomedzi llama.cpp, Ollama a KTransformers. Čas do prvého tokenu v najhoršom prípade nepresiahol 44 sekúnd, kým llama.cpp potreboval 232 sekúnd, Ollama 179 a KTransformers 946. Pri rovnako veľkej vyrovnávacej pamäti FreeToken nenašiel potrebného experta v 16 percentách prípadov, KTransformers v 41 a llama.cpp v 62 percentách.

## Podmienky

Wccftech opisuje vykonávanie expertov ako presné na úrovni bitov, teda FreeToken nepridáva vlastné stratové skratky. To však neznamená plnú presnosť modelov. Viaceré merané behy používajú kompaktné formáty váh ako NVFP4 a MXFP4 a nástroj podporuje formáty MXFP4, NVFP4, FP8, BF16 a GGUF.

Druhou podmienkou je pamäť. Neaktívni experti musia byť niekde uložení a tým miestom je systémová RAM. Podľa MarkTechPost zaberajú samotní experti modelu DeepSeek-V4-Flash vo formáte FP4 zhruba 140 GB. Výsledok s modelom 753B navyše stojí na 96 GB karte, ktorej cenu Wccftech odhaduje na približne 16 000 dolárov. To je oveľa menej ako serverový rack za zhruba 300 000 dolárov, ktorý web uvádza pre porovnanie, no herný počítač to nie je.

## Dostupnosť

FreeToken má licenciu Apache 2.0 a na GitHube ho zverejňuje organizácia FlashML, stránka projektu je flashml.ai. Dodáva sa ako balík pre Python, nástroj pre príkazový riadok a desktopová aplikácia pre Windows a Linux a podporuje karty NVIDIA RTX radov 30, 40 a 50. Ponúka API kompatibilné s OpenAI aj Anthropic. Medzi autormi štúdie sú Kurt Keutzer, Song Han, Matei Zaharia a Ion Stoica.

## Čo to znamená pre vašu firmu

Lokálne spúšťanie veľkých modelov s otvorenými váhami je zaujímavé pre firmy, ktoré nemôžu posielať zdrojový kód ani údaje zákazníkov do cloudového API. FreeToken ukazuje, že jedna dobre vybavená pracovná stanica s veľkou pamäťou dokáže obsluhovať modely, na ktoré bol doteraz potrebný server s viacerými GPU, a to rýchlosťou použiteľnou na interaktívnu prácu. Tímy, ktoré už skúšajú llama.cpp alebo Ollama, ho môžu otestovať na vlastných úlohách, keďže používa rovnaké formáty API. Zverejnené čísla pochádzajú od autorov, preto sa pred nákupom hardvéru oplatí merať aj na vlastnej zostave.

Zdroj: [Wccftech](https://wccftech.com/uc-berkeley-freetoken-753b-single-gpu/), [MarkTechPost](https://www.marktechpost.com/2026/08/23/meet-freetoken-an-edge-native-moe-serving-engine-that-runs-753b-glm-5-2-on-a-single-workstation-gpu/), [FreeToken na GitHube](https://github.com/FlashML-org/FreeToken)
