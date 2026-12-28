---
title: "Critical Proxmox VE flaw lets container console users run commands as root on the host"
description: "CVE-2026-157312 sits in the spiceterm console tool. The fix is spiceterm 3.4.3 and vncterm 1.9.3, released on December 22. Here is what to check."
cover: "/images/library/lib-hw-server-2/cover.webp"
coverAlt: "Cables at the back of a server"
coverCredit: "Photo: Jemimus / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Server_cabling_-_IMG_3460.jpg"
tags: [it-news, security, linux]
date: 2026-12-28 07:43
image: /articles/proxmox-spiceterm-root-flaw/share.jpg
---

Proxmox has fixed a critical flaw in the console of its virtualization platform, Proxmox VE. A user who is allowed to open the console of a single container could run commands as root on the host, the physical server that carries all the other containers and virtual machines. The corrected packages came out on December 22, and the security firm StepSecurity published its analysis two days later.

The flaw is tracked as CVE-2026-157312. VulnCheck, which assigned the number, rates it 9.9 out of 10 on the CVSS 3.1 scale. Proxmox's own advisory, PSA-2026-00144-1, gives no score.

## What goes wrong

The problem is in spiceterm, the program that shows a container's terminal in a SPICE window. It runs with root rights on the host. When a user resizes the window, the program receives the new size and did not check whether it made sense.

An extremely large size makes the memory calculation overflow. The program then reserves far too little memory, and text from the container's own terminal is written past the end of it. This corrupts the memory of a root process.

According to StepSecurity, the attacker needs three things: the `VM.Console` permission for one container, a shell in that container, and network access to ports 8006 and 3128. SPICE consoles of virtual machines and the xterm.js console are not affected by this flaw. Using xterm.js yourself is no protection, however, because an attacker with an account can request a SPICE console through the programming interface.

The mistake goes back to a change made in October 2013. John Jean of Wargan found it and reported it to Proxmox on December 17, 2026.

## Has it been used

StepSecurity found no reports of attacks as of December 25, and the flaw was not on the list of exploited vulnerabilities kept by the US agency CISA. The firm reproduced the memory corruption in a test setup and confirmed that the fix works. It did not try to run code through it.

Technical details are now public, so the time without attacks may be short.

## Which versions are safe

- `spiceterm` 3.4.3 or later
- `vncterm` 1.9.3 or later

The updated `vncterm` closes a separate flaw too. CVE-2026-157866 is in the LibVNCServer component, is rated 9.8 and can be reached through port 8006. The French site IT-Connect explains that the attacker does not even need to log in to the container for this one. Virtual machines are affected too if their display is set to a serial terminal, which is common with Cloud-Init images.

According to the same report, Jean succeeded in 16 of 17 attempts with the second flaw and decided not to publish the attack code.

The corrected packages belong to Proxmox VE 9. Version 8 has been out of support since August 2026, and IT-Connect writes that the advisory lists no fix for it. StepSecurity found no corrected package for versions 8 and 7 either. If you run one of these, plan the move to version 9.

## What to do now

1. Check the installed versions on every node with `dpkg-query -W spiceterm vncterm`.
2. Install the updates. StepSecurity recommends a full `apt full-upgrade`, because other flaws were fixed in the same week. This fix does not need a restart.
3. Close all consoles that were open before the update. They still run the old program.
4. Review who has the `VM.Console` and `Sys.Console` permissions, and remove the ones that are not needed.
5. If you cannot update yet, take both permissions away from everyone who does not manage the servers, block port 3128 from untrusted networks and limit access to port 8006.

## Why it matters for your business

The risk is highest where people you do not fully trust have console access. Examples are hosting providers, schools, and companies that give containers to customers or contractors. There, one customer could reach the data of all the others on the same server.

If only your own administrators can open consoles, the danger is smaller, but a stolen password for a limited account would be enough. If someone else runs your servers, ask them in writing whether both packages are updated on every node and which Proxmox version they use.

Sources: [StepSecurity](https://www.stepsecurity.io/blog/proxmox-cve-2026-157312-spiceterm-console-root), [IT-Connect](https://www.it-connect.fr/proxmox-ve-cve-2026-157312-console-acces-root/)
