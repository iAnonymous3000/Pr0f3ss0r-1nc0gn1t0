---
title: "Projects"
summaryDisclosure: "I work at Brave."
seoTitle: "Software, contributions and security guides"
description: "Software I build, changes I contribute to other projects and practical guides I write."
searchTerms: ["PrivacyPack", "GrapheneOS guide", "Kagi", "Ente Auth", "Kagi documentation", "dep-scan", "OWASP dep-scan"]
---

[Browser tooling](#browser-tooling) · [Local analysis](#local-analysis-tools) · [Contributions](#open-source-contributions) · [Guides](#guides-and-resources)

For software recommendations, see the [tools directory]({{< relref "/tools/_index.md" >}}). Read [investigations]({{< relref "/investigations/_index.md" >}}) for reports and responses from maintainers.

## Browser tooling

### Site Behavior Lab

I built [Site Behavior Lab]({{< relref "/projects/site-behavior-lab.md" >}}) to record what a website requests and stores under stated conditions. Read [the CDC example]({{< relref "/investigations/cdc-privacy-notice.md" >}}) to see how a manual check changed my interpretation.

### Brave Nightly Change Tracker

I work at Brave. My contributions there include [tooling for reviewing public changes to Brave Nightly]({{< relref "/projects/brave-nightly-change-tracker.md" >}}).

### Other projects

- [Zcash and Brave Wallet Tracker]({{< relref "/projects/zcash-brave-wallet-tracker.md" >}}) is a personal project that follows public evidence of support by platform and release channel.
- [Bookmark Pilot]({{< relref "/projects/bookmark-pilot.md" >}}) is an experimental browser extension that suggests a folder and a cleaner title when you save a page.

## Local analysis tools

### Trace

[Trace]({{< relref "/projects/trace.md" >}}) checks iPhone diagnostic archives for known spyware indicators in your browser. It separates missing coverage from a check that found no matches. I build on published research and indicators from Amnesty Security Lab, MVT, Citizen Lab, Kaspersky and Mandiant. [See the credits]({{< relref "/projects/trace.md" >}}#what-trace-builds-on).

### Metadata Remover

[Metadata Remover]({{< relref "/projects/metadata-remover.md" >}}) inspects and removes supported metadata locally. SecureInChat documents the version of my engine it incorporated.

### QRWarden

[QRWarden]({{< relref "/projects/qrwarden.md" >}}) is a pre-release QR inspector. It shows the contents of a code without visiting the destination.

## Open-source contributions

### Ente PrivacyPack contributions

In April and May 2026 I contributed [multiple alternatives per category](https://github.com/ente/privacypack/commit/699a15f06a3cb536bd5d5ce3dff53a69275c0c5b), [mobile builder and export layout changes](https://github.com/ente/privacypack/commit/0df66820147544a557184d8aaf2a18bc1187ebde), [response headers and runtime updates](https://github.com/ente/privacypack/commit/c21ac259e5c6b114cb2884a66393efc6f928a352), and [catalog validation and browser checks](https://github.com/ente/privacypack/commit/a251b32c1b65ea5dd56faa269ea60e79ec5819eb). In October, I [merged another contributor’s change](https://github.com/ente/privacypack/pull/246).

### Documentation for Kagi and dep-scan

I [added Ente Auth](https://github.com/kagisearch/kagi-docs/pull/366) as a cross-platform option in [Kagi’s two-factor authentication guide](https://help.kagi.com/kagi/privacy/two-factor-authentication.html). I also [updated a Docker command in the dep-scan README](https://github.com/owasp-dep-scan/dep-scan/pull/103).

### SimpleX server release v6.3.1

I [independently reproduced the server build]({{< relref "/projects/simplex-verification.md" >}}). The March 2025 [release notes](https://github.com/simplex-chat/simplexmq/releases/tag/v6.3.1) acknowledge my verification.

### Bitwarden security guide

Bitwarden linked to my account security guide and named me in its [February 2025 community spotlight](https://bitwarden.com/resources/feb-2025-spotlight-just-released-bitwarden-security-readiness-kit/).

### Hush Line

During my Northeastern capstone with Science & Design, I contributed policy text and requested a change to the tip submission flow. [Read the issue, the implementation and my contributions]({{< relref "/investigations/hush-line.md" >}}).

## Guides and resources

These guides are older references. The READMEs for my [iOS guide]({{< relref "/projects/ios-hardening-guide.md" >}}) and [GrapheneOS guide](https://github.com/iAnonymous3000/awesome-grapheneos-guide) were last edited in May 2024.

The README for my [GitHub hardening guide]({{< relref "/projects/github-hardening-guide.md" >}}) was last edited in June 2024, and the one for my [penetration testing checklist]({{< relref "/projects/pentest-checklist.md" >}}) in November 2024.

The archive below records when older guides were available. Check the linked project and its supported versions before applying older instructions.
