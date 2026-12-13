---
title: "Microsoft confirms Windows 11 Task Manager shows wrong CPU clock speeds"
description: "After the November KB5132057 preview update, Task Manager can show a frozen or low CPU speed. Microsoft says it is a display bug, not throttling."
cover: "/images/library/lib-hw-cpu-2/cover.webp"
coverAlt: "Processor module with its heat spreader"
coverCredit: "Photo: Thomas Schanz / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:HP-HP9000-PARISC-PA8000-CPU_005.jpg"
tags: [it-news, software, windows]
date: 2026-12-13 07:39
image: /articles/windows-task-manager-cpu-clock-bug/share.jpg
---
Microsoft has confirmed that Windows 11 Task Manager can show incorrect processor clock speeds after recent updates. The company added the problem to its Windows 11 known issues list on Saturday, 12 December, and says it is a reporting error only. Processors keep boosting normally, and real performance is not reduced.

The bug was first linked to KB5132057, the optional November 2026 preview update that moved Windows 11 to builds 26300.10075 (version 26H2) and 26200.10075 (version 25H2), according to Pureinfotech. Users report that the problem continues after later updates, including the December 2026 security update KB5135566.

## What users see

On affected machines, the "Speed" value in Task Manager's CPU performance tab stays fixed at the processor's base frequency, or at a low value, even when the chip is working hard. Tools such as HWiNFO and CPU-Z show normal boost behaviour on the same systems.

Microsoft's own description, as summarised by Pureinfotech, says that "affected devices might display the processor's base frequency or a fixed, low value". Reports involve both Intel and AMD processors, and Windows 11 versions 24H2, 25H2, 26H1 and 26H2 are listed as affected.

Wccftech reproduced the issue on an MSI Vector 16 HX gaming laptop with an Intel Core i9-14900HX. During a gaming session Task Manager reported 1.90 GHz while RivaTuner Statistics showed about 3.50 GHz. Wccftech also says the bug persisted after KB5143579, an emergency patch released on 10 December. The site's tester saw the same behaviour on Intel and AMD laptop processors.

## A month-long trail of reports

The first user report appeared on Microsoft's Tech Community forum on 23 November. On 4 December, the release notes for Windows 11 build 26340.10147 in the Experimental channel listed a similar issue as under investigation, Pureinfotech notes. Microsoft's formal acknowledgement followed this week.

Microsoft says a fix is planned for a future Windows update but has not given a date. The bug matters mostly because it is misleading. A user who sees a laptop stuck at 1.90 GHz could easily assume thermal throttling, a power plan problem or failing hardware, and start troubleshooting something that is not broken.

## Workarounds

Until a fix arrives, the simplest approach is to ignore the Task Manager speed reading and use a third-party monitor:

- HWiNFO64 shows correct frequencies plus detailed sensor data.
- CPU-Z shows the real clock speed of each core.
- ThrottleStop, recommended by Wccftech, reports correct speeds in any power mode.

Some users say that uninstalling KB5132057 restores correct readings. This is a user report, not a step Microsoft has confirmed or recommended, and removing an update also removes its security fixes.

## Why it matters for your business

IT teams often get tickets about "slow" computers based on Task Manager screenshots. This bug can generate false alarms across a whole fleet.

- Tell helpdesk staff that a low, frozen CPU speed in Task Manager on recently updated Windows 11 machines is a known display issue.
- Use HWiNFO or your endpoint monitoring tools to check real clock speeds before replacing hardware or changing power policies.
- Do not roll back security updates only to fix this cosmetic problem. Wait for Microsoft's fix and watch the Windows release health page.

Source: [Pureinfotech](https://pureinfotech.com/windows-11-task-manager-cpu-speed-bug/), [Wccftech](https://wccftech.com/windows-11-task-manager-bug-displays-underclocked-cpu-speeds/)
