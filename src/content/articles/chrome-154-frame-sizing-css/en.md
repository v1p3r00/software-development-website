---
title: "Chrome's native responsive iframes still lack Firefox and Safari support as security questions linger"
description: "Chrome 154's frame-sizing CSS property lets iframes size to their content, but only Chromium browsers support it and reviewers warn about data leaks."
cover: "/images/library/lib-hw-monitor/cover.webp"
coverAlt: "Gaming monitor showing a test pattern"
coverCredit: "Photo: Lucasbosch / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:EIZO_Foris_FG2421_VGA_computer_monitor_displaying_test_pattern.png"
tags: [it-news, web-development, software, browsers]
date: 2026-12-09 07:02
---

Web developers have waited years for iframes that resize to fit their content without JavaScript workarounds. Chrome 154 delivered that with a new CSS property, `frame-sizing`, but more than two months after release the feature still works only in Chromium-based browsers, and standards reviewers have raised security concerns. InfoQ looked at the state of adoption in a report published on 7 December.

Chrome 154 and Microsoft Edge 154 shipped the feature to the stable channel on 22 September 2026, with Edge matching Chrome's implementation the same day. Firefox and Safari have not shipped it, and Mozilla and WebKit gave no signal positions on Chrome's intent to ship. For now, sites that need responsive embeds in every browser still have to rely on scripts that send size updates through `postMessage`.

## How it works

The embedding page sets the `frame-sizing` property on the iframe. The allowed values are `auto`, `content-width`, `content-height`, `content-inline-size` and `content-block-size`. A typical rule from Chrome's documentation sets the iframe to full width and lets its height follow the content:

```css
.embed {
  width: 100%;
  frame-sizing: content-height;
}
```

The embedded document has to opt in with a meta tag in its head:

```html
<meta name="responsive-embedded-sizing" content="allow-origins=*">
```

For cross-origin embeds, `allow-origins` can list specific publisher origins instead of a wildcard. The embedded page reports its size after load, and when its layout changes later it calls `window.requestResize()`. The specification is being drafted in the CSS Box Sizing Module Level 4.

## Security concerns and migration problems

During the W3C Technical Architecture Group review in July, Microsoft's Daniel Clark said the iframe opt-in is not scoped, so it could leak information to a malicious embedding site. He suggested that browsers warn developers when the feature is used without `frame-ancestors` or `X-Frame-Options` protection. WHATWG editor Anne van Kesteren warned in the CSS Working Group tracker that the meta tag approach is also open to cross-site scripting. Chrome's documentation describes an origin allowlist, but InfoQ notes that it is unclear how the review issue was resolved.

Practical migration has its own traps. A WordPress core ticket on oEmbed found that if the host page adds `frame-sizing` but the embedded page lacks the meta tag, the iframe silently falls back to the 150-pixel default height and cuts off content. The contributor concluded that the old `postMessage` shims have to stay in place during the transition. The Chrome team recommends progressive enhancement with feature queries for teams moving away from the popular iframe-resizer library. Metabase has merged an opt-in change for its dashboard embeds but kept iframe-resizer as the default.

## Why it matters for your business

Any business that embeds widgets, dashboards, payment forms or third-party content will eventually be able to drop fragile resizing scripts. For now the safe path is to use `frame-sizing` as an enhancement for Chrome and Edge users, keep the existing JavaScript fallback for Firefox and Safari, and combine the opt-in with `frame-ancestors` rules so embedded pages do not leak information to unknown sites.

Source: [InfoQ](https://www.infoq.com/news/2026/12/chrome-154-iframe/), [Chrome for Developers](https://developer.chrome.com/blog/responsive-iframes), [W3C TAG review](https://github.com/w3ctag/design-reviews/issues/1223)
