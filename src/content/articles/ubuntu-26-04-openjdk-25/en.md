---
title: "Ubuntu 26.04 LTS will default to OpenJDK 25"
description: "It replaces OpenJDK 21, the default since 24.04."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Slim laptop running the Linux Mint desktop"
coverCredit: "Photo: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-news, linux, distros, java]
date: 2026-02-23 02:15
---

Ubuntu 26.04 LTS, codenamed Resolute Raccoon, will use OpenJDK 25 as its default Java version. OMG! Ubuntu reported the change on 22 February 2026, citing Phoronix and a Launchpad bug that tracks the testing work.

## What changes

OpenJDK 25 is a long-term support release of Java. In Ubuntu it replaces OpenJDK 21, which has been the default since Ubuntu 24.04 LTS and up to Ubuntu 25.10. Java is not installed on Ubuntu by default. The default-jdk and default-jre meta-packages point to whichever OpenJDK version Canonical names as the default, so anyone who installs Java through them on 26.04 will get version 25.

According to OMG! Ubuntu, OpenJDK 25 brings better memory efficiency, improvements to garbage collection and ahead-of-time profiling that helps programs start faster. Some language features that have been in development for a long time also reach stable or near-stable status.

## Testing

Ubuntu's engineers have been testing OpenJDK 25 against the packages that depend on Java. Some of those packages failed to build, and the fixes are being worked through. The new packages are being uploaded to the proposed repository, where updates are tested before they reach everyone.

"All being well, OpenJDK 25 will be available to all users of Ubuntu 26.04 LTS when it's released on April 23, 2026," OMG! Ubuntu wrote.

## Other versions stay available

The change does not remove older releases. OpenJDK 21 stays in the repositories, so developers and servers that need it can keep using it. A snapshot of OpenJDK 27 can also be installed from the resolute archive for those who want to test the next version.

For server operators the timing matters because LTS releases are supported for years. Choosing the newest Java LTS as the default means Ubuntu 26.04 users get a Java version that will itself receive long-term updates during the life of the release.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/02/ubuntu-2604-openjdk-25-default), 23 February 2026
