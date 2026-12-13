# Decision: analytics

Written by: Jonas Vossaert
Team: Team 15 – StudyHub
Date: 13 December 2026

## The question

The question: Should StudyHub measure how students use the website, and which analytics tool should we use?

The need or requirement behind it: We want to understand which pages students visit and whether they reach the booking confirmation page. Analytics is also a requirement of the integration project.

## Options considered

| Option | What it would give | What it would cost |
| --- | --- | --- |
| No analytics | No tracking or insight into website usage. | Free. |
| Vercel Web Analytics | Information about visitors, page views and popular pages. | Free within the Hobby plan limits. |

## The decision

We chose: Vercel Web Analytics.

What we installed, and where its settings are: We enabled the starter's existing analytics integration by adding NEXT_PUBLIC_ANALYTICS=vercel to the .env.production file in the repository. Analytics was also enabled in the Vercel project dashboard.

How we checked that it does what we expected: On 13 December 2026, we completed a test booking on the live StudyHub website. The Vercel Analytics dashboard showed an increase from 2 to 5 page views and recorded visits to a study room and the /booked confirmation page. We also checked the browser's Network tab and observed a successful view request with HTTP status 200, initiated by script.js.

Who took part in the decision: Vercel Analytics was selected as part of the team project plan. Jonas Vossaert implemented and tested the integration, with support from Emile Boudolf and Leander Verschraegen, the Vercel project owner.

## Why

Why we chose it: StudyHub is already hosted on Vercel, and the course starter includes the necessary analytics integration. This avoids setting up a separate analytics platform. Vercel's pricing documentation confirms that the Hobby plan includes up to 50,000 analytics events per month. Its privacy documentation also explains that the tool provides aggregated statistics without using cookies.

What this evidence cannot tell us: Page views do not explain why students leave the website or whether they are satisfied with the booking process. Visiting the confirmation page is useful evidence, but it is not an exact measurement of saved bookings.

## Consequences

Its cost in money and in time: No additional financial cost within the Hobby plan limits. The integration requires limited setup and occasional monitoring.

Who maintains it: The Vercel project owner maintains the dashboard and settings. The development team maintains the configuration in the repository.

What we give up: The Hobby plan has a one-month reporting window and does not support custom events. Analytics cannot provide an exact count of successful bookings. Collection may stop when the usage limit is reached.

How we could leave the tool later: Remove the analytics setting from .env.production through a pull request, deploy the updated website and disable Analytics in the Vercel dashboard.

The data it collects about our users, and whether it needs a cookie banner: Vercel collects information such as visited pages, referrers, approximate geographical location, browser and device type. It provides aggregated statistics without using analytics cookies. A cookie banner is therefore not needed solely for analytics cookies from this integration. However, applicable consent requirements for other tracking technologies must still be considered, and users should be informed through the privacy page.

## Facts read on

| Page | Its link | Read on |
| --- | --- | --- |
| Vercel Web Analytics – Getting started | https://vercel.com/docs/analytics/quickstart | 13 December 2026 |
| Vercel Web Analytics – Pricing | https://vercel.com/docs/analytics/limits-and-pricing | 13 December 2026 |
| Vercel Web Analytics – Privacy | https://vercel.com/docs/analytics/privacy-policy | 13 December 2026 |

## Review when

We should review this decision when website traffic approaches the free usage limit, when pricing or privacy requirements change, or when StudyHub needs more detailed information about completed bookings.
