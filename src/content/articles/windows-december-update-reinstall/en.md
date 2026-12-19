---
title: "Microsoft: December Windows 11 update fails on some PCs, and a reinstall may be needed"
description: "KB5135566 fails with error 0x800f081f on some Windows 11 24H2, 25H2 and 26H2 PCs. If automatic repair does not help, Microsoft advises an in-place reinstall."
cover: "/images/library/lib-hw-laptop/cover.webp"
coverAlt: "Backlit laptop keyboard"
coverCredit: "Photo: Gre123gr / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Backlit_Laptop_Keyboard.jpg"
tags: [it-news, windows, microsoft]
date: 2026-12-19 07:35
image: /articles/windows-december-update-reinstall/share.jpg
---

Microsoft has confirmed that its December 2026 security update for Windows 11, KB5135566, fails to install on some PCs with error 0x800f081f. If the automatic repair that Microsoft pushes through Windows Update does not fix the problem, users may have to reinstall the current version of Windows to get updates working again, BleepingComputer and Wccftech reported on 17 and 18 December.

## What goes wrong

The issue affects Windows 11 version 24H2 and later, which includes 25H2 and 26H2. According to Microsoft, "Some devices fail to install this update and show error 0x800f081f." The update "might download successfully but the installation fails, sometimes after reaching 99%," the company wrote in a service alert tracked as WI1588828.

Microsoft says the problem can appear on devices that installed a Windows update released on or after 28 October 2026, such as the optional October preview update KB5127936. Microsoft acknowledged the bug after users reported it widely on the Microsoft Q&A forum and on Reddit.

## The fix: automatic repair first, then a reinstall

In an update to the Windows release health dashboard, Microsoft said affected devices can install the December update after an automatic repair delivered through Windows Update. Some PCs are fixed this way without any action from the user. Wccftech notes that Microsoft has marked the issue as mitigated, but there is no permanent fix yet and no timeline for one.

If a device is not repaired automatically, Microsoft recommends the "Fix problems using Windows Update" recovery option. It reinstalls the current version of Windows while keeping apps, personal files and settings. The steps are:

1. Open Start, then Settings, then System, then Recovery.
2. Under "Fix problems using Windows Update", select "Reinstall now".

If the "Reinstall now" button does not appear, Microsoft points to its support article on fixing issues by reinstalling the current version of Windows. An in-place reinstall can take a long time. One reader comment on BleepingComputer, not confirmed by Microsoft, said the repair took about three hours.

## A year of update problems

This is far from the first installation problem with Windows 11 updates in 2026. BleepingComputer lists several: in March Microsoft pulled the preview update KB5079391 over 0x80073712 errors. In May it fixed installation failures with 0x800f0922 errors affecting the May security update, KB5089549. A month later some upgraded 24H2 and 25H2 PCs could not install monthly updates. In November Microsoft confirmed that November security updates were failing on systems that had the October preview update installed.

## What comes next

Microsoft says it plans to resolve the issue in a future Windows update. Until then, PCs stuck on the error do not receive the December security fixes, which leaves them exposed to the vulnerabilities patched this month.

## Why it matters for your business

- Check update compliance reports for Windows 11 devices that report error 0x800f081f or have not installed KB5135566.
- Give the automatic repair time to run, then use the "Reinstall now" recovery option on devices that are still failing. Plan it outside working hours, since it can take hours.
- Pay special attention to machines that took the optional October preview update KB5127936. Consider holding back optional preview updates on production devices.
- Until the fix lands, treat stuck PCs as unpatched and limit their exposure where possible.

Source: [BleepingComputer](https://www.bleepingcomputer.com/news/microsoft/microsoft-warns-update-failures-may-require-a-windows-reinstall/), [Wccftech](https://wccftech.com/microsoft-says-some-windows-11-users-may-have-to-reinstall-the-operating-system-just-to-get-security-updates-working-again/)
