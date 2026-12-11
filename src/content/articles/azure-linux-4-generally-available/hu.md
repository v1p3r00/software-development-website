---
title: "Általánosan elérhető az Azure Linux 4.0 Fedora-alapokon, az Azure Linux 3.0 frissítése legalább 247 CVE-t javít"
description: "A Microsoft felhős disztribúciója a 4-es verzióban Linux 6.18 LTS-re, OpenSSL 3.5-re és DNF5-re vált, a 3.0.20261207 karbantartó kiadás pedig rengeteg javítást hoz."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Vékony laptop Linux Mint asztallal"
coverCredit: "Fotó: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-hírek, linux, microsoft]
date: 2026-12-11 07:08
image: /articles/azure-linux-4-generally-available/share-hu.jpg
---

Két hírrel is szolgált a Microsoft a felhős munkaterhelésekre szánt saját Linux-disztribúciójáról, az Azure Linuxról. Az Azure Linux 4.0 november 17-én, különösebb figyelem nélkül vált általánosan elérhetővé, december 9-én pedig megjelent az Azure Linux 3.0.20261207, az előző generáció karbantartó kiadása, amely a Phoronix számítása szerint legalább 247 CVE-t javít. Mindkettőről december 10-én, csütörtökön számolt be a Phoronix.

Az Azure Linux belső disztribúcióként indult, korábban CBL-Mariner néven, és már most is a Microsoft saját infrastruktúrájának egy részét, valamint az Azure Kubernetes Service-t hajtja. A 4-es verzió az első, amelyet a Microsoft általános célú szerveres operációs rendszerként ajánl az ügyfelek virtuális gépeihez.

## Mi változik az Azure Linux 4-ben

A legnagyobb változás a háttérben történt. A Microsoft Tech Community blogján közzétett bejelentés szerint az Azure Linux 4 "Fedora-alapú stackre" (Fedora-based stack) épül. A Linux 6.18 LTS kernelt használja, amely a Microsoft szerint új hardvermeghajtókat, jobb Hyper-V-integrációt, valamint GPU- és AI-gyorsítótámogatást hoz.

A csomagkészlet friss. Az OpenSSL 3.5 posztkvantum-kriptográfiát és jobb QUIC-támogatást ad. A csomagkezelés DNF5-re vált, amely a Microsoft szerint gyorsabban oldja fel a függőségeket és kevesebb memóriát használ. A kiadásban van systemd 258, glibc 2.42, RPM 6.0 és JIT-fordítós Python 3.14 is. Az SELinux alapból be van kapcsolva, a meghajtók aláírtak, és opcionálisan integrálható a Microsoft Defender, az Azure Monitor és a Trusted Launch. A containerd és a Podman támogatott, fejlesztők pedig WSL alatt is futtathatják.

"Az Azure Linux 4 mostantól éles használatra kész az Azure Virtual Machines és a Virtual Machine Scale Sets szolgáltatásban" (Azure Linux 4 is now ready for production on Azure Virtual Machines and Virtual Machine Scale Sets), áll a bejelentésben. Elérhető az Azure Marketplace-en, a Core, Runtime és Distroless konténerképek a Microsoft Artifact Registryben vannak, és a Microsoft szerint nincs külön operációsrendszer-licencdíj. Partnerként szerepel többek között a Palo Alto Networks, az Aqua Security, a Qualys, az Upwind, a Wiz és az NVIDIA. A cég azt is egyértelművé teszi, hogy "az Azure Linux nem asztali használatra vagy grafikus alkalmazásokhoz készült" (Azure Linux is not designed for desktop use or GUI applications).

A bejelentés nem közöl támogatási életciklust, és a 3-as verzióról való átállásról sem ad útmutatást.

## A 3.0.20261207-es frissítés

Az Azure Linux 3.0 továbbra is támogatott, és havonta kap karbantartó kiadást. Az új verzió a GitHubon a 3.0.20261207-3.0 címkét viseli. A Phoronix úgy fogalmaz, hogy funkciók terén nincs benne semmi izgalmas, viszont rengeteg javítást hoz, a kerneltől az X.Org-komponensekig.

Az alap kernel marad a Linux 6.6 LTS ágon, most 6.6.163.2-es verzióval, az opcionális hardvertámogató kernel pedig 6.18.66.1-re lépett. A kiadási jegyzékben frissített csomagok között van a PostgreSQL 16.16, a MariaDB 10.11.20, a Valkey 8.0.13, a Node.js 24.23.0, a PHP 8.3.37, a Ruby 3.3.14, az nginx 1.30.8, a containerd 2.3.8, a runc 1.4.4, az etcd 3.5.36, a ClamAV 1.5.5, a GnuTLS 3.8.14 és az NVIDIA container toolkit 1.20.1. Egyedül a PostgreSQL-frissítés több tucat CVE-azonosítót fed le.

A Phoronix cikke a verziószámoknál nem volt teljesen következetes: egy bekezdés "Azure Linux 7.0"-ról ír, amely novemberben vált általánosan elérhetővé. Ez a cikk többi része és a Microsoft bejelentése alapján egyértelműen elírás a 4.0 helyett.

## Mit jelent ez a vállalkozásodnak

Ha Azure-on futtatsz munkaterheléseket, az Azure Linux 4 mostantól támogatott, licencdíj nélküli alternatíva a kereskedelmi disztribúciókkal szemben a virtuális gépeken, modern kernellel és posztkvantum-képes OpenSSL-lel. A Fedora-alap miatt a csomagnevek és az eszközök ismerősek lesznek a Red Hat- és Fedora-rendszergazdáknak, de a 3-as verzióról való átállás előtt mindenképp tesztelned kell. Ha a 3.0-n maradsz, a decemberi frissítést érdemes gyorsan telepíteni, mert sok ismert sérülékenységet zár be olyan gyakran kitett szolgáltatásokban, mint az nginx, a PostgreSQL és a konténer-futtatókörnyezetek.

Forrás: [Microsoft Tech Community](https://techcommunity.microsoft.com/blog/linuxandopensourceblog/azure-linux-4-is-generally-available/4573381), [GitHub kiadási jegyzék](https://github.com/microsoft/azurelinux/releases/tag/3.0.20261207-3.0), [Phoronix](https://www.phoronix.com/news/Azure-Linux-3.0.20261207)
