---
title: "AWS pridáva IPv6 do IAM Identity Center"
description: "Dvojité koncové body fungujú popri existujúcich IPv4."
cover: "/images/library/lib-ai-datacenter-2/cover.webp"
coverAlt: "Rady serverov v univerzitnom dátovom centre"
coverCredit: "Foto: Christopher Bowns / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Virginia_Tech_-_data_center.jpg"
tags: [it-správy, cloud]
date: 2026-01-27 15:15
---

AWS IAM Identity Center teraz podporuje IPv6. Help Net Security 27. januára 2026 informoval, že Amazon Web Services pridal do služby nové koncové body s dvojitým zásobníkom (dual-stack), takže prevádzka spojená s identitami môže bežať cez IPv6, zatiaľ čo IPv4 naďalej funguje. IAM Identity Center je služba AWS, cez ktorú firmy dávajú zamestnancom jednotné prihlásenie do účtov AWS a firemných aplikácií.

## Čo sa mení

Nové koncové body s dvojitým zásobníkom pokrývajú prístupový portál, spravované aplikácie pripojené k IAM Identity Center a API služby. Klienti sa pripájajú cez IPv4, IPv6 alebo oboje podľa operačného systému a nastavenia siete. Doménové mená nových koncových bodov sa končia na api.aws a správcovia ich nájdu v nastaveniach IAM Identity Center v AWS Management Console.

Zamestnanci, ktorí sa potrebujú prihlasovať cez IPv6, musia použiť novú adresu prístupového portálu s dvojitým zásobníkom. Správcovia používajú samostatné koncové body služby na správu používateľov, skupín a oprávnení. Firmy, ktoré pripájajú externého poskytovateľa identít, napríklad Microsoft Entra ID alebo Okta, musia upraviť jeho nastavenia, aby požiadavky na prihlásenie a zakladanie používateľov smerovali na nové koncové body.

## Netreba sa ponáhľať

Hneď sa nič meniť nemusí. Podľa AWS budú existujúce koncové body IPv4 naďalej fungovať, takže prechod môže prebehnúť vlastným tempom.

Na používanie nových koncových bodov potrebujú organizácie existujúcu inštanciu IAM Identity Center, klientov a siete s podporou IPv6 a pravidlá firewallu či brány, ktoré prepúšťajú prevádzku IPv6. IAM Identity Center zaznamenáva používanie koncových bodov s dvojitým zásobníkom v záznamoch AWS CloudTrail, takže správcovia vidia, ktorí klienti už prešli.

## Prečo na tom záleží

Adresy IPv4 sa minuli pred rokmi a ich kúpa je drahá. Samotné AWS začalo v roku 2024 účtovať poplatky za verejné adresy IPv4. Mnohé firmy a verejné inštitúcie prechádzajú na siete len s IPv6 a niektoré vlády to vyžadujú. Pre takéto organizácie boli prihlasovacie služby dostupné len cez IPv4 prekážkou a podpora dvojitého zásobníka ju pri IAM Identity Center odstraňuje.

Písali o tom aj: [AWS Security Blog](https://aws.amazon.com/blogs/security/iam-identity-center-now-supports-ipv6/)

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/01/27/aws-iam-identity-center-ipv6/), 27. januára 2026
