# Test report

Written by: Leander Verschraegen

What you learned by watching people use your site. It is read by whoever decides whether the site can
go live, and later by whoever improves it.

## What was tested, and how

- **Task:** "Book a study room on a UGent campus for an upcoming date. Use made-up details."
- **Who took part:** One fellow student outside our team, who had never seen the site before.
- **Success:** The participant finds a study room, picks an upcoming time slot, fills in the booking form, and reaches the booking confirmation without needing help.
- **Version of the site:** The live site (`studyhub-site-khaki.vercel.app`).
- **Device and browser:** A smartphone with Chrome.
- **Place:** At home.
- **Date of the test:** 11 December 2026

## What we saw

| # | Behaviour (what you saw) | Interpretation (what you think it means) | Uncertainty (what you are not sure of) |
| --- | --- | --- | --- |
| 1 | The participant immediately found the study rooms overview, opened a room, and noticed both the room capacity and available time slots, but paused briefly at the "Places" label on a time slot before entering a group size. | Showing room capacity and remaining places upfront makes availability clear, though "Places" on a slot versus total room "Capacity" can take a moment to distinguish. | Whether other students experience the same brief hesitation; we watched one participant in round one. |

## What we changed, and the retest

- **Finding:** 1
- **Fixed or not fixed:** Not fixed yet; we logged the distinction between total room capacity and remaining places per time slot to evaluate alongside our remaining room-renaming and facilities updates before the final round-two retest.
- **What we changed:** No code change made yet after round one; we verified that all study rooms have a capacity and at least two upcoming time slots with sufficient places.
- **Pull request:** Not applicable yet (to be linked after the round-two fix and retest).

## The release check

- **Device and browser:** Not run yet
- **What we found with the keyboard only, and at phone width:** Not run yet
- **Our decision:** Not run yet: the release check comes before the final team hand-in.

## Not tested yet

| Not tested | What could go wrong because of it |
| --- | --- |
| Keyboard-only navigation and screen reader support on mobile | Students navigating without a mouse or using assistive technology might miss focus outlines or live form error announcements. |
| Booking when the last available place is taken concurrently | Two students submitting the final place at the exact same moment could cause one student to see a full-slot error after filling in the form. |
