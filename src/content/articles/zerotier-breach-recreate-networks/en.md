---
title: "ZeroTier breach: customers told to recreate their networks and reset MFA"
description: "Attackers were in the company's systems from December 18 to 22. Keys that control customer networks may have been exposed, but theft is not confirmed."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Network cables plugged into a switch"
coverCredit: "Photo: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-news, security]
date: 2027-01-01 07:28
image: /articles/zerotier-breach-recreate-networks/share.jpg
---

ZeroTier, a service that links devices into private virtual networks, has told customers to create new networks and move their devices to them. Attackers had access to the company's internal systems between December 18 and 22, 2026, according to preliminary findings. ZeroTier published its security notice on December 25.

The main worry is a set of keys that control customer networks. ZeroTier says of them: "We cannot confirm whether these keys were accessed and we have no evidence of this occurring."

## What happened

ZeroTier detected the unauthorized activity on December 21. It suspects that the attackers used a zero-day, a flaw unknown to the maker, in its Legacy Central platform. That is the older web interface for managing networks. The company has not described the flaw.

According to the company, the attackers reached or targeted:

- the internal network and databases
- a limited amount of billing information
- possibly source code repositories

The services listed as affected are the Legacy Central Dashboard, the Controller Pool, Identity Management and the New Central Dashboard. ZeroTier has not said how many customers are involved or who was behind the attack.

## Why the controller keys matter

In a ZeroTier network, a controller decides which devices may join and what settings they receive. Many customers use a controller hosted by ZeroTier. Whoever holds its key could change the network's configuration and add an unauthorized device.

Such a device would be inside the private network, where it might reach file servers, cameras or remote desktops. ZeroTier says it has found no evidence of unauthorized network changes.

New networks created after the notice use new controller keys. That is why the company recommends moving instead of only changing a password.

## What was not affected

ZeroTier lists several parts that the incident did not reach:

- the root servers it hosts, which help devices find each other
- controllers that customers run themselves
- the ZeroTier One software and the protocol
- the ZeroTier Quantum product
- encrypted traffic passing through the networks

Traffic between devices is encrypted from end to end, so outsiders cannot read it, the company says. The risk therefore concerns who may join a network, more than messages recorded in transit.

## How the company responded

ZeroTier replaced its credentials and security keys, patched the flaw, deployed new servers and strengthened monitoring. It plans to bring in outside forensic specialists and notify law enforcement. Customers whose data may be affected will be contacted directly.

## Why it matters for your business

Small companies often use tools like ZeroTier to reach an office server from home or to connect several sites. If you use a network managed through ZeroTier's own service, do not wait for a personal message.

1. **Make a list** of networks, members, routes and access rules. Save the settings before you change anything.
2. **Create a new network** and move the devices in groups. Start with one you can physically reach, so you do not lock yourself out of a remote server.
3. **Check every member** of the old network. Remove devices and administrators you do not recognize, and look for changed settings.
4. **Reset multi-factor authentication** and enroll again. If it was off, turn it on.
5. **Delete the old network** once nothing depends on it.

Look at what a newly joined device could open as well. File shares, routers and remote desktops need their own passwords even inside a private network. A private network should be one layer of protection, and each important system should still ask who is connecting.

Be careful with invoices and messages that mention ZeroTier. Some billing information was exposed, and it could be used to make a scam look genuine. Open the service by typing its address instead of using a link in an email.

Companies that run their own controller are not affected by the exposed keys, according to ZeroTier. Checking the member list takes a few minutes and is still worthwhile.

Source: [The Hacker News](https://thehackernews.com/2026/12/zerotier-discloses-breach-linked-to.html), [CyberInsider](https://cyberinsider.com/zerotier-data-breach-network-security/)
