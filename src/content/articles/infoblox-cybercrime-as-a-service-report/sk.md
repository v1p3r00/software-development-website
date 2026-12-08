---
title: "Infoblox: takmer každá útočná schopnosť sa dá prenajať"
description: "Podľa správy za rok 2026 to znižuje zručnosti potrebné na útoky."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Sieťové káble zapojené do prepínača"
coverCredit: "Foto: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-správy, bezpečnosť, malvér]
date: 2026-07-31 16:15
---

Zločinci si dnes môžu kúpiť alebo prenajať takmer každý nástroj, ktorý potrebujú na kybernetický útok. Tvrdí to správa Infoblox 2026 Threat Landscape Report, o ktorej 31. júla 2026 písal Help Net Security. Podľa firmy Infoblox, ktorá predáva produkty na zabezpečenie DNS a sietí, tak môžu útočiť vo veľkom aj málo zruční aktéri.

Podľa Dr. Renee Burton (vedenie Infoblox Threat Intel) je kybernetická kriminalita čoraz efektívnejšia, automatizovanejšia a ťažšie sa zastavuje. Burton tiež uvádza, že kriminalitu poháňa umelá inteligencia a hranica medzi finančne motivovanými skupinami a štátnymi aktérmi sa zotiera.

## Trh so všetkým

Správa opisuje dodávateľský reťazec služieb, ktoré fungujú ako predplatné. Patria sem takzvané pig-butchering podvody, teda dlho budované investičné podvody, a trhoviská, ktoré ich podporujú, bankové trójske kone pre Android a infraštruktúra nelegálneho hazardu. Takzvaný neprestrelný hosting ignoruje hlásenia o zneužití a drží zločinecké stránky online. Rezidenčné proxy služby, často skryté v mobilných aplikáciách a vývojárskych súpravách, posielajú prevádzku útočníkov cez bežné domáce pripojenia.

Infoblox skúmal aj podvody postavené na cloudovej platforme DCloud: falošné kryptoburzy, phishingové stránky, nástroje na vyprázdňovanie peňaženiek, hazardné portály a podvodné investičné weby. Správa menuje aj skupinu TeamPCP, ktorá v roku 2026 kompromitovala bezpečnostné nástroje Trivy a KICS, knižnicu LiteLLM a Telnyx Python SDK.

## Čo to stojí obete

Niektoré čísla ukazujú, ako sa drobné triky sčítavajú. V jednom reťazci s bankovým trójskym koňom pre Android zločinci zbierali jednorazové heslá, odtlačky zariadení, kontakty a biometriu tváre, aby ukradli celé digitálne identity. Pri jednom podvode s falošnou CAPTCHA spustilo jediné kliknutie asi 60 drahých medzinárodných SMS, čo obeť stálo okolo 30 dolárov. Niektoré obete dostávali viac ako 140 notifikácií z prehliadača denne. Mnohé phishingové stránky boli online menej ako 24 hodín, takže je ťažké ich včas zablokovať.

## Zabudnuté DNS záznamy

Veľká časť správy sa venuje DNS. Keď firma vypne cloudovú službu, záznam CNAME, ktorý na ňu odkazoval, často zostane. Útočníci si potom môžu opustený zdroj zabrať, napríklad Azure Web App alebo stránku na GitHub Pages, a prevziať dôveryhodnú subdoménu na phishing alebo šírenie malvéru. V programe skorého prístupu služby Infoblox na správu vonkajšej útočnej plochy sa tretina nájdených visiacich CNAME záznamov dala prevziať ľahko alebo triviálne.

Správa opisuje aj maskovacie systémy a systémy na distribúciu prevádzky, ktoré skrývajú škodlivé stránky za dôveryhodné reklamné domény a reťazce presmerovaní. Phishingové stránky čoraz častejšie kopírujú vzhľad a rozloženie značky namiesto toho, aby sa spoliehali na domény s názvom firmy.

## Čo to znamená

Správa neobsahuje zoznam odporúčaní. Z jej zistení vyplýva niekoľko základných krokov: aktualizovať DNS záznamy pri zmenách cloudových zdrojov, vedieť, komu patrí každá doména a subdoména, a učiť zamestnancov rozpoznať falošné CAPTCHA stránky a podvody s notifikáciami. Keďže Infoblox predáva zabezpečenie DNS, má na tomto pohľade záujem, no zabudnuté DNS záznamy sú všeobecne uznávaný problém.

Písali o tom aj [IT Brief Australia](https://itbrief.com.au/story/infoblox-warns-cybercrime-is-becoming-industrialised).

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/07/31/infoblox-domain-abuse-campaigns-report/), 31. júla 2026
