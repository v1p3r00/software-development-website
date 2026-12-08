---
title: "Ubuntu 26.10 replaces dbus-daemon with dbus-broker"
description: "dbus-daemon had been Ubuntu's D-Bus implementation since 2004."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Desktop PC running Ubuntu Linux"
coverCredit: "Photo: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-news, linux, distros]
date: 2026-07-11 05:15
---

Ubuntu 26.10 will replace dbus-daemon with dbus-broker as its default D-Bus message bus. Canonical announced the change on the Ubuntu Discourse forum on 12 June 2026, and OMG! Ubuntu reported on it on 11 July. The switch covers both the system bus and the per-user session bus, on fresh installs and on upgrades.

## What D-Bus does

D-Bus is the messaging system that lets programs on a Linux desktop talk to each other and to system services. It carries signals such as "a USB drive was plugged in", "the network changed" or "show this notification". The bus itself is run by a daemon. Ubuntu has used the reference implementation, dbus-daemon, since its first release in 2004, so this is the first time the core message bus changes.

## Why dbus-broker

The Discourse post describes dbus-broker as more reliable and scalable, with better resource accounting. dbus-daemon is stable, the post says, but was designed for an earlier era. According to OMG! Ubuntu, dbus-daemon can drop messages under heavy load and looks up message targets one by one, while dbus-broker uses an asynchronous, event-driven design that should avoid lost messages and keep lookups fast as the bus fills up. These are expected benefits, and no Ubuntu benchmarks were published.

dbus-broker started as a project linked to systemd developers and is already the default on many other desktop distributions.

## Why it took so long

Two obstacles had to be cleared first:

- Ubuntu policy does not allow two packages that do the same job in the main archive. Packages in main had to drop their dependency on dbus-daemon. GDM, the login manager, was the last major holdout and dropped it in version 49.
- AppArmor, which Ubuntu uses to control which D-Bus messages snaps and some Debian packages may send, had to be supported in dbus-broker. That support only recently reached the same level as in dbus-daemon.

## What users will notice

Canonical says dbus-broker uses the same protocol, the same configuration files and the same bus policies, so everything should keep working as before. The old dbus and dbus-daemon packages move to the universe archive and are no longer installed by default, though they can still be pulled in as dependencies.

People can test the change now on Ubuntu 26.04 LTS by installing the dbus-broker package and rebooting. Problems should be reported on Launchpad. The Discourse post also lists commands to switch back. One early tester reported a missing tray icon for the OBS Studio snap that reappeared when dbus-broker was disabled, which shows the kind of edge cases the testing is meant to find.

Ubuntu 26.10 is due in October 2026.

Also reported by [Ubuntu Discourse](https://discourse.ubuntu.com/t/ubuntu-26-10-is-switching-to-dbus-broker/84060).

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/07/ubuntu-26-10-dbus-broker), 11 July 2026
