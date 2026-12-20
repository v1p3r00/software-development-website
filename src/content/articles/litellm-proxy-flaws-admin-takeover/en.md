---
title: "LiteLLM proxy flaws let any valid API key take over the gateway and read provider keys"
description: "Five LiteLLM advisories, one rated CVSS 9.9, let holders of any virtual key reach admin control and steal master and provider keys. Fixes are out."
cover: "/images/library/lib-hw-server-2/cover.webp"
coverAlt: "Cables at the back of a server"
coverCredit: "Photo: Jemimus / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Server_cabling_-_IMG_3460.jpg"
tags: [it-news, security, ai, litellm]
date: 2026-12-20 07:40
image: /articles/litellm-proxy-flaws-admin-takeover/share.jpg
---

The maintainers of LiteLLM, a popular open-source gateway that companies use to route requests to OpenAI, Anthropic and other AI model providers, disclosed five security advisories on December 18, 2026. The most serious flaws let anyone holding a valid virtual key, even one restricted to a single model, take administrative control of the proxy and read the configured provider API keys and the master key. Fixed versions are 1.108.33, 1.112.9, 1.113.7 and 1.114.1.

None of the advisories has a CVE number. According to The Hacker News, four of them were under a two-week embargo, during which fixes were available only in the project's private registry.

## The critical bug: a mixed-case header

The worst issue, GHSA-6g5v-v6mm-qqfv, is rated critical with a CVSS score of 9.9. The GitHub advisory explains that the proxy reads the request body twice, once during authentication and again in the route handler. If a client sends a form Content-Type header written in mixed case, the authentication step treats the body as empty while the handler parses it as JSON. The checks that block fields a caller is not allowed to set therefore run against nothing.

As a result, any virtual key can make the proxy send requests to an address of the caller's choosing, including internal hosts, together with the configured provider API key. The caller can also read the proxy's environment variables, including the master key, the database URL and cloud credentials. "With the master key the caller has full admin access to the proxy," the advisory says, as quoted by The Hacker News. The bug was reported by a researcher using the handle jakored1.

Vero Security published a proof of concept and says it reported the issue to the maintainers on October 7. In a test setup, its researchers captured the provider and master keys, then used logging and guardrail features to copy gateway traffic and rewrite model responses into tool calls. Their demo shows an injected command opening a calculator in a Claude Code session on a test machine.

## An escalation chain and three more issues

A second advisory, GHSA-w3rf-r5cc-8jcg, scored 8.8, describes a chain that starts in the spend logs. With a database and default logging, some request fields are written to the logs without type checks, so a crafted value can alter the database query. A caller with any key can create a proxy_admin user, then add a custom_code guardrail whose code escapes its sandbox and runs commands as the proxy process. A related advisory, GHSA-pr9m-xfj5-j534, reaches the same injection step from a request that failed authentication. The project says "This advisory is not a separate vulnerability."

The remaining two cover spend forgery (CVSS 8.2), which can block all keys including the master key when a budget limit is set, and MCP OAuth discovery (CVSS 7.5), where the proxy trusts token endpoints from a server's discovery document and can be pointed at internal services or cloud metadata.

The advisories do not say whether any flaw has been exploited. The Hacker News notes that an earlier LiteLLM SQL injection, CVE-2026-42208, was exploited about 36 hours after disclosure in April.

## Stopgaps and checks

For teams that cannot upgrade at once, the maintainers list workarounds, each with a cost. A reverse proxy or load balancer can reject requests whose Content-Type is not lowercase. Setting disable_spend_logs and disable_error_logs to true and avoiding the custom_code guardrail blocks the escalation chain, but failed requests are no longer recorded. OAuth MCP servers should have their endpoints set explicitly. Upgrading does not remove access an attacker already gained, such as a new admin account.

## Why it matters for your business

LiteLLM often sits between internal apps, coding agents and paid AI accounts, and holds the keys to all of them. A compromise can leak provider keys, run up bills, expose prompts and let an attacker rewrite model answers. Companies running the proxy should upgrade to a fixed release now, review edge logs and spend logs for unexpected api_base or call_type entries, check for unknown admin users, and rotate the master key and provider keys if there is any doubt.

Source: [The Hacker News](https://thehackernews.com/2026/12/critical-litellm-proxy-flaws-enable.html), [GitHub Security Advisory](https://github.com/BerriAI/litellm/security/advisories/GHSA-6g5v-v6mm-qqfv)
