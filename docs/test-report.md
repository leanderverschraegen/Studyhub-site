# Test report

Written by: Leander Verschraegen

What you learned by watching people use your site. It is read by whoever decides whether the site can
go live, and later by whoever improves it.

## What was tested, and how

- **Task:** "Book a study room on a UGent campus for an upcoming date. Use made-up details."
- **Who took part:** Nobody else was watched; I completed the task myself using made-up details (first in a regular Chrome session and verified in a private window).
- **Success:** A study room is found, an upcoming time slot is picked, the booking form is submitted with made-up details, and the booking confirmation is reached without errors.
- **Version of the site:** The live site (`studyhub-site-khaki.vercel.app`).
- **Device and browser:** A laptop with Chrome (verified in a private window).
- **Place:** At home.
- **Date of the test:** 11 December 2026

## What we saw

| # | Behaviour (what you saw) | Interpretation (what you think it means) | Uncertainty (what you are not sure of) |
| --- | --- | --- | --- |
| 1 | During the self-test, finding a study room, selecting an upcoming time slot, and submitting the booking form worked smoothly, though the "Places" label on a time slot versus total room "Capacity" required a brief moment to compare before entering a group size. | Showing both room capacity and remaining places upfront makes availability clear, though "Places" on a slot versus total room "Capacity" can take a moment to distinguish for first-time visitors. | Whether an external student seeing the site for the very first time would hesitate in the same way; nobody else was watched in round one. |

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
| Watching an external student outside the team complete the booking flow | First-time users unfamiliar with the project might hesitate at labels or navigation paths that felt obvious during our own test. |
| Keyboard-only navigation and screen reader support on mobile | Students navigating without a mouse or using assistive technology might miss focus outlines or live form error announcements. |
