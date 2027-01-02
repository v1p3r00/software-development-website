---
title: "Maker builds a Christmas tree robot that drives away from the cat"
description: "A Raspberry Pi 5, one camera and three special wheels let the tree recognise the cat, map the room and come when called. The software is mostly open source."
cover: "/images/library/lib-maker-raspberry-2/cover.webp"
coverAlt: "Raspberry Pi board seen from above"
coverCredit: "Photo: Lucasbosch / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Raspberry_Pi_B%2B_top.jpg"
tags: [it-news, maker, robotics]
date: 2027-01-02 07:03
image: /articles/christmas-tree-robot-avoids-cat/share.jpg
---

A maker known as yesotech has turned a family Christmas tree into a mobile robot that can move away from a cat. Hackaday presented the project on December 31, 2026. The cat kept climbing the tree, so the tree got wheels, a camera and a Raspberry Pi 5.

The fully decorated tree finds its way around the room, recognises the cat and also comes when its owner calls it.

[Video: the Christmas tree robot by yesotech](https://www.youtube.com/watch?v=nYnUcbK_zQU)

## What is under the branches

The base has three omniwheels driven by servo motors. An omniwheel has small rollers around its edge, so the robot can move sideways without turning first. That is useful in a living room full of furniture.

The design uses the open AlohaMini2 project, which builds on LeRobot, a robotics library from Hugging Face. The main parts are:

- a Raspberry Pi 5 that runs the software
- one camera near the middle of the tree
- a driver board and three servo motors
- a 5,000 mAh lithium polymer battery

The position of the camera matters. A tree sways when it moves, and the sway is greatest at the top. Halfway up, the picture is steadier.

## How the tree sees the cat

The robot has no laser scanner. It works out everything from the picture of one ordinary camera, in several steps.

1. **Recognition:** the DINOv2 model finds the cat in the picture.
2. **Distance:** Depth Anything V2 estimates how far away each part of the picture is.
3. **Floor:** an algorithm called RANSAC finds the plane of the floor. Whatever sticks out of it is an obstacle.
4. **Map:** the software follows distinctive points between frames, works out its own movement and draws a map of free and occupied space.
5. **Route:** the planner picks a path and allows for the width of the branches.

Steps three and four are part of what robotics calls SLAM, which means building a map and finding your own position in it at the same time. Robot vacuum cleaners solve a similar task.

Small errors add up along the way. If the depth estimate is wrong, the map is wrong too, and the tree plans a poor route. According to Hackaday, that is why fixing even minor bugs was important.

## Did it work

The tree can be summoned and it arrives, although it seems to like staying near grandma. The cat does not look very impressed. One reader wrote under the article that their own cat would treat the escape as a game.

Hackaday does not give the total price, the building time or how long the battery lasts. It does not mention published code for the whole tree either, but the main building blocks are available on GitHub.

## What it means for you

You do not need a Christmas tree to use this idea. The same base can carry a plant that follows the light or a small table. A good order of work is to get the wheels moving by remote control first, then add the camera and only then the map.

Think about safety before you build something similar:

- Put the heavy parts as low as possible so the robot does not tip over.
- Use a low speed and add a physical switch that cuts the power.
- Charge lithium batteries under supervision and protect them from knocks and bites.
- Do not run mains-powered lights on a moving tree. A cable can get caught in the wheels.
- Keep glass ornaments away from animals and children.

If your only goal is to protect the tree, fixing it to a wall or putting a barrier around it is easier. The robot is more fun, and you learn about image recognition and navigation while you build it.

Source: [Hackaday](https://hackaday.com/2026/12/31/christmas-tree-evades-cat-uses-its-motors-to-travel-the-world/), [LeRobot](https://github.com/huggingface/lerobot), [AlohaMini](https://github.com/liyiteng/AlohaMini)
