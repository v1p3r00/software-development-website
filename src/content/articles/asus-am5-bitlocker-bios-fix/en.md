---
title: "ASUS BIOS update fixes BitLocker prompts on AM5 boards"
description: "Beta BIOS 2102 covers 600 and 800-series boards."
cover: "/images/library/lib-hw-gpu-card/cover.webp"
coverAlt: "Graphics card for a desktop computer"
coverCredit: "Photo: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Sapphire-Radeon-HD-5570-Video-Card.jpg"
tags: [it-news, hardware, motherboards, security]
date: 2026-02-25 23:15
---

ASUS has released a new beta BIOS for its AM5 motherboards to fix a problem that made Windows ask for the BitLocker recovery key on every boot. Wccftech reported on 25 February 2026 that beta BIOS 2102 resolves the issue on 600 and 800-series boards for AMD Ryzen processors. ASUS acknowledged the problem in a thread on its ROG forum.

## What went wrong

Owners of ASUS AM5 boards reported that after updating the firmware, their PCs stopped at the BitLocker recovery screen at every start. BitLocker is the drive encryption built into Windows. When it detects a change in the boot environment it does not trust, it locks the drive and asks for a 48-digit recovery key. Users who did not have that key saved could lose access to their data.

According to Wccftech, the problem was reportedly caused by beta BIOS 2101. That version had brought AMD's AGESA 1.3.0.0a firmware to the boards.

## Usual fixes did not help

Many affected users tried the standard steps and still saw the prompt. These included turning off BitLocker before flashing the BIOS, going back to an older BIOS, flashing an earlier version again, clearing the TPM security chip, deleting the Secure Boot keys and doing a full CMOS reset. Wccftech wrote that the failure of these steps pointed to corrupted Secure Boot logs rather than a simple setting.

## The fix

The new beta BIOS 2102, listed as 2102/1642, keeps the AGESA 1.3.0.0a update from version 2101 and fixes the BitLocker prompts. Image captions in the report mention boards such as the ROG Strix X670E-E and the ROG Crosshair, Strix, ProArt and TUF X870 series.

## What users should do

Owners of ASUS AM5 boards who installed 2101 and see repeated recovery prompts should move to 2102. As a general rule, anyone using BitLocker should make sure the recovery key is saved, for example in their Microsoft account or on paper, and suspend BitLocker before any BIOS update. Since 2102 is still a beta, users who are not affected can wait for a final release.

Source: [Wccftech](https://wccftech.com/asus-rolls-out-new-bios-to-fix-bitlocker-recovery-issues-on-its-am5-motherboards/), 25 February 2026
