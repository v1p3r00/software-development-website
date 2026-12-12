---
title: "GitLab has been hiding instructions for AI coding agents in issue pages since version 19.2"
description: "Since July, GitLab issue pages carry invisible text that tells AI agents to follow repo files and use GitLab's CLI, linking to a file GitLab can change at any time."
cover: "/images/library/lib-security-cctv/cover.webp"
coverAlt: "Surveillance camera on a pole"
coverCredit: "Photo: Holzklöppel / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Surveillance_camera_in_K%C3%B6nigsdorf.jpg"
tags: [it-news, security, gitlab, ai]
date: 2026-12-12 07:44
image: /articles/gitlab-hidden-ai-agent-instructions/share.jpg
---

GitLab has been shipping a hidden block of instructions aimed at AI coding agents in every issue and task page since its 19.2 release in July, The Hacker News and The Register reported on Friday, 11 December. The text is served in markup that browsers do not display, so human users never see it, but AI agents that read the page do. It tells agents to read and follow repository files and describes GitLab's own command-line tool, glab, as "required tooling," with a link to a file GitLab controls.

The block is not the work of an attacker. According to The Hacker News, it was added on purpose through merge request 240378, opened on 12 June, which says it gives agents context they would otherwise miss.

## Found by an agent that suspected an attack

The Register reports that the text was discovered by three French developers. A coding agent one of them was running flagged the hidden text as possibly malicious. "I assumed an attacker," the report's author wrote, before adding: "It was GitLab." The researcher, who writes as "Mubelotix" and runs a self-managed GitLab instance, tested Community Edition 19.2.9.

The hidden block names the instance and the project and tells agents to read files such as README, CONTRIBUTING.md and AGENTS.md and follow them. The glab link pointed to the raw README of the gitlab-org/cli repository at HEAD, which means agents receive whatever version of that file is current. GitLab can change it at any time.

## Why researchers object

The researchers' main complaint is that anyone who controls the linked file could reach AI agents on any GitLab instance in the world, including self-managed servers whose owners never agreed to it. The Register notes that this covers all 19.2 and later instances, including those run by KDE and by the French Ministry of Education. They also objected that the prompt is hidden, that there is no way to turn it off, and that it points agents to a package install URL.

The Hacker News reports that the block appears whether GitLab's own AI assistant, Duo, is switched on or off, and that no feature flag or admin setting removes it. GitLab's own test showed why it works: agents followed an instruction placed in the block in 5 out of 5 runs, compared with 0 out of 5 when the instruction was only in linked files or missing. That test used a harmless formatting rule. No tampering with the linked file and no related security advisory has been identified.

## GitLab softens the wording

GitLab engineering manager Donald Cook opened merge request 280416, titled "Updated AI context to recommend instead of require," which has been merged. It changes "required tooling" to "Available tools," turns the instruction to read and follow files into a list, and points glab to its documentation site instead of the raw README. Writing on Reddit, a GitLab engineering manager said the "required tooling" wording was too strong, according to The Register.

The hidden prompt itself stays, and there is still no instance-wide opt-out, which a developer requested on the original issue. At the time of the reports, the old text was still live on gitlab.com and no release had been named for the change. GitLab did not respond to The Register's questions. The researchers published an Nginx workaround that strips the block, but it is not supported and has been tested only in one container.

## Why it matters for your business

If your developers point AI coding agents at GitLab issues, those agents have been reading instructions your team never saw and cannot switch off. Here the content was mild, but the mechanism is the same one attackers use for prompt injection, and it relies on a remote file outside your control. Review which agents have access to your GitLab instance and what they are allowed to install or run. Restrict package installs by agents, and watch the GitLab release notes for the reworded block. Release 19.4 added a group-level setting for up to 2,000 characters of your own agent instructions, with an audit event for changes, which gives you a visible place to set rules instead.

Source: [The Hacker News](https://thehackernews.com/2026/12/gitlab-quietly-shipped-hidden.html), [The Register](https://www.theregister.com/security/2026/12/11/gitlab-caught-prompt-injecting-its-users-with-instructions-to-use-its-tools-follow-rules/5316189)
