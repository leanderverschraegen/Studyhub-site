# Test report

Written by: Leander Verschraegen and Niels

What you learned by watching people use your site. It is read by whoever decides whether the site can
go live, and later by whoever improves it.

## What was tested, and how

- **Task:** "Book a study room for a group of 4 students, on the first day that has a free time slot. Use made-up details."
- **Who took part:** Nobody outside the team was available; we completed the task ourselves in a private browser window, reading only what appeared on screen.
- **Success:** A study room with sufficient capacity is found, the first available upcoming time slot is selected, the booking form is submitted with 4 students and made-up details, and the booking confirmation is reached without help.
- **Version of the site:** The live site (`studyhub-site-khaki.vercel.app`).
- **Device and browser:** A laptop with Chrome in a private window.
- **Place:** At home.
- **Date of the test:** 11 December 2026

## What we saw

| # | Behaviour (what you saw) | Interpretation (what you think it means) | Uncertainty (what you are not sure of) |
| --- | --- | --- | --- |
| 1 | After clicking **Study rooms** in the main menu, the banner at the top of `/rooms` still read "Bring your bicycle to the clinic for a check or a repair. Book a time slot first, so we are ready for you.", causing a pause to verify whether the page was actually for booking study rooms. | Leftover placeholder text from the bicycle starter template undermines trust and makes first-time visitors doubt they are on the right page. | Whether an external student unfamiliar with the starter template would abandon the page immediately or continue scrolling to the study room cards. |
| 2 | On the study room detail page, each time slot displays remaining "Places" while the booking form asks "How many students (optional)", requiring a quick check to confirm that 4 students fit in the chosen slot. | The link between remaining places per slot and the group size input works, though clearer helper text could make group capacity checks faster. | Whether other groups of 4 or more students hesitate at the optional group size field; only one self-test session was run in round one. |
| 3 | During the retest on 14 December 2026, the participant initially needed some time to find where to look for a study room but successfully completed the booking. | The booking process works, but the initial navigation could be clearer for new users. | Whether other first-time users experience the same difficulty. |

## What we changed, and the retest

- **Finding:** 1
- **Fixed or not fixed:** Fixed, because leftover bicycle-repair text on the main study rooms overview directly confuses students trying to book a room.
- **What we changed:** Replaced the bicycle-repair intro paragraph on `/rooms` with clear StudyHub instructions explaining how to find and book a UGent study space or group room.
- **Pull request:** #11
- - **Retest:** On 14 December 2026, a participant outside the project team tested the live website in Ghent using an iPhone XR with Google Chrome. The participant was asked to book a study room for a group of four students on the first day with an available time slot, using made-up details. At first, the participant needed some time to figure out where to look for a study room. However, the booking was completed successfully. The primary task works, although the initial navigation could be clearer.

## The release check

- **Device and browser:** Run on 14 December 2026 by Gijs on the live site, on a Windows laptop in a Chromium-based browser at laptop width, and at phone width (390 px, in the browser's device emulation).
- **What we found with the keyboard only, and at phone width:** Both tasks completed with the keyboard only (Tab, Shift+Tab, the arrow keys, Space and Enter). Task 2: on `/rooms`, the arrow keys chose "Whiteboard and group tables" in the filter and Enter on "Show rooms" listed 2 rooms. Task 1: from a room's "Book a time slot" link, Space chose a time slot, the fields were typed in, and Enter on "Book this slot" showed "Booking saved" (a test booking with T15-M4WR in the name). The blue focus ring was visible on every link, field and button. At 390 px no page needed horizontal scrolling (home, `/rooms`, the filtered list, a room's page and the confirmation). Found: the confirmation page still says "Clinic" and "Back to the clinic", words from the starter.
- **Our decision:** Release, with a named follow-up: replace "Clinic" with "Study room" on the booking confirmation page, and test both tasks with a screen reader on a phone.

## Not tested yet

| Not tested | What could go wrong because of it |
| --- | --- |
| Watching an external student outside the team complete the booking flow | First-time visitors who did not help build the site might struggle with labels or navigation paths that felt clear to us. |
| Keyboard-only navigation and a screen reader on a phone | Students navigating without a mouse or using assistive technology might miss focus indicators or live validation messages. |
