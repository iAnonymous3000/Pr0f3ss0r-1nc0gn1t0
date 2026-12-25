---
title: "Asking before a photo app looks up a place name"
shortTitle: "Photo location in Loupe"
date: 2026-12-23
weight: 3
role: "Recommended"
eventMonth: "June 2026"
description: "My recommendation about location lookups and the choice Mysk added in Loupe 1.0.1."
summary: "I suggested asking before turning photo coordinates into a place name. Mysk added a first-use prompt and a setting in Loupe 1.0.1."
searchTerms: ["Loupe", "Mysk", "photos", "reverse geocoding", "location consent"]
---

Seeing a pair of coordinates in a photo and seeing the name of a town can look like two ways of showing the same information. Behind the second display is an extra step. The app has to look up a name for that location.

## The choice I wanted to see

In June 2026, I suggested that Loupe ask before making that lookup. A person might want to inspect what a photo contains without asking the app to do anything else with its location.

## What changed in Loupe {#mysks-response}

The [Loupe 1.0.1 implementation](https://github.com/mysk-research/loupe/commit/2262efd4456ecba802e1c69f6012859b92eec969) adds a first-use prompt and a setting so the user can change their mind later. See also [Mysk’s announcement](https://x.com/mysk_co/status/2065257192735846516).

Mysk implemented the change. My contribution was the recommendation. These records document a change in user control. They do not establish that anyone’s GPS coordinates had leaked.
