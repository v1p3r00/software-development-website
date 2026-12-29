---
title: "Ansible Galaxy is offline after a security incident: check what you downloaded since December 7"
description: "The Ansible team confirmed an incident at its public registry. No tampered collection has been identified so far, but the investigation is still open."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Padlock and chain on an old door"
coverCredit: "Photo: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-news, security, supply-chain, ansible]
date: 2026-12-29 07:49
image: /articles/ansible-galaxy-registry-breach/share.jpg
---

Ansible Galaxy, the public registry for Ansible automation content, has been offline since December 26, 2026 because of a security incident. The Ansible community team confirmed the incident on its forum on December 28. The security company Lava says that an attacker broke into the registry's production systems on December 7 through a previously unknown flaw.

As of the reports on December 28, nobody has shown that a collection used by the public was altered. Nobody has ruled it out either, and there is no date for the site's return.

Ansible is a tool that sets up and manages servers automatically. Red Hat develops it. Galaxy is where users download ready-made building blocks, called collections and roles. These often run with administrator rights, so a tampered one could do serious damage.

## What is confirmed

The official information is short. "The Ansible Community leadership is aware of a security incident related to Ansible Community Galaxy", says the forum post, first published on December 26 as a maintenance notice and updated on December 28 at 14:20 UTC.

The team took the site offline and carried out "credential rotation and invalidation of all Galaxy sessions." It adds that "The site will remain offline during the investigation." A reply on December 27 said there was no estimated time of return.

The updates we read do not say how the attacker got in, what was accessed or whether any content was changed. They also give no instructions to users.

## What the security companies say

**Lava** reports that it discovered the break-in on December 26 and told Red Hat the same day. According to the company, Red Hat acknowledged the report and is investigating. Lava is holding back the technical details for now. It writes: "It is not yet known whether any collection was modified."

**StepSecurity** carried out its own analysis. In a public mirror it found 14 uploads made from one Galaxy namespace within 11 minutes on December 7. By its reading, the uploaded code ran inside Galaxy's import system and looked for cloud keys, the administrator's password hash and the GitHub login tokens of Galaxy users. It cannot tell whether the owner of the namespace did this or somebody who had taken over the account.

StepSecurity also cites public reporting that the attacker obtained Amazon cloud keys and administrator credentials. The Ansible post does not mention this. StepSecurity's explanation of the root cause has not been confirmed by Red Hat.

## Were malicious versions found

StepSecurity recovered 1,026 versions of 318 collections published between December 7 and 26. It reports no malicious change to any collection that a user would install.

- 374 versions matched the source code published by their authors.
- 652 were compared with the previous version, and 648 of those showed ordinary maintenance.
- Three of the remaining four came from a namespace that describes itself as security research.
- The fourth, `os_migrate.vmware_migration_kit` 2.4.0, contains compiled programs that the team could not trace back to source code. That is an open question and no proof of tampering.

The check has limits. Nine replaced archives could not be recovered, and roles could not be verified in the same way. Nobody outside can see whether Galaxy served different files to selected users.

## What to do now

1. **List what you downloaded from Galaxy since December 7.** Include automated builds, container images, mirrors and caches, and older versions that were downloaded again.
2. **Keep the evidence.** Do not delete logs, archives or caches, and do not synchronise your mirror again yet.
3. **Compare the files with the author's Git repository** at the matching release. The offline option of `ansible-galaxy collection verify` is not enough, because a tampered package could carry its own matching checksums.
4. **Revoke the Ansible Galaxy app in your GitHub settings** if you ever signed in to Galaxy with GitHub. Publishers should also replace their Galaxy API tokens.
5. **If something does not match and you cannot explain it,** treat every machine that the automation touched as possibly compromised, and replace the passwords and keys it could reach.
6. **When Galaxy comes back,** wait for Red Hat's findings before you download everything afresh.

Fixing a version number does not protect you here, because the number does not prove that the file behind it is unchanged.

Organisations that run their own Galaxy server or a private Automation Hub should read StepSecurity's advice on switching off one step of the import process. The company says that the change Red Hat made to the code on December 27 concerns the same step. Red Hat has not said whether its hosted Automation Hub was affected.

## What is not affected

The `ansible` package on PyPI was last released on December 1, before the reported attack, and `ansible-core` is not built from Galaxy, StepSecurity notes. The releases of Ansible 15.2.0 and community.general 14.2.0 are on hold until the registry returns.

## Why it matters for your business

You may use Ansible without knowing it, because hosting companies and IT contractors rely on it to manage their customers' servers. Ask yours two things: whether they downloaded anything from Galaxy since December 7, and how they checked it. A good answer names the collections and the comparison they made.

If your own deployments have stopped because Galaxy is down, use the copies you already keep, after checking them. For the future, store approved versions in your own repository so that an outage or a break-in elsewhere does not reach your servers directly.

Sources: [Ansible forum](https://forum.ansible.com/t/galaxy-ansible-com-currently-down/47041), [Lava](https://lava.security/blog/ansible-galaxy-compromise), [StepSecurity](https://www.stepsecurity.io/blog/ansible-galaxy-compromise-what-we-verified-how-to-check-exposure)
