---
title: "Intel open-sources TSNC neural texture compression with up to 18x smaller texture sets"
description: "Intel released Texture Set Neural Compression under the MIT license. It packs full PBR texture sets into a small neural network and BC1 latents."
cover: "/images/library/lib-hw-gpu-card/cover.webp"
coverAlt: "Graphics card for a desktop computer"
coverCredit: "Photo: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Sapphire-Radeon-HD-5570-Video-Card.jpg"
tags: [it-news, open-source, game-development, graphics]
date: 2026-12-13 07:26
image: /articles/intel-tsnc-texture-compression/share.jpg
---

Intel has released Texture Set Neural Compression (TSNC), an open-source neural compression technology for real-time rendering, as what it called "an early Christmas gift to developers." Phoronix reported the release on Friday, 11 December. The code is on GitHub under the MIT license, and Intel says it can reduce the memory footprint of material textures by up to 18 times compared with uncompressed textures.

## Compressing the whole material at once

Modern games use physically based rendering (PBR), where every material is described by several texture maps: base color, normal, roughness, metalness, ambient occlusion and others. These sets take up disk space, streaming bandwidth, VRAM and GPU memory bandwidth.

Conventional block compression, such as the BC formats used in DirectX, handles each of those maps separately. According to Intel's developer page, TSNC instead encodes the whole texture set into a compact latent representation plus a small multi-layer perceptron (MLP), a simple neural network. At runtime, the application evaluates the MLP to reconstruct the channels it needs. The latent surfaces are stored in the BC1 format, so the GPU's existing texture sampling and filtering hardware can still be used.

## The numbers

Intel's example uses three 4096 by 4096 textures, with compression run on an Intel Core Ultra 9 285K processor:

- Uncompressed: 192 MB
- Conventional BC7, BC5 and BC1 compression: 40 MB, or 4.8 times smaller
- TSNC "High" preset: 20 MB, or 9.6 times smaller
- TSNC "Low" preset: 10.63 MB, or about 18 times smaller

Intel says the method keeps "practical visual quality", but its page gives no numerical quality measurements and no frame time figures.

## What is in the SDK

The release includes C and C++ APIs for compression and decompression, an HLSL API for decompressing inside shaders, and three command line tools: `tsnc_encoder`, `tsnc_decoder` and `tsnc_dump`, which inspects a bundle's header, network parameters and latent surfaces. There is also a graphical TSNC Editor for interactive compression, live previews and diagnostics.

The code is described as cross-platform, but the build scripts currently target Windows 11 and Direct3D 12. The minimum requirement is D3D12 with Shader Model 6.2, which Intel says covers virtually any D3D12 device.

Hardware-accelerated decompression uses the D3D12 LinAlg API on GPUs with matrix engines, such as Intel's XMX units. That path requires the DirectX 12 Agility SDK 1.621 and Shader Model 6.10. Intel's main focus is Arc B-Series graphics, and the company says the LinAlg sampling path was also validated on NVIDIA RTX 4000 and 5000 series and AMD RX 9000 series cards, possibly with vendor driver support. A fallback path based on fused multiply-add operations covers other hardware. According to Phoronix, most features also work on Arc A-Series GPUs.

Intel's page points to a 2025 research paper by Belcour and Benyoub on hardware accelerated neural block texture compression as related work.

## Why it matters for your business

For game studios and anyone shipping real-time 3D, such as visualization, digital twin or training software, texture data is often the largest part of a download and a common cause of VRAM limits. An MIT-licensed tool can be tested and integrated without licensing negotiations. Teams should benchmark TSNC on their own assets before adopting it, since Intel has not published quality metrics or performance numbers, and check how the runtime cost of the neural decoder fits their frame budget on the GPUs their users actually own.

Source: [Phoronix](https://www.phoronix.com/news/Intel-Texture-Set-Neural-TSNC), [Intel](https://www.intel.com/content/www/us/en/developer/topic-technology/gamedev/tsnc.html)
