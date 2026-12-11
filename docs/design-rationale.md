For teams; a learner working alone can delete this file.

# Design rationale

Written by: Leander Verschraegen

Why your site looks and behaves the way it does. It is read by whoever changes the design later, so
they know what each choice protects.

## Sketches

- **Our sketches:** Wireframe sketches were made on paper for the home page and the study room detail page at phone width (390 px) and laptop width (1100 px) before adjusting the starter layout.
- **What we changed between them:** In our first sketch, the time slot list and the booking form were split across separate steps. In the second version, we placed the upcoming time slots directly above the booking form on the study room's detail page so students can see room capacity, available times, and the form in one continuous flow.

## Palette and type

| Colour (its name and value) | What it is used for |
| --- | --- |
| `--bg` (`#ffffff`) | Main page background for high readability |
| `--ink` (`#0f172a`) | Primary headings and body text |
| `--muted` (`#475569`) | Secondary metadata such as campus subtitles and helper labels |
| `--surface-mint` (`#e6f7f5`) | Hero banner and study room highlight cards |
| `--accent-navy` (`#0f294a`) | Primary action buttons (`Study rooms`, `Book a room`) and active borders |
| `--accent-coral` (`#fca5a5` / `#ef4444`) | Card shadow accents, status pills, and validation alerts |

| Text colour | Background colour | Contrast ratio | Measured with |
| --- | --- | --- | --- |
| `#0f172a` | `#ffffff` | 17.9:1 | WebAIM Contrast Checker |
| `#0f172a` | `#e6f7f5` | 16.4:1 | WebAIM Contrast Checker |
| `#ffffff` | `#0f294a` | 14.5:1 | WebAIM Contrast Checker |

- **Our fonts and sizes:** System geometric sans-serif (`ui-sans-serif, system-ui, sans-serif`) with `16px` (`1rem`) body text, `14px` (`0.875rem`) metadata pills and form labels, and `32px–48px` bold display headings for page and room titles.
- **Why these colours and fonts fit our users:** UGent students often check room availability quickly between classes on both smartphones and laptops. High-contrast navy text on clean white and soft mint backgrounds avoids visual fatigue and keeps campus names, opening hours, and available spots scannable at a glance.

## Layout at phone and laptop width

| Page | On a phone (390 px wide) | On a laptop (1100 px wide) |
| --- | --- | --- |
| Home (`/`) | Single-column stacked layout: the hero title, intro text, and primary button stack vertically above the hero visual, followed by a single column of study room cards and a stacked footer. | Two-column hero banner with text on the left and image on the right, followed by a multi-column grid of study room cards and a horizontal navigation bar. |
| Study rooms overview (`/rooms` or `/clinics`) | Single-column list of study room cards so each room's campus, day, hours, and capacity fit without horizontal scrolling. | Two-column card grid with generous spacing so students can compare multiple UGent campus rooms side by side. |
| Study room detail (`/rooms/[slug]` or `/clinics/[slug]`) | Single-column flow: room header and capacity first, followed by the upcoming time slots and the full-width booking form below so inputs are easy to tap with one thumb. | Balanced layout pairing the room's campus details, facilities, and capacity with the available time slots and inline booking form on one screen. |

## The principles we applied

| Principle | What we did | Where it shows on our site |
| --- | --- | --- |
| Visibility of system status | We show each study room's opening day, hours, maximum capacity, and exact remaining places per upcoming time slot. | On every study room card on the home/overview page and inside the time slot selector on each room's detail page. |
| Error prevention | We disable or exclude past/full slots, validate email format and required fields before saving, and check remaining places on the server during booking. | In the booking form on each study room's detail page when choosing a time slot and group size. |
| Fitts's Law | Primary navigation links, room cards, time slot choices, and the submit button have large, padded tap targets with clear borders. | In the top navigation bar, the `Book a room` call-to-action buttons, and the full-width form controls on mobile. |
| Signifiers | Interactive buttons use high-contrast navy fills or rounded pill borders, while status notices combine clear text labels (`NOT OPEN YET`, `GOOD TO KNOW`) with distinct background tints rather than relying on colour alone. | Across the hero CTA, navigation pills, notice banners, and booking form submit button. |

## Forms and feedback

**Form:** Study room booking form on each study room's detail page (`/rooms/[slug]` or `/clinics/[slug]`)

| State | What the user sees |
| --- | --- |
| Empty | An available upcoming time slot can be selected; Name, Email, and What you will work on (and group size where enabled) are required and empty, ready for input. |
| Pending | After clicking `Book a room`, the submit button is disabled and shows a submitting state so the student does not send the booking twice. |
| Invalid | If a required field is blank, the email format is invalid, or group size is out of bounds, the submission is blocked and an inline error message explains what to fix while keeping the entered values. |
| Full | If the chosen time slot runs out of places before submission completes, the booking is refused with a clear message stating the slot is full while keeping the student's entered details intact. |
| Failed | If a network or server error interrupts the request, an error notice tells the student the booking could not be saved and asks them to try again without clearing their inputs. |
| Repeated | Submitting the same booking request twice for the same slot is detected and prevented so the student is not double-booked, showing a clear notice of the existing booking. |
| Saved | A confirmation panel replaces or follows the form, clearly stating that the study room slot is booked along with the room name, chosen date/time, and student details. |

## What makes it our own

- **What differs from the starter:** We replaced all bicycle repair and workshop concepts with UGent campus study spaces (`StudyHub`), added a `Capacity` field per room so students see how many people fit, added `Facilities` and group size options, and rewrote every page, admin label, and booking message into clear study-room terminology.
- **What we kept from the starter, and why it fits your users:** We kept the starter's clean card-based layout, single-page booking flow, and responsive mobile-first spacing because students typically reserve a study spot on their phone in under a minute and need immediate clarity without nested menus.**
