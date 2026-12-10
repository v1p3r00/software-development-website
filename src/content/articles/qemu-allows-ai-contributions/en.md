---
title: "QEMU lifts its ban on AI-assisted code and narrows what counts as a security bug"
description: "The open source emulator now accepts limited, disclosed LLM help in patches. It also drops several components from its security boundary amid a surge in bug reports."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Desktop PC running Ubuntu Linux"
coverCredit: "Photo: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-news, open-source, ai]
date: 2026-12-10 07:17
---

QEMU, the open source machine emulator and virtualiser used under much of the Linux virtualisation stack, has relaxed its ban on contributions that involve AI-generated content. A commit by maintainer Paolo Bonzini, reviewed by Eric Blake and Peter Maydell, replaces the old blanket prohibition with rules that allow limited, disclosed use of large language models. Phoronix reported the change on 7 December, alongside a second decision that narrows which bugs the project treats as security vulnerabilities.

## From a blanket ban to "better, not faster"

QEMU added a code provenance rule in mid 2025 that declined any contribution "believed to include or derive from AI-generated content." Bonzini first proposed relaxing it at the end of May 2026, and the final version has now been merged. The commit message explains that a blanket ban was easy to maintain when LLM output was rarely usable on its own, but that it became harder to justify and enforce as the tools improved. It also notes that other projects have chosen positions from full prohibition to limited use, such as GCC, and says QEMU's new rules go somewhat further than GCC's.

The guiding principle in the new text is that "LLMs are allowed as a tool to write *better*, not *faster*." In practice that means:

- Background help such as code completion, code review or explanations needs no disclosure.
- Small LLM-assisted bug fixes, roughly under 10 lines, are allowed with disclosure.
- Tests, boilerplate, adapted code and tools that make mechanical changes are generally fine as parts of larger patches. Non-trivial functional changes must be disclosed.
- Large contributions where an LLM writes big parts of the functional code are still not accepted. That decision has been deferred.

Disclosure uses a new "AI-used-for:" trailer placed before Signed-off-by, with values such as code, tests or docs. Contributors must not name the model or tool, must not include prompts and must not use Assisted-by, Co-authored-by or Generated-by trailers. The project's checkpatch.pl script now flags other ways of crediting an AI agent.

Some areas remain human only. Cover letters, commit messages, replies to reviewers and issue descriptions must be written by people, with light AI copy editing allowed. Using an LLM for a clean-room reimplementation of code under a licence incompatible with GPLv2 or later is forbidden. The policy also stresses that AI use changes nothing about the Developer Certificate of Origin. Signed-off-by remains "a statement that the author takes responsibility for the entire contents of the patch." The AGENTS.md file in the repository was updated so that coding agents remind humans to disclose AI use and add the trailer themselves.

## A smaller security boundary

The second change responds to a rising flood of bug reports. Phoronix said the project is struggling to keep up and showed a graph of growing bug counts. The new contribution policy adds that reports from fuzzers or LLM-assisted defect detection must be reviewed by a human before they are filed, and that humans must handle the communication with maintainers.

QEMU will also stop treating every crash, assertion failure or buffer overrun as a security vulnerability. A bug has to be exploitable in the virtualisation use case to break guest isolation. According to a post by Red Hat developer Daniel P. Berrangé, the TCG emulator, the MSHV accelerator and some other accelerators, all VirtIO GPU code and USB controllers other than XHCI now sit outside the security boundary. On VirtIO GPU, Berrangé wrote that "3D support for VirtIO is too complex to have enough confidence" in its security at this time.

## Why it matters for your business

Companies that run QEMU and KVM in production, directly or through tools such as libvirt and Proxmox, should check their configurations against the new boundary. Bugs in excluded components can still be fixed, but they will not be handled as security vulnerabilities, so a guest with a VirtIO GPU or an older USB controller should be treated as less isolated. Teams that contribute to QEMU need to adopt the AI-used-for trailer and keep large AI-written patches out of their submissions for now.

Source: [Phoronix](https://www.phoronix.com/news/QEMU-AI-Changes), [QEMU commit on GitHub](https://github.com/qemu/qemu/commit/d16faf691ce428691e691dd700be0bb1f8980b17), [Patchew](https://patchew.org/QEMU/20260528073412.551117-1-pbonzini@redhat.com/)
