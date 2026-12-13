---
title: "Ledger vyzýva používateľov Taproot, aby presunuli bitcoiny pre chybu v podpisovaní"
description: "Skreslenie náhodných čísel v SDK od Ledgeru môže po mnohých podpisoch prezradiť súkromný kľúč. Dotknuté účty Taproot majú presunúť prostriedky."
cover: "/images/library/lib-crypto-2/cover.webp"
coverAlt: "Medailón bitcoinu vkladaný do peňaženky"
coverCredit: "Foto: CryptoWallet.com Images / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Bitcoin_Medallion_in_Wallet.jpg"
tags: [it-správy, bezpečnosť, krypto, hardvérové peňaženky]
date: 2026-12-13 07:48
image: /articles/ledger-taproot-signing-flaw/share-sk.jpg
---

Výrobca hardvérových peňaženiek Ledger v piatok vyzval časť používateľov, aby presunuli svoje kryptomeny. Potvrdil totiž chybu, vďaka ktorej môže útočník vypočítať súkromný kľúč, ak ním bolo podpísaných dosť transakcií. Týka sa to účtov Bitcoin Taproot, z ktorých sa posielali prostriedky aplikáciou Ledger Bitcoin staršou ako 2.6.0, a siedmich ďalších aplikácií: Kaspa, Qtum, Acre, Babylon Vault, Core, Hashi a Solar.

Podľa firmy nie sú dotknuté frázy na obnovenie a chyba nie je v hardvérovom generátore náhodných čísel čipu Secure Element.

## Čo sa pokazilo

Príčinou je API na náhodné čísla v zdieľanom SDK od Ledgeru. Pri prevode náhodného výstupu Secure Elementu do rozsahu potrebného na podpis ho SDK rozdeľovalo nerovnomerne. Ledger podľa The Hacker News uvádza, že „skreslenie je malé, no pri dostatku podpisov rovnakým kľúčom sa dá zneužiť na jeho obnovenie“. Koľko podpisov treba, firma nespresnila.

Galaxy Research odhaduje, že kľúč sa javí ako odhalený asi po 55 podpísaných vstupoch z jednej adresy. Podľa Cointelegraphu našla Galaxy približne 52 000 adries Taproot s 1 211 BTC, ktoré podpísali aspoň toľko vstupov. Výskumníci dodávajú, že problém je „takmer určite“ špecifický pre aplikáciu Ledger Bitcoin, nie pre samotný Bitcoin.

Natívny SegWit (bc1q), vnorený SegWit, legacy účty a účty Taproot, ktoré bitcoiny iba prijímali, ohrozené nie sú.

## Podozrivé výbery a tichá novembrová oprava

Čísla o možnom zneužití sa stále menia. Predbežný údaj Ledgeru hovorí o zhruba 1 BTC v transakciách „zodpovedajúcich možnému zneužitiu“. Galaxy Research napočítala 25 výberov za 5,67 BTC, v ten istý deň skôr to bolo 22 výberov a 1,1 BTC. Firma Bitquery zistila 22 vyprázdnených adries Taproot s 1,19 BTC za desať dní pred varovaním. The Hacker News upozorňuje, že metódy sa líšia, čísla sa môžu prekrývať a blockchain sám osebe krádež nedokazuje.

Pozornosť pritiahlo začiatkom týždňa varovanie Roberta Clarka zo spoločnosti Satflow na sieti X. Podľa The Hacker News išlo o reakciu na prípady ľudí, ktorým sa vyprázdnili účty Taproot. Ledger chybu potvrdil asi o 11 hodín neskôr.

Samotná oprava je staršia. Zmenu kódu, ktorá pri podpisovaní Taproot pridáva ďalšiu náhodnosť podľa BIP-340, verejne navrhli na GitHube 8. októbra a začlenili 19. októbra. Dostala sa do verzie 2.6.0 s dátumom 12. novembra, ktorej zoznam zmien ju nespomína. Ledger pre Cointelegraph uvádza, že išlo o „všeobecné bezpečnostné posilnenie, nie reakciu na akékoľvek možné zneužitie“. Kedy sa o slabine dozvedel a či bude odškodňovať, firma nepovedala.

## Čo majú používatelia urobiť

- Účty Taproot na Nano S Plus, Nano X, Nano Gen5, Flex alebo Stax so starou aplikáciou: aktualizovať na Bitcoin app 2.6.0 v Ledger Wallet (v prípade potreby najprv Ledger OS) a potom presunúť prostriedky. Ledger odporúča novú frázu na obnovenie, minimálne však iný účet alebo adresu bc1q. Ďalšia adresa v tom istom účte Taproot nestačí.
- Majitelia Nano S: presunúť prostriedky na natívny SegWit (bc1q) s poplatkom na rýchle potvrdenie a na starom účte už Taproot nepoužívať.
- Ordinals, inscriptions a Runes: presunúť ich ako prvé do peňaženky s novou frázou, ktorá ich podporuje.
- Používatelia siedmich ďalších aplikácií: nainštalovať aktualizáciu Ledger OS, preinštalovať aplikácie a z často používaných adries presunúť prostriedky na nový účet.

Samotná aktualizácia nechráni adresu, ktorá už podpisovala, pretože staršie podpisy sú verejné.

## Čo to znamená pre vašu firmu

Firmy, ktoré držia bitcoiny na účtoch Ledger Taproot, by mali hneď skontrolovať históriu podpisov a presunúť prostriedky z adries, z ktorých sa posielalo opakovane. Aktualizácia je len prvý krok. Každú cieľovú adresu treba overiť na displeji zariadenia. Ledger podľa vlastných slov nikdy neposiela priame správy ani odkazy na aktualizácie a nežiada 24-slovnú frázu, takže každá takáto správa je phishing. Prípad tiež ukazuje, že zoznam zmien nemusí prezradiť bezpečnostnú opravu, preto je dobré sledovať bezpečnostné kanály výrobcu priamo.

Zdroj: [The Hacker News](https://thehackernews.com/2026/12/ledger-urges-affected-users-to-move.html), [Cointelegraph](https://cointelegraph.com/news/ledger-bitcoin-taproot-flaw-patched-november)
