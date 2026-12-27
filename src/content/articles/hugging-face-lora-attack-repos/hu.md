---
title: "Több mint 40 Hugging Face-tárolóban teszteltek támadást AI-rendszerek ellen a JFrog szerint"
description: "A fájlok LoRA-modellnek látszottak, de az őket betöltő szervereket fürkészték. A jelek a fal.ai felé mutatnak, sikeres betörést viszont nem igazoltak."
cover: "/images/library/lib-ai-gpu-2/cover.webp"
coverAlt: "Kábelekkel összekötött GPU-s számítási csomópontok"
coverCredit: "Fotó: ChrisDag / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Tesla_NVIDIA_GPU_cluster_(3707257190).jpg"
tags: [it-hírek, ai, security, hugging-face]
date: 2026-12-27 07:20
image: /articles/hugging-face-lora-attack-repos/share-hu.jpg
---

A JFrog biztonsági cég több mint 40 olyan tárolót talált a Hugging Face oldalán, amelyek szerinte AI-rendszerek elleni támadások kipróbálására szolgáltak. Az Ofri Ouzan által jegyzett, december 23-i kutatás olyan fájlokat ír le, amelyek kis kiegészítő modellnek látszottak. Valójában azokat a szervereket vizsgálták, amelyek letöltik és feldolgozzák őket. Azt a JFrog nem tudja megerősíteni, hogy bárkit sikerült volna feltörni.

## Két fiók, egyetlen nap

Az anyagot december 20-án két fiók tette közzé. A reyaelora7976 aznap jött létre, és nagyjából 40 modelltárolót töltött fel. Az introvoyz041 fiók 2023. július 30. óta létezik, körülbelül 65 követője volt, és korábban sok, ettől független gépi tanulási anyagot osztott meg.

A JFrog közös adatgyűjtő cím, azonos modellleírás és egyező kampányjelölések alapján köti össze őket. Két leírás 164 másodperc különbséggel jelent meg. A kutatók nem tudják, hogy ugyanaz kezeli-e mindkét fiókot, vagy a régebbit feltörték.

## Mit próbáltak a fájlok

A tárolók LoRA-modelleket utánoztak. A LoRA elterjedt módszer arra, hogy egy nagy AI-modellt egy kis kiegészítő fájllal alakíts át, például adott stílust adj egy képgenerátornak. Sok online szolgáltatásnál megadhatsz egy ilyen fájlt a Hugging Face-ről, és a szolgáltatás a saját szerverén tölti be.

A JFrog szerint a tesztek erre a betöltési lépésre irányultak. A készletben voltak:

- a Python pickle formátumát használó fájlok, amelyek megnyitáskor kódot futtathatnak, és a környezet beállításait meg felhőadatokat gyűjtöttek volna
- próbák, amelyek belső szolgáltatások, valamint az AWS és a Google Cloud metaadatcímei felé irányították volna a szervert
- sérült SafeTensors-fájlok, amelyekkel az ellenőrzés szigorát lehet kipróbálni
- szövegmezők, amelyek a későbbi feldolgozásba csempésztek volna tartalmat

Az egyik tároló előzményeiben ártalmatlan és kártékony fájlváltozatok követték egymást. A JFrog szerint ezzel azt próbálhatták ki, hogy a biztonsági ellenőrzés után, de még a betöltés előtt kicserélhető-e egy fájl.

## Valószínűleg a fal.ai volt a célpont

Több jel a fal.ai LoRA-feldolgozó rendszerére utal. A fal.ai AI-modellek futtatására szolgáló platform. Ez a kutatók értékelése, sikeres támadást nem igazoltak. A fájlokból annyi látszik, hogy adatot akartak gyűjteni, és belső szolgáltatásokat próbáltak elérni.

A művelet célja sem ismert. Sem a JFrog bejegyzése, sem a The Hacker News cikke nem írja, hogy reagált-e a fal.ai vagy a Hugging Face, és azt sem, hogy eltávolították-e a tárolókat.

## Mit jelent ez a vállalkozásodnak

Ha csak kész, online AI-eszközt használsz, nincs teendőd. Ha viszont a céged olyan szolgáltatást futtat, amely a felhasználók által választott modelleket tölt be, minden ilyen fájlt kezelj megbízhatatlan kódként.

Pickle helyett SafeTensors formátumot fogadj el, és a tartalmat is ellenőrizd, mert a kiterjesztés semmit sem bizonyít. A modelleket elszigetelt környezetben töltsd be, ahol nincsenek jelszavak a beállításokban, és ahonnan sem a felhő metaadatai, sem a belső rendszerek nem érhetők el. Rögzítsd a modell pontos verzióját, és ugyanazt a példányt ellenőrizd, amelyet betöltesz. A régi, követőkkel rendelkező fiók sem garancia.

Ha saját projekthez töltesz le modellt, a munkahelyi gépeden is tartsd be ezeket. A mentett hozzáférési kulcsok ott gyakran könnyen elérhetők.

Források: [JFrog](https://research.jfrog.com/post/hf-commit-history-exposed-an-attackers-ai-infrastructure-testing-lab/), [The Hacker News](https://thehackernews.com/2026/12/researchers-uncover-40-hugging-face.html)
