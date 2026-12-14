For teams; a learner working alone can delete this file.

# Design rationale

Written by: Leander Verschraegen, updated by Gijs Sevenois

Why your site looks and behaves the way it does. It is read by whoever changes the design later, so
they know what each choice protects.

## Sketches

- **Our sketches:** Wireframe sketches were made on paper for the home page and the study room detail page at phone width (390 px) and laptop width (1100 px) before adjusting the starter layout.
- **What we changed between them:** In our first sketch, the time slot list and the booking form were split across separate steps. In the second version, we placed the upcoming time slots directly above the booking form on the study room's detail page so students can see room capacity, available times, and the form in one continuous flow.

## Palette and type

Our palette is StudyHub's own, inspired by Ghent University: a deep study-blue for text, UGent blue for links and the keyboard focus, and a warm UGent yellow as our signature accent. All colours are design tokens in `src/app/(site)/globals.css`.

| Colour (its name and value) | What it is used for |
| --- | --- |
| `--color-canvas` (`#ffffff`) | Page background, so text stays easy to read |
| `--color-ink` (`#0b2545`) | Headings, body text, frames and the main buttons |
| `--color-ink-soft` (`#4b5b70`) | Secondary text such as taglines and helper labels |
| `--color-link` (`#1e64c8`) | Links and the keyboard focus ring (UGent blue) |
| `--color-yellow` (`#ffd200`) | Our signature colour (`--color-brand`): the solid offset behind framed cards and the marker on the current page |
| `--color-yellow-wash` (`#fff8d6`) | Background of the hero on the home page |
| `--color-blue-tint` (`#e8f0fb`) | Light background for secondary buttons and information notices |

| Text colour | Background colour | Contrast ratio | Measured with |
| --- | --- | --- | --- |
| `#0b2545` (ink) | `#ffffff` (canvas) | 15.39:1 | WebAIM Contrast Checker |
| `#4b5b70` (ink-soft) | `#ffffff` (canvas) | 6.93:1 | WebAIM Contrast Checker |
| `#1e64c8` (link) | `#ffffff` (canvas) | 5.66:1 | WebAIM Contrast Checker |
| `#0b2545` (ink) | `#fff8d6` (yellow wash, hero) | 14.40:1 | WebAIM Contrast Checker |
| `#4b5b70` (ink-soft) | `#fff8d6` (yellow wash, hero) | 6.49:1 | WebAIM Contrast Checker |
| `#1e64c8` (link) | `#e8f0fb` (blue tint) | 4.93:1 | WebAIM Contrast Checker |
| `#ffffff` (canvas) | `#0b2545` (ink, buttons) | 15.39:1 | WebAIM Contrast Checker |
| `#0b2545` (ink) | `#ffd200` (yellow) | 10.60:1 | WebAIM Contrast Checker |

Every pair passes WCAG AA for normal text (at least 4.5:1). The yellow is never used for running text on white: it only marks offsets, the current page and warnings, always together with a word.

- **Our fonts and sizes:** Figtree (SIL Open Font Licence) for headings and body text, loaded with `next/font` so it is served from our own site. Body text is 17 px (`1.0625rem`), labels 14 px, and headings grow with the window up to 72 px on the home page.
- **Why these colours and fonts fit our users:** UGent students recognise the university's blue and yellow, which makes StudyHub feel familiar and trustworthy as a campus service. Figtree is a friendly, very readable sans-serif with clear letter shapes, which helps students scan campus names, times and remaining places quickly between classes, also on a small phone screen.

## Layout at phone and laptop width

| Page | On a phone (390 px wide) | On a laptop (1100 px wide) |
| --- | --- | --- |
| Home (`/`) | One column: the tagline, title, intro and buttons first, then the hero photo below them. | Two columns in a yellow hero: StudyHub puts the photo on the left and the text on the right, unlike the starter. |
| Study rooms (`/rooms`) | The facility filter, then one column of study room cards, so every card fits without horizontal scrolling. | The filter, then the study room cards in a two-column grid, so students can compare rooms side by side. |
| Study room (`/rooms/[slug]`) | One column: the room's details and facilities, then the time slots and the full-width booking form. | The same order with more room: details and facilities above the time slots and the booking form. |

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

- **What differs from the starter:** Our own UGent-inspired palette (deep blue, UGent blue and yellow) instead of the course colours; the Figtree font instead of Hanken Grotesk; an open-book logo in the header instead of the bicycle; rounder corners on cards, buttons and panels; a yellow hero with the photo on the left on a laptop; study room cards in two columns on a laptop; and every page, admin label and booking message rewritten in study-room words (rooms, facilities, capacity, time slots).
- **What we kept from the starter, and why it fits our users:** We kept the card-based layout with thin frames and a solid offset, the single-page booking flow and the mobile-first spacing, because students usually book a study spot on their phone in under a minute and need immediate clarity without nested menus.
