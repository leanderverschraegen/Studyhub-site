# Decision: an integration

Written by: Jonas Vossaert
Team: Team 15 – StudyHub
Date: 13 December 2026

## The question

The question: Should StudyHub integrate an interactive map to help students locate the UGent campus area?

The need or requirement behind it: Students need geographical information to find their study locations. The integration also fulfils the project requirement for an external service.

## Options considered

| Option | What it would give | What it would cost |
| --- | --- | --- |
| No integration | Location information as text, without an interactive map. | Free, but users must search for the location themselves. |
| OpenStreetMap | An interactive map with a location marker, zoom controls and an external map link. | No direct financial cost, with limited development and maintenance time. |

## The decision

We chose: An OpenStreetMap integration on the Contact page.

What we installed, and where its settings are: We added an OpenStreetMap iframe to src/app/(site)/contact/page.tsx, following recipe R11. The location coordinates and map settings are defined in the iframe URL. An external link to OpenStreetMap was also added.

How we checked that it does what we expected: On 11 December 2026, we tested the map locally at desktop dimensions of 1100 × 678 px and mobile dimensions of 390 × 678 px. The map, location marker, zoom controls and external link were displayed correctly. After all eight pull request checks passed, the integration was merged and the live Contact page was checked. The Privacy page was also updated.

Who took part in the decision: OpenStreetMap was selected as part of the team project plan. Jonas Vossaert implemented and tested the integration, with support from Emile Boudolf.

## Why

Why we chose it: OpenStreetMap provides an interactive map without requiring an additional account or API key for this implementation. Its documentation explains how maps can be embedded using an iframe. The integration is also relatively simple to maintain and provides more geographical context than a written location alone.

What this evidence cannot tell us: We cannot determine how often students will use the map or whether it helps them find their study location more efficiently. The map also does not display every individual study room.

## Consequences

The accounts it needs, and its cost in money and in time: No additional account or API key is required. There is no direct financial cost for this implementation, provided the service's usage policies are respected.

Who maintains it: The StudyHub development team maintains the iframe, location coordinates and external link. OpenStreetMap maintains its mapping service.

What we give up: We depend on an external service and have limited control over the appearance, availability and functionality of the embedded map.

How we could leave the service later: Remove the iframe and external map link from src/app/(site)/contact/page.tsx, update the Privacy page and deploy the changes. The written location information can remain.

The personal data that leaves our site, and whether it needs a cookie banner: OpenStreetMap receives the visitor's IP address and may receive browser and request information when the map loads. This is disclosed on the Privacy page. No separate cookie banner was added for the map. Whether consent is required depends on the cookies and tracking technologies actually used by the embedded service, which should be checked before public use beyond this practice project.

What happens to our site when the service is down: The interactive map may become unavailable, but the Contact page, written location information and booking functionality are designed to remain available.

## Facts read on

| Page | Its link | Read on |
| --- | --- | --- |
| OpenStreetMap – Export and embedding | https://wiki.openstreetmap.org/wiki/Export_tab | 13 December 2026 |
| OpenStreetMap Foundation – GDPR Privacy Statement | https://osmfoundation.org/wiki/GDPR_Privacy_Statement | 13 December 2026 |
| OpenStreetMap Foundation – Tile Usage Policy | https://operations.osmfoundation.org/policies/tiles/ | 13 December 2026 |
| OpenStreetMap Foundation – Services and tile users privacy FAQ | https://osmfoundation.org/wiki/Services_and_tile_users_privacy_FAQ | 13 December 2026 |

## Review when

We should review this decision when StudyHub adds new campus locations, when OpenStreetMap changes its usage or privacy policies, or when the map becomes unreliable or insufficient for users' needs.
