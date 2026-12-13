---
title: "A HashiCorp szerint az HCP Terraform elleni behatolás az ügyfelek kis részét érintette"
description: "A HashiCorp közvetlenül értesítette az HCP Terraform érintett ügyfeleit. A felhőszolgáltatás szerda óta nem érhető el, a visszaállítás időpontja nem ismert."
cover: "/images/library/lib-hw-server-2/cover.webp"
coverAlt: "Kábelek egy szerver hátoldalán"
coverCredit: "Fotó: Jemimus / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Server_cabling_-_IMG_3460.jpg"
tags: [it-hírek, biztonság, felhő, devops]
date: 2026-12-13 07:46
image: /articles/hcp-terraform-breach-customers/share-hu.jpg
---

A HashiCorp, az IBM tulajdonában lévő infrastruktúra-szoftvercég megerősítette, hogy az HCP Terraform szolgáltatásban észlelt jogosulatlan hozzáférés az ügyfelek „kis részét” érintette, és őket közvetlenül értesítette. A korábban Terraform Cloud néven ismert felhőszolgáltatás december 9., szerda óta nem működik. A cég akkor jelentette először a behatolást, és a tevékenység megfékezésére felfüggesztette a szolgáltatást. A szombati jelentések szerint az incidensoldal továbbra is teljes leállást mutatott, a visszaállítás dátuma nélkül. Az HCP Waypoint is az érintett szolgáltatások között szerepel.

## Mit mondott és mit nem a HashiCorp

A frissítés a HCSEC-2026-64 jelzésű biztonsági közleményben jelent meg, amelyet utoljára december 11-én módosítottak. A The Hacker News szerint a közlemény nem tér ki arra, hogyan és mikor kezdődött a hozzáférés, és arra sem, hogy a támadók hozzáfértek-e ügyféladatokhoz. Ez azért lényeges, mert az HCP Terraform tárolhat Terraform állapotfájlokat (state), változókat, szolgáltatói hitelesítő adatokat, valamint felhasználói, csapat- és szervezeti tokeneket.

A cég szerint a saját üzemeltetésű és helyben futtatott Vault, Terraform, Packer, Boundary, Consul és Nomad nem érintett. Ellenőrizték e hat termék kiadott verzióinak hitelességét, valamint az általuk karbantartott Terraform-providerek és Vault-bővítmények sértetlenségét. Az Aikido biztonsági cég megjegyzi, hogy ez a HashiCorp saját providereire, például az AWS, Azure és GCP providerre vonatkozik, a külső és közösségi providerekre nem.

A HashiCorp azt közölte, hogy a biztonság megerősítése után állítja vissza a szolgáltatást.

## Külön támadás a CI-rendszerek ellen

A felhős incidenst egy, a cég buildrendszerét ért támadás előzte meg. Az Aikido idővonala szerint december 5-én került fel az első rosszindulatú ág a hashicorp/vault tárolóba. Két HashiCorp automatizálási fiókkal titkokat lopó GitHub Actions munkafolyamatokat töltöttek fel 12 tárolóba. Az Aikido egyik ilyen kódot sem találta alapértelmezett ágon vagy kiadásban.

Az Aikido szerint az ellopott titkok között lehettek kiadási kulcsok, egy aláírószolgáltatás hitelesítő adata, egy Artifactory-token és egy Terraform Registry szinkronizációs token. A HashiCorp később közölte, hogy nem talált bizonyítékot az aláírókulcs kompromittálására, és a december 4. és 8. közötti aláírási naplók átvizsgálása sem mutatott sikeres jogosulatlan aláírást. A hitelesítő adatok cseréje még tart.

A két incidenst ugyanaz a közlemény tárgyalja, de a HashiCorp nem mondta meg, hogy összefüggenek-e.

## Kompromittálódási jelek és ajánlások

A közlemény kompromittálódási jeleket is felsorol, ezeket az Aikido is közli: a 154.192.25[.]245, a 32.197.127[.]15 és a 84.75.40[.]249 IP-címet, valamint az euploading[.]com és az app.lhr[.]life domaint.

A HashiCorp azt kéri az ügyfelektől, hogy nézzék meg, kaptak-e közvetlen értesítést, vizsgálják át a tevékenységnaplókat gyanús jelek és a felsorolt indikátorok után, rögzítsék a Terraform-függőségeket lock fájlokkal, a providereket csak hivatalos forrásból, például a Terraform Registryből szerezzék be, és egyelőre függesszék fel a Terraform, a providerek és más HashiCorp-szoftverek automatikus frissítését.

## Mit jelent ez a vállalkozásodnak

Ha a csapatod HCP Terraformon keresztül kezeli az infrastruktúrát, kezeld az ügyet hitelesítőadat-szivárgási kockázatként, amíg a HashiCorp mást nem mond. A HashiCorp és az Aikido ajánlásai alapján:

- Ellenőrizd a postafiókot és az HCP-szervezet kapcsolattartóit, érkezett-e közvetlen értesítés.
- Készíts listát a munkaterület-változókban és változókészletekben tárolt összes hitelesítő adatról, a gazdájával és a csere módjával együtt.
- Keress titkokat a Terraform state fájlokban. Gyakran kerülnek elő olyan jelszavak és kulcsok, amelyekről senki sem tud.
- Jegyezd fel, mely felhasználói, csapat-, szervezeti és ügynöktokenek vannak használatban, és mely tárolókat éri el a VCS-kapcsolat.
- Nézd át a dinamikus provider-hitelesítés mögötti szerepköröket és bizalmi szabályokat.
- Vesd össze a felhős auditnaplókat (CloudTrail, Azure Activity Log, Google Cloud Audit Logs) a saját Terraform-futtatásaiddal.
- Ha bebizonyosodik a titkok ellopása, az Aikido szerint először a felhős hitelesítő adatokat kell cserélni, utána a tokeneket és a state-ben lévő titkokat, majd figyelni a régi adatok további használatát.

Ha csak a nyílt forrású Terraform parancssori eszközt használod, akkor is commitold a `.terraform.lock.hcl` fájlt, állítsd le az automatikus frissítéseket, és tervezd meg, hogyan futnak a telepítések a felhőszolgáltatás kiesése alatt.

Forrás: [The Hacker News](https://thehackernews.com/2026/12/hashicorp-confirms-hcp-terraform-breach.html), [Aikido](https://www.aikido.dev/blog/hcp-terraform-unauthorized-access)
