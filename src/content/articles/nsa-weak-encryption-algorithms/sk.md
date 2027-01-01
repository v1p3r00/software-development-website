---
title: "Úrady USA určili najohrozenejšie šifrovacie algoritmy po objavoch laboratórií AI"
description: "Najskôr treba riešiť DSA, staré skupiny Diffie-Hellman a párovaciu kryptografiu. NIST zároveň urýchľuje odchod od P-256 a Ed25519."
cover: "/images/library/lib-us-capitol/cover.webp"
coverAlt: "Kapitol Spojených štátov vo Washingtone za súmraku"
coverCredit: "Foto: Martin Falbisoner / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Capitol_at_Dusk.JPG"
tags: [it-správy, security]
date: 2027-01-01 07:48
image: /articles/nsa-weak-encryption-algorithms/share-sk.jpg
---

Päť amerických úradov zverejnilo 30. decembra 2026 zoznam šifrovacích metód, ktoré najviac ohrozujú nedávne matematické objavy amerických laboratórií AI. Spoločné vyhlásenie vydali NSA, CISA, NIST, úrad riaditeľa národných spravodajských služieb a úrad národného kybernetického riaditeľa. NIST v ten istý deň sprísnil harmonogram vyraďovania rozšírených algoritmov.

Úrady samotné objavy nezverejnili a neopísali ani praktický útok. Spoločné vyhlásenie z 2. decembra uvádzalo, že nálezy nepredstavujú okamžitú a rozsiahlu hrozbu. Podľa portálu The Hacker News sa toto hodnotenie nezmenilo.

## Tri skupiny, ktoré treba riešiť najskôr

Podľa vyhlásenia treba tieto metódy okamžite nahradiť schválenými:

- **DSA,** starý algoritmus digitálneho podpisu, ktorý NIST nepovoľoval už predtým
- **zastarané skupiny Diffie-Hellman,** napríklad skupiny IKE 22, 23 a 24, ktoré sa vyskytujú v starších nastaveniach VPN
- **párovacia kryptografia na eliptických krivkách,** ktorú používajú niektoré špeciálne podpisové a identifikačné systémy

## Zrýchliť treba aj pri bežných krivkách

Druhá skupina je oveľa rozšírenejšia. Patrí do nej kryptografia na eliptických krivkách nad prvočíselným poľom okrem P-384 a P-521. Príkladom je P-256, ktorú používa veľa webových certifikátov, a Ed25519, obľúbená voľba pri kľúčoch SSH.

Vyhlásenie aj tu žiada rýchly prechod, tieto krivky však nezaraďuje do najnaliehavejšej skupiny. Je to dôležitý rozdiel, pretože titulky môžu vyvolať dojem, že je prelomené celé šifrovanie na eliptických krivkách.

## Nový harmonogram NIST

NIST aktualizoval svoju stránku o prechode 30. decembra. Hlavné termíny sú:

- **Teraz:** krivky menšie ako 384 bitov vrátane P-256 a Ed25519 sú označené ako zastarané a NIST odporúča prejsť na iné. Klasický Diffie-Hellman so staršími typmi parametrov už povolený nie je.
- **Po 31. decembri 2027:** menšie krivky budú zakázané. Overovanie existujúcich podpisov a otváranie už chránených dát zostáva povolené.
- **Po 31. decembri 2028:** za zastarané sa budú považovať aj RSA a väčšie krivky, napríklad P-384.
- **Po 31. decembri 2032:** algoritmy s verejným kľúčom, ktoré by mohol prelomiť kvantový počítač, majú byť podľa plánu všeobecne zakázané.

Pravidlá sú záväzné pre federálne systémy USA. NIST však nasledujú mnohé firmy a výrobcovia softvéru aj inde, takže termíny ovplyvnia aj produkty predávané v Európe.

## Čo ich má nahradiť

NIST odporúča vlastné postkvantové štandardy. Na dohodnutie kľúčov slúži ML-KEM, na digitálne podpisy ML-DSA alebo SLH-DSA. Inštitút uvádza, že bezpečnosti týchto štandardov naďalej dôveruje.

Stránka NIST sa venuje algoritmom s verejným kľúčom. Nepíše o symetrickom šifrovaní, napríklad AES, ktoré chráni uložené súbory a po dohodnutí kľúčov aj obsah spojenia.

Vyhlásenie vydalo aj britské centrum kybernetickej bezpečnosti NCSC. Jeho šéf Richard Horne hovorí, že americká aktualizácia nemení pohľad na postkvantový prechod. Britské systémy s vysokou hodnotou a kritické systémy majú na prioritné kroky čas do 1. januára 2031.

## Čo to znamená pre vašu firmu

Väčšina malých firiem si algoritmy nevyberá sama. Rozhoduje o nich prehliadač, hosting, VPN a cloudové služby. Vašou úlohou je nájsť miesta, kde zostali staré nastavenia.

- **Začnite pri VPN.** Opýtajte sa správcu, či sú povolené skupiny IKE 22, 23 alebo 24, a nechajte ich vypnúť.
- **Hľadajte kľúče DSA.** Staré servery SSH, sieťové zariadenia a podpisové nástroje ich ešte môžu prijímať.
- **Spíšte certifikáty a kľúče.** Poznačte si, kde používate P-256, Ed25519 a RSA, kto ich vydal a kedy im končí platnosť.
- **Pýtajte si termíny od dodávateľov.** Poskytovateľ hostingu, platieb a záloh by mal vedieť, odkedy bude podporovať ML-KEM a ML-DSA.
- **Nemeňte všetko narýchlo.** P-256 a Ed25519 majú prechodné obdobie. V živom e-shope alebo prihlasovaní meňte nastavenia až po teste, lebo staršie zariadenia sa nemusia pripojiť.

Udržiavajte aj aktuálny softvér. Podpora nových algoritmov väčšinou prichádza s bežnými aktualizáciami prehliadačov, operačných systémov a serverov. Vlastný šifrovací kód na tento účel nepíšte.

Zdroj: [NSA joint statement](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4687735/usg-follow-up-joint-statement-on-post-quantum-cryptography/), [NIST](https://csrc.nist.gov/projects/crypto-transitions), [The Hacker News](https://thehackernews.com/2026/12/nsa-cisa-urge-immediate-action-on-3.html)
