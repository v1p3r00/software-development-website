---
title: "Microsoft varuje pred neopravenou chybou podpisovania SMB vo Windows"
description: "Chyba CVE-2026-126983 dovoľuje útočníkovi, ktorý zachytí prenos, falšovať podpísané správy SMB. Oprava pre Windows zatiaľ chýba, existujú tri dočasné riešenia."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Sieťové prepínače s prepojovacími káblami"
coverCredit: "Foto: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [it-správy, security, microsoft]
date: 2026-12-25 07:47
image: /articles/windows-smb-signing-flaw-unpatched/share-sk.jpg
---

Microsoft varuje pred chybou v zdieľaní súborov vo Windows, ktorá obchádza ochranu podpisovaním SMB a zatiaľ nemá opravu. Zraniteľnosť CVE-2026-126983 so skóre CVSS 7,4 sa týka Windows 11 vo verziách 23H2 až 26H2 a systémov Windows Server 2022 a 2025, napísal 24. decembra 2026 portál The Hacker News. Microsoft v upozornení ADV260003 ponúka tri dočasné riešenia.

## V čom je problém

Podpisovanie SMB má zaručiť, že súbory a príkazy na ceste medzi klientom a serverom nikto nezmení. Chyba sa týka podpisov algoritmom AES-GMAC, ktorý pre každú správu potrebuje jedinečnú jednorazovú hodnotu, takzvaný nonce.

Windows ju odvodzuje z identifikátora správy SMB. Keď sa k relácii cez SMB Multichannel pridá ďalšie spojenie, identifikátory začnú odznova, no podpisový kľúč zostane rovnaký. Rovnaký nonce sa tak použije dvakrát s tým istým kľúčom. Kto prenos odpočúva, získa dosť informácií o kľúči, aby falšoval podpisy až do konca relácie.

Útočník musí prenos zachytiť, účet na serveri však nepotrebuje. Môže čítať, meniť alebo mazať všetko, k čomu má prístup prihlásený používateľ. Microsoft považuje zneužitie za menej pravdepodobné a útoky nie sú známe, chyba je však už verejná.

## Tri dočasné riešenia

- **Povinné šifrovanie SMB.** Vynútené šifrovanie chráni pred falšovaním. Obe strany potrebujú aspoň SMB 3.0, staršie klienty preto stratia prístup k šifrovaným priečinkom.
- **Odstránenie AES-GMAC zo zoznamu podpisových algoritmov.** Spojenia potom použijú AES-CMAC. Vyžaduje to reštart a spomalí to veľké prenosy.
- **Vypnutie SMB Multichannel.** Na počítačoch s viacerými sieťovými adaptérmi zníži výkon.

Opatrnosť treba pri systémoch, ktoré používajú SMB cez RDMA. Tam je podporované iba šifrovanie. Druhá, samostatná chyba totiž môže na takom stroji pri inom podpisovom algoritme než AES-GMAC zhodiť Windows s chybou 0x27. Microsoft pre ňu chystá osobitnú opravu.

Ak nemôžete použiť ani jednu možnosť, obmedzte port TCP 445 na dôveryhodné časti siete. Odpočúvanie to sťaží, chybu to však neodstráni.

## Samba už opravu má

Slabina je podľa projektu Samba priamo v protokole SMB 3.1.1. Samba vyvíja otvorený súborový server pre Linux a úložné zariadenia a tvrdí, že dotknuté sú aj iné implementácie vrátane Windows. Chybu zverejnila 10. decembra a vo verziách 4.25.3, 4.24.10 a 4.23.14 ju vyriešila odstránením AES-GMAC. Zraniteľné sú všetky vydania od 4.15.0 až po tieto verzie. Aktualizácia Samby počítače s Windows neochráni.

## Čo bude ďalej

Microsoft uvádza, že na bezpečnostnej aktualizácii pracuje, termín však neoznámil. Po jej inštalácii majú správcovia posúdiť, či dočasné zmeny ešte potrebujú.

## Čo to znamená pre vašu firmu

Začnite inventúrou, ako odporúča Microsoft. Nájdite systémy, ktoré podpisujú cez AES-GMAC, a osobitne tie, ktoré používajú SMB cez RDMA. Ak máte moderné klienty, otestujte najprv povinné šifrovanie. Pozrite sa aj na zariadenia NAS, pretože na mnohých úložiskách beží Samba a opravu k nim dodáva výrobca.

Zdroj: [The Hacker News](https://thehackernews.com/2026/12/microsoft-warns-of-unpatched-smb-flaw.html)
