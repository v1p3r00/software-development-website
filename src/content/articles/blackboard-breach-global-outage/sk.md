---
title: "Blackboard potvrdil, že výpadok jeho vzdelávacej platformy spôsobil bezpečnostný prienik"
description: "Firma platformu vypla 26. decembra, keď sa útočníci cez chybu v nastavení prihlasovania dostali k niektorým zákazníkom. Služba sa postupne obnovuje."
cover: "/images/library/lib-open-source-hackathon/cover.webp"
coverAlt: "Vývojári pracujú na notebookoch na hackathone"
coverCredit: "Foto: Vmuru / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Junction_2015.jpg"
tags: [it-správy, security, education]
date: 2026-12-30 07:38
image: /articles/blackboard-breach-global-outage/share-sk.jpg
---

Spoločnosť Blackboard potvrdila, že svoju vzdelávaciu platformu odstavila na celom svete pre bezpečnostný prienik. Vypínanie sa začalo 26. decembra 2026 o 2:30 východoamerického času. Obnova odštartovala 27. decembra večer a plnú dostupnosť firma očakávala v priebehu nasledujúcich 24 až 36 hodín.

Univerzity, vysoké školy a ďalšie školy používajú Blackboard na študijné materiály, zadania, online skúšky a komunikáciu učiteľov so študentmi. Podľa SecurityWeek ho má takmer 1000 inštitúcií vo viac než 70 krajinách.

## Ako sa útočníci dostali dnu

Neoprávnený prístup podľa firmy umožnila chyba v nastavení jednotného prihlásenia (SSO). To dovoľuje používať jeden účet, napríklad univerzitný, vo viacerých službách. Ak je prepojenie medzi systémami zle nastavené, môže dnu vojsť aj človek, ktorý na to nemá právo. Ďalšie podrobnosti Blackboard nezverejnil.

Útočníci sa dostali do systémov obmedzeného počtu zákazníkov. Generálny riaditeľ Matthew Pittinsky vysvetľuje, že úplné vypnutie zabránilo ďalšiemu prístupu útočníka a poskytlo čas na vyšetrovanie.

## Koho údaje sú dotknuté

Narušené boli údaje obmedzeného počtu inštitúcií a tie Blackboard podľa vlastných slov priamo informoval. Koľko ich je a o aký druh údajov ide, neuviedol. Mimo týchto inštitúcií k neoprávnenému prístupu k údajom nedošlo, píše Pittinsky v liste.

Samotný výpadok mal oveľa väčší dosah. Zasiahol zákazníkov v Amerike, Európe, na Blízkom východe, v Afrike aj v Ázii a Tichomorí a tiež cloud Blackboardu pre americkú vládu. SecurityWeek medzi inštitúciami, ktoré o výpadku informovali, menuje Bostonskú univerzitu, Syracuse University, KU Leuven a Antverpskú univerzitu. Z ich oznámení nie je jasné, či boli narušené aj údaje.

K útoku sa zatiaľ nikto neprihlásil a páchateľ nie je známy.

## Čo sa mení po obnove

Blackboard uvádza, že vymenil prezradené prihlasovacie údaje, zabezpečil prihlasovanie, posilnil sledovanie podozrivej aktivity a sprísnil riadenie prístupu. Niektorí zákazníci budú musieť pred návratom do systému upraviť nastavenia prihlasovania.

Inštitúcie žiada, aby vyžadovali viacfaktorové overenie, pri ktorom okrem hesla treba aj druhý dôkaz totožnosti. Systém, ktorý prihlásenie overuje, má zároveň digitálne podpisovať odpovede SAML aj tvrdenia v nich. SAML je rozšírený štandard na odovzdanie informácie, kto sa prihlásil. Podpis ukazuje, že ju cestou nikto nezmenil.

V tejto oblasti je to druhý veľký prípad v priebehu niekoľkých mesiacov. Terčom útokov bola aj firma Instructure, ktorá stojí za konkurenčnou platformou Canvas. Narušili jej služby a viedli ku krádeži osobných údajov.

## Čo to znamená pre vás

Študenti a učitelia by mali rátať s falošnými e-mailmi, ktoré sa odvolajú na výpadok a budú žiadať nové prihlásenie. Platformu otvárajte z webu svojej školy, nie z odkazu v správe. Ak vám škola napíše, že sa únik týka aj vašich údajov, zmeňte si tamojšie heslo a tiež heslo na všetkých účtoch, kde máte rovnaké.

Ak vaša firma používa jednotné prihlásenie, využite pokojnejšie dni a prejdite zoznam pripojených služieb. Odstráňte nepoužívané, overte, či je zapnutá kontrola podpisov, a spíšte, kto smie tieto nastavenia meniť. Učitelia a lektori by si mali nechávať aj vlastné kópie materiálov a známok, aby ich výpadok pred skúškou nezastavil.

Zdroj: [BleepingComputer](https://www.bleepingcomputer.com/news/security/blackboard-confirms-security-breach-behind-global-lms-outage/), [SecurityWeek](https://www.securityweek.com/blackboard-breach-triggers-global-learning-platform-outage/)
