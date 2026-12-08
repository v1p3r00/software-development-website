---
title: "Phishingová sada MadApe získa prístup k Microsoft 365 bez hesla"
description: "Podľa Group-IB zneužíva prihlásenie cez kód zariadenia a získa prístupové tokeny."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Sieťové káble zapojené do prepínača"
coverCredit: "Foto: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-správy, bezpečnosť, malvér]
date: 2026-11-30 12:15
---

Phishingová súprava MadApe preberá účty Microsoft 365 bez toho, aby si vôbec pýtala heslo. Namiesto toho obete oklame, aby schválili prihlásenie cez vlastný postup Microsoftu s kódom zariadenia. Súpravu zdokumentovali výskumníci Group-IB Mansour Alhmoud a Faraz Ali a o ich zisteniach informoval 30. novembra 2026 Help Net Security v článku s podpisom Sinisa Markovic.

## Ako útok funguje

Útok začína phishingovým e-mailom s PDF, ktoré sa tvári ako oznámenie o zdieľaní súboru v SharePointe, často s vlastnou grafikou alebo podpismi cieľa. PDF vedie na medzistránku, buď prístupovú stránku v štýle SharePointu, alebo overenie, že ide o človeka. Overenie sa náhodne vyberá z vlastného CAPTCHA, zadania textu, výberu obrázkov alebo tlačidla, ktoré treba podržať, čo pomáha obísť automatické bezpečnostné skenery.

Obeti sa potom zobrazí kód zariadenia, ktorý si súprava vyžiadala od Microsoftu. Kliknutím sa kód skopíruje a tlačidlo Open File pošle obeť na microsoft.com/devicelogin, kde ho vloží a prihlási sa. Na pozadí súprava neustále dopytuje koncový bod Microsoftu pre tokeny. Keď sa obeť prihlási, získa prístupový token a kde sa dá, aj obnovovací token, ktorý udrží prístup.

Phishingové stránky heslo nikdy nežiadajú. Keďže prihlásenie prebieha na skutočnej doméne Microsoftu, pôsobí podľa výskumníkov dôveryhodnejšie než klasický phishing hesiel a úspešné prihlásenie môže splniť aj viacfaktorové overenie.

## Návnady a jazyky

Šablóny napodobňujú SharePoint, OneDrive, Microsoft Teams, Adobe Acrobat, DocuSign a prihlasovacie stránky Microsoftu. Jedna nemecká návnada v Teams používa upozornenie na hlasovú správu. Návnady existujú najmenej v deviatich jazykoch vrátane angličtiny, francúzštiny, hebrejčiny, fínčiny a islandčiny a väčšinou hovoria o platbách, faktúrach, zmluvách a výpisoch z účtu. Hebrejské e-maily mierili na príjemcov v Izraeli. Group-IB šablóny opisuje ako rôzne podoby rozhrania toho istého phishingového rámca.

## Infraštruktúra

Panel prevádzkovateľa, podľa ktorého prihlasovacej stránky dostala súprava meno, sa objavil najmenej na piatich doménach, najskôr 19. augusta 2026 na serveri v Nemecku. Group-IB zmapoval 155 koreňových domén a súpravu našiel na 97 z nich. Väčšina bola zaregistrovaná od polovice júna do konca augusta 2026, 86,4 percenta cez registrátora Dynadot. Deväť legitímnych webov s presmerovacími stránkami bolo pravdepodobne napadnutých. Group-IB kampaň nepripísal žiadnej známej skupine.

## Ako sa brániť

Organizácie, ktoré postup s kódom zariadenia nepotrebujú, by ho mali zablokovať pravidlami podmieneného prístupu v Microsoft Entra ID. Používatelia by mali byť podozrievaví voči každej nečakanej žiadosti o zadanie kódu zariadenia. Group-IB zverejnil pravidlá YARA a indikátory kompromitácie vo svojej [správe](https://www.group-ib.com/blog/madape-microsoft-device-code-phishing-kit/).

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/11/30/madape-phishing-kit-microsoft-365-device-code/), 30. novembra 2026
