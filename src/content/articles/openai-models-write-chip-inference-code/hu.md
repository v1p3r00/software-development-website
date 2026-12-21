---
title: "Az OpenAI modelljei számukra ismeretlen Etched-chipekre írtak inferenciakódot, egy kernel elérte a plafon 97 százalékát"
description: "A tanítóadatokban nem szereplő dokumentáció alapján az OpenAI modelljei 28, illetve 30 óra alatt építettek és hangoltak kerneleket az Etched hardverére."
cover: "/images/library/lib-ai-gpu-2/cover.webp"
coverAlt: "Kábelekkel összekötött GPU-s számítási csomópontok"
coverCredit: "Fotó: ChrisDag / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Tesla_NVIDIA_GPU_cluster_(3707257190).jpg"
tags: [it-hírek, ai, chipek]
date: 2026-12-21 07:34
image: /articles/openai-models-write-chip-inference-code/share-hu.jpg
---

Az OpenAI szerint AI-modelljei megírták és optimalizálták az Etched nevű startup chipjeire szánt inferenciaszoftvert, olyan műszaki dokumentáció alapján, amely nem szerepelt a tanítóadataikban. A cég december 18-i bejegyzésében azt írta, hogy a Kimi K3 nyelvi modellhez készült egyik kernel 28 óra munka után elérte a becsült teljesítményplafon 97 százalékát. Az eredményekről december 20-án a The Decoder is beszámolt.

## Mit csináltak a modellek

Az Etched egy Sohu nevű, célfeladatra tervezett chipet fejleszt, amely a The Decoder magyarázata szerint az általános célú Nvidia GPU-kkal szemben csak transzformer modelleket futtat, például a GPT-t vagy a Kimi K3-at. Mivel a hardver új, alig létezik hozzá kód, így a modellek nem támaszkodhattak arra, amit a tanítás során megtanultak.

Az OpenAI szerint a modellek megkapták az Etched programozási modelljének és architektúrájának dokumentációját. Ebből numerikusan pontos Gated MLA kernelt írtak a Kimi K3-hoz, és 28 óra alatt a roofline 97 százalékáig optimalizálták. A roofline a chip számítási teljesítménye és memória-sávszélessége által szabott határ, vagyis a szám azt mutatja, mennyire került közel a kód ahhoz, amire a hardver képes. A kimenet koszinusz-hasonlósága a referenciával 0,999 fölött volt.

Az OpenAI további három eredményt közölt:

- Kimi K3 2.8T prefill: egy szakértő mérnökök és AI-ügynökök által már közösen hangolt kódból kiindulva a modellek 30 óra alatt 14,21 százalékkal növelték a chipenkénti prefill-áteresztőképességet, szintén 0,999 feletti koszinusz-hasonlósággal.
- DeepSeek-V3.1 671B dekódolás: egy párhuzamos kérésnél 27, 16 kérésnél 49, 256 kérésnél 116 százalékos gyorsulás, legfeljebb 0,015-ös KL-divergenciával.
- Kimi KDA dekódolás: 8-as párhuzamosságnál 21,25 százalékos javulás a mérnökök által optimalizált alapváltozathoz képest.

Az OpenAI a bejegyzésben nem nevezte meg, pontosan mely modelljeit használta, és az Etched-chip típusát sem. „Modelljeink sokkal gyorsabban tudnak szoftvert fejleszteni az újonnan támogatott modellekhez, mint a mérnökök egyedül”, írta a cég.

## Vita az önfejlesztésről

A The Decoder a munkát annak a visszacsatolási huroknak a példájaként mutatta be, amelyre az Anthropic is figyelmeztetett: az AI-rendszerek magát az AI fejlesztését gyorsítják. A gyorsabb és olcsóbb inferencia több kimenetet jelent ugyanabból a hardverből, az új chipekhez gyorsan alkalmazkodó szoftver pedig csökkenti az Nvidiától való elszakadás költségét.

A portál megjegyezte, hogy az Anthropic korlátozza, mire használhatják a külső felhasználók a modelljeit ilyen feladatoknál. A vita ezen a héten erősödött fel, miután az Anthropic bejelentette, hogy következő Opus modellje nem segít az LLM-ek előtanítási kutatásában. Az OpenAI bejegyzése ellenkező hangot üt meg, és termékerősségként mutatja be a gyors kernelírást. Ez a cég korábbi, AMD-hardverre irányuló chipoptimalizálási munkáját követi, amelyről a The Decoder novemberben írt.

## Mi következik

Az eredmények az OpenAI-tól és az Etchedtől származnak, független ellenőrzésük még nem történt meg. A bejegyzés nem közöl dátumot arra, mikor kaphatnak az ügyfelek hasonló eszközöket. A valódi hatás attól függ, hogyan teljesít az Etched hardvere éles környezetben, valódi ügyfélterheléssel.

## Mit jelent ez a vállalkozásodnak

A szoftvertámogatás az egyik fő oka annak, hogy a cégek kitartanak az Nvidia mellett. Ha az AI-modellek napok alatt át tudják ültetni és hangolni az inferenciakódot új chipekre, könnyebb lesz alternatívákra váltani, legyen szó az Etchedről, az AMD-ről vagy saját gyorsítókról. Az AI-kapacitást bérlő cégeknek ez idővel nagyobb választékot és olcsóbb inferenciát hozhat, de érdemes független mérésekre várni, mielőtt ezekre a számokra építenek.

Forrás: [OpenAI](https://openai.com/index/faster-inference-with-etched/), [The Decoder](https://the-decoder.com/openai-shows-the-ai-self-optimization-potential-anthropic-warned-about/)
