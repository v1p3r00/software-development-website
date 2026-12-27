---
title: "NixOS user finds a suspected backdoor posing as a Nix update service on a laptop"
description: "The program sat in the user's home folder and called an outside server. Two months later nobody has shown how it got there."
cover: "/images/library/lib-hw-laptop/cover.webp"
coverAlt: "Backlit laptop keyboard"
coverCredit: "Photo: Gre123gr / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Backlit_Laptop_Keyboard.jpg"
tags: [it-news, linux, security, nixos]
date: 2026-12-27 07:38
image: /articles/nixos-laptop-fake-update-backdoor/share.jpg
---

A NixOS user has described finding what looks like a backdoor on their laptop, hidden as a service named nix-update. The user, who writes as yueyinqiu, opened the thread on the official NixOS forum on October 27, 2026. It became active again on December 25 and 26, and the way the program got in is still unknown.

This is one person's report. No other victim has come forward in the thread, and we saw no statement from the NixOS team there.

## What the user found

The suspicious file was a 12 MB program in the user's home folder, in a directory that looks like it belongs to Nix, the package manager behind NixOS. Two matching systemd entries, a service and a timer, started it. Neither came from the user's own configuration.

File dates point to an installation on October 22, between 22:04 and 22:07. The command history and the login records show nothing that matches. The user warns that dates and memories may be inaccurate.

When traced, the program repeatedly contacted an outside server over an encrypted connection and did not check that server's certificate. An analysis made with the help of the DeepSeek AI model called it a modified version of ligolo-ng, a tool for building hidden network tunnels. It listed remote commands and file transfer among the functions. That is the output of an AI model and has not been confirmed independently.

ClamAV found nothing. Some engines on VirusTotal, including Microsoft's, flagged the file later.

## The start may be earlier

The user also found traces of a second service that used the name of fwupd, a real Linux tool for firmware updates. It appears to have been malicious as well, and it had already disappeared. Another forum member stressed that turning on the genuine fwupd service does not cause such an infection.

One possible lead is that the user was packaging a program called FastGithub with an AI assistant on October 22. Another forum member suspected an AI proxy service. Both ideas are unproven.

## What others suggest

The user replaced all keys and reinstalled the system by November 3. In late December the discussion turned to prevention:

- treat any service or program that does not come from the Nix store as suspicious, although development setups create many exceptions
- run AI coding assistants and unknown projects in a sandbox or a virtual machine
- switch on auditd, which records changes in the system, before something happens

The user tstromberg wrote on December 26 that their scanner, Atomdrift Scan, has recognized the sample since October.

## What it means for you

NixOS describes the whole system in configuration files, which makes it easy to rebuild. The home folder is a different matter. A program running under your account can place files and start services there without administrator rights, and this applies to other Linux systems too.

You can list your own services and timers with these commands:

```
systemctl --user list-units --type=service
systemctl --user list-timers
```

An unknown entry is not proof of an attack, so look up what it belongs to first. If you find something malicious, disconnect the computer, change passwords and keys from a clean device and reinstall. Deleting a single file is not enough.

Source: [NixOS Discourse](https://discourse.nixos.org/t/found-a-backdoor-on-my-nixos-laptop-disguised-as-a-nix-update-service/80793)
