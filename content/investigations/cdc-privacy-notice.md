---
title: "What an automated check missed in the CDC privacy notice"
shortTitle: "Site Behavior Lab"
date: 2026-12-23
weight: 2
role: "Built and corrected"
eventMonth: "December 2026"
summaryDisclosure: "I develop Site Behavior Lab and work at Brave."
description: "I followed the links in a privacy notice and found the disclosure my automated check had missed."
summary: "My scanner found Google Analytics requests during a visit to the CDC website. I found the disclosure one link beyond the page it checked."
homeSummary: "My scanner recorded Google Analytics requests on the CDC website. I corrected my interpretation after finding the disclosure on a page linked from the privacy notice."
searchTerms: ["Site Behavior Lab CDC", "Google Analytics", "privacy notice"]
---

A single page is a convenient boundary for a scanner. A privacy notice can extend across several pages. That difference changed how I interpreted a [Site Behavior Lab report on the CDC website](https://sitebehavior.org/investigate/cases/cdc/).

## The observation

On December 19, 2026, one automated desktop visit recorded two requests associated with Google Analytics. Global Privacy Control and simulated blocking were off. The visit did not interact with a consent prompt.

The automated text check found no match for Google Analytics in the [main privacy notice](https://www.cdc.gov/other/privacy.html). It was tempting to read those two results together and conclude that the site had omitted a disclosure.

## The correction

On December 20, I followed the notice’s links. A [separate CDC page listing third-party services](https://www.cdc.gov/other/third-party-pages.html) names Google Analytics. I documented that follow-up alongside the original observation.

The requests are still part of the record. What changed was the interpretation. With only the first page in hand, the most I could say was that the automated check found no match in the text it examined.

## What the record cannot tell us

This visit cannot tell us what a service retained, how another visitor’s browser would behave or whether a legal obligation was met. The useful question for a reviewer is which pages the check included.

I develop [Site Behavior Lab]({{< relref "/projects/site-behavior-lab.md" >}}) and work at Brave. This visit did not use the tool’s Brave filter-list simulation.
