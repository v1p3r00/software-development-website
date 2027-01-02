---
title: "Microsoft ukazuje TRELLIS.3, model, ktorý z obrázka vytvorí podrobný 3D tvar"
description: "Výskumný model vytvára, upravuje aj rozširuje 3D objekty. Kód je verejný pod licenciou MIT, natrénované váhy však ešte čakajú na schválenie."
cover: "/images/library/lib-creative-3d-render/cover.webp"
coverAlt: "Inžinier pracuje na 3D modeli pri počítači"
coverCredit: "Foto: Digitalboyare / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Engineer_working_on_a_3d-model.jpg"
tags: [it-správy, creative-tools, 3d-graphics]
date: 2027-01-02 07:23
image: /articles/microsoft-trellis-3-image-to-3d/share-sk.jpg
---

Microsoft Research predstavil TRELLIS.3, model AI, ktorý z obrázkov alebo textu vytvára 3D tvary a dokáže aj upravovať a rozširovať tie existujúce. Štúdia vyšla na arXive 30. decembra 2026 a kód je na GitHube. Jednoducho stiahnuť a spustiť sa zatiaľ nedá, pretože natrénované váhy modelu nie sú zverejnené.

Na projekte sa podieľajú aj výskumníci z univerzity Čching-chua a z Čínskej univerzity vedy a techniky. Názov štúdie v preklade znie približne Jednotný model na tvorbu 3D pre éru agentov.

## Jeden model na viac úloh

Mnohé 3D generátory urobia z obrázka hotový objekt v jednom kroku. Ak je niektorý detail zlý, zvyčajne musíte začať odznova. TRELLIS.3 delí prácu na menšie kroky a na všetky používa ten istý model:

- vytvorenie celého objektu
- úprava vybranej oblasti
- výroba samostatnej časti
- spresnenie detailov
- rozšírenie scény

Autori chcú, aby človek alebo agent AI tieto kroky voľne kombinoval. Agent by napríklad mohol vytvoriť základ sochy, pridať samostatnú časť a potom spresniť iba tvár. Ide o náš príklad, ktorý má myšlienku priblížiť.

## Čo je vnútri

Model má 3,88 miliardy parametrov. Mnohé podobné systémy najprv stlačia 3D tvar do skrytej podoby a generujú až tú. TRELLIS.3 tento krok vynecháva a pracuje priamo s povrchom v mriežke malých kociek, takzvaných voxelov.

Na pochopenie vstupu využíva dva existujúce modely, Qwen3-VL a DINOv3. Podľa stránky s kódom prijme najviac osem referenčných obrázkov, textový opis alebo oboje.

Stránka projektu ukazuje 210 príkladov, z ktorých každý vznikol z jediného obrázka v rozlíšení 2048³, a jednu ukážku v rozlíšení 4096³. Verejný kód ponúka 512³, 1024³ a 2048³. Autori tvrdia, že pri prevode obrázka na 3D dosahujú vyššiu kvalitu ako staršie metódy vrátane TRELLIS.2. Zatiaľ ide o ich vlastné porovnanie.

## Čo môžete použiť dnes

Kód má licenciu MIT, ktorá patrí k najvoľnejším. Dôležité sú tri obmedzenia:

- **Chýbajú váhy.** Ich vydanie podľa GitHubu podlieha schváleniu. Bez nich kód nemá čím generovať.
- **Kód obsahuje iba tvorbu tvarov.** Kód na trénovanie je stále v zozname úloh.
- **Niektoré časti majú vlastnú licenciu.** Otvorené váhy modelu RMBG-2.0, ktorý odstraňuje pozadie, sú len na nekomerčné použitie.

Stránka projektu dodáva, že TRELLIS.3 „je čisto výskumný projekt“ a materiály na nej nie sú určené na komerčné využitie. Licenciu MIT preto čítajte spolu s týmto upozornením.

## Aký počítač treba

Návod vyžaduje Linux, Python 3.12 a grafickú kartu NVIDIA s podporou číselného formátu BF16. Ani stránka projektu, ani GitHub neuvádzajú, koľko grafickej pamäte treba a ako dlho trvá vytvorenie jedného objektu. Ak by ste kartu kupovali kvôli TRELLIS.3, počkajte na tieto údaje.

## Čo to znamená pre vašu firmu

Pre herné štúdiá, e-shopy a dizajnérov je najzaujímavejšia úprava vybranej časti. Nástroj, ktorý zmení iba to, čo označíte, ušetrí viac času ako ten, ktorý vždy začína odznova. TRELLIS.3 sa zatiaľ oplatí sledovať, službu na ňom ešte nestavajte.

Skôr ako použijete akýkoľvek 3D generátor na komerčnú prácu, overte si štyri veci:

- licenciu kódu, váh aj každého pomocného modelu
- či máte práva na vstupný obrázok
- či je sieť modelu dosť čistá pre váš herný engine, e-shop alebo tlačiareň
- či dostanete iba tvar, alebo aj farby a materiály

Pri 3D tlači vždy skontrolujte v sliceri hrúbku stien a diery v modeli. Tvar, ktorý na obrazovke vyzerá dobre, sa ešte nemusí dať vytlačiť.

Zdroj: [Microsoft TRELLIS.3](https://microsoft.github.io/TRELLIS.3/), [GitHub](https://github.com/microsoft/TRELLIS.3), [arXiv](https://arxiv.org/abs/2612.49085)
