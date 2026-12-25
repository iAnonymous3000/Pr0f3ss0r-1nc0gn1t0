---
title: "How a forensic tool could miss iPhone shutdown logs"
exactSearchTerms: ["The iPhone logs a forensic tool missed"]
date: 2026-12-23
weight: 1
eventMonth: "July 2026"
description: "How a change in the way iOS saves shutdown records left a gap in Mobile Verification Toolkit."
summary: "I reported that Mobile Verification Toolkit could miss older iPhone shutdown logs in numbered files. A maintainer merged the fix within 24 hours. It shipped July 29, 2026."
searchTerms: ["MVT", "Mobile Verification Toolkit", "iOS 26", "shutdown.log", "sysdiagnose", "830", "834", "iPhone shutdown logs"]
evidence:
  - label: "Report"
    url: "https://github.com/mvt-project/mvt/issues/830"
  - label: "Fix"
    url: "https://github.com/mvt-project/mvt/pull/834"
  - label: "Release"
    url: "https://github.com/mvt-project/mvt/releases/tag/v2026.7.29"
---

A phone can save a record in exactly the place its operating system expects and still leave it out of a forensic report. That is what caught my attention when I looked at how Mobile Verification Toolkit (MVT) handled iPhone shutdown records.

## What I reported

On July 14, 2026, I [opened issue 830](https://github.com/mvt-project/mvt/issues/830). In an iOS 26 diagnostic archive, older shutdown events can move into numbered files as the phone writes new records. MVT looked for the current file, `shutdown.log`. If an event survived only in a numbered file, that check could miss it.

I also raised a second question. Would an identifier appended to a path prevent the tool from recognizing it?

## What changed, and where I was wrong

That same day, [MVT maintainer besendorf added support for the numbered files](https://github.com/mvt-project/mvt/pull/834). The maintainer also explained that the existing matching logic already handled the path format I had flagged. A regression test now covers that case.

I wrote the report. The maintainer wrote the fix and the tests. The change shipped in [MVT v2026.7.29 on July 29](https://github.com/mvt-project/mvt/releases/tag/v2026.7.29).

## Why the distinction matters

A search can return no matches because the event never happened, because the device no longer retains a record, or because the tool never read the file. The change addresses that last possibility for these logs. It tells us nothing about the outcome of any individual investigation.

I use the same distinction between a negative result and missing coverage in [Trace]({{< relref "/projects/trace.md" >}}).
