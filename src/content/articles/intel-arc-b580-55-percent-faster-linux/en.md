---
title: "Intel Arc B580 is 55 percent faster on Linux than a year ago, Phoronix finds"
description: "The same graphics card and PC were tested with four Ubuntu software stacks. The gain comes from newer kernels, Mesa drivers and the Jay shader compiler."
cover: "/images/library/lib-hw-gpu-card-2/cover.webp"
coverAlt: "Passively cooled graphics card with HDMI output"
coverCredit: "Photo: Joydeep / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:ASUS_NVIDIA_GeForce_210_silent_graphics_card_with_HDMI.JPG"
tags: [it-news, hardware, linux]
date: 2027-01-02 07:34
image: /articles/intel-arc-b580-55-percent-faster-linux/share.jpg
---

Intel's Arc B580 graphics card runs 55 percent faster on Linux than it did with the software of a year ago. This is the overall result of a comparison that Michael Larabel published on Phoronix on December 31, 2026. The card and the computer stayed the same throughout, so the difference comes from the kernel and the graphics drivers.

Larabel's conclusion is brief: "the Intel Arc B580 performance is up by 55% over the past year."

## Four software versions, one PC

The test machine had an Intel Core Ultra 7 270K Plus processor and an Arc B580. It was tested in four configurations:

- **Ubuntu 25.10** with Linux 6.17 and Mesa 25.2, the starting point
- **Ubuntu 26.04 LTS** with Linux 7.0 and Mesa 26.2
- **Ubuntu 26.10** with Linux 7.3 and Mesa 26.2
- **Ubuntu 26.10, upgraded by hand** to a development version of Linux 7.5 and Mesa 26.3

According to Phoronix, Ubuntu 25.10 was the first release where Intel's B series cards worked well without extra effort. The comparison therefore does not start from a broken driver.

## The gains differ by program

Wccftech has summarized the charts. These are the main results at 4K resolution, comparing the newest stack with Ubuntu 25.10:

- **Cyberpunk 2077:** 30 to 40 percent faster, depending on the settings
- **HITMAN 3:** 44 percent faster on Ultra, at an average of 81.28 FPS
- **Vulkan ray tracing benchmark:** 2.36 times the earlier result

DDraceNetwork and YQuake2 also improved considerably. The gain in ParaView, a program for displaying scientific data, was smaller.

Batman: Arkham Knight went the other way. The game showed shader errors on the newest software and did not run faster. Its best result, 78.36 FPS, came from a standard Ubuntu 26.10. Larabel suspects a remaining bug in Jay, Intel's new shader compiler.

## Where the speed comes from

Jay was the reason for the test. A shader compiler translates the small programs used by games into instructions for the graphics chip. Jay has replaced the older BRW compiler by default since Mesa 26.3, and we [compared the two earlier](/articles/intel-jay-compiler-linux-gaming/).

The 55 percent should not be credited to Jay alone. The test covers a year of work on the kernel and on Mesa, and it does not separate the contribution of each part.

The figure also says nothing about Windows. ComputerBase tested [two years of Windows drivers](/articles/intel-arc-b580-two-years-drivers/) in December and measured an average gain of 16 percent in games without ray tracing. The games, settings and starting points were different, so the two numbers cannot be compared directly.

## What comes next

Larabel expects further optimizations in 2027. New hardware is also on the way, including Nova Lake processors with Xe3P graphics, and Linux support for it is being prepared in the same drivers.

Linux 7.5 was still in development during the test. Ordinary users will receive it only after its final release, and the results may change slightly by then.

## What it means for you

If you own an Arc B580 and use Linux, check your Mesa version before you think about a new card. You can see it with the command `glxinfo -B`. Jay is switched on by default from version 26.3.

Distributions with fast updates will deliver new versions first. On an Ubuntu LTS release it is safer to wait for the official hardware updates than to install a development kernel on a computer you need for work.

If a game shows visual errors after the update, as Batman: Arkham Knight did in this test, keep the older version at hand and report the problem to the Mesa project.

Source: [Phoronix](https://www.phoronix.com/review/intel-arc-battlemage-linux-2026), [Wccftech](https://wccftech.com/intel-arc-b580-gained-55-performance-in-one-year/)
