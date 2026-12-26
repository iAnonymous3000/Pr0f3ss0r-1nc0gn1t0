---
title: "Whonix"
description: "Tor routing for the Whonix Workstation. Apps on the host computer connect separately."
date: 2026-04-22T00:00:00-07:00
draft: false
image: "/images/tools/whonix-logo.svg"
linkToTool: "https://www.whonix.org/"
---
[Whonix normally runs in two virtual machines](https://www.whonix.org/wiki/Dev/Technical_Introduction). The Workstation sends its traffic through the Gateway, which runs Tor. Apps on the [host operating system](https://www.whonix.org/wiki/Warning) do not automatically use that route.
- Split Gateway and Workstation architecture
- Strong protection against IP leaks from applications
- Tor stream isolation for better compartmentalization
- Debian and Kicksecure-based hardening
- Especially strong when paired with Qubes OS
