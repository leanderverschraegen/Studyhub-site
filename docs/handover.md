# Hand-over

Written by: Jonas and Emile

Team: Team 15 – StudyHub

## Who owns what

- **Live site:** https://studyhub-site-khaki.vercel.app/
- **Repository:** https://github.com/leanderverschraegen/Studyhub-site
- **Admin screen:** https://studyhub-site-khaki.vercel.app/admin

| Service | What it holds | Owner (account name, not the password) |
| --- | --- | --- |
| GitHub | The code | leanderverschraegen |
| Vercel | The live site and its settings | leanderverschraegen |
| Neon | The database (connected through Vercel) | leanderverschraegen |
| Vercel Blob | The images | leanderverschraegen |

| Responsibility | Owner (a role) | Who can log in | Last tested |
| --- | --- | --- | --- |
| Content | CMS editors | All six team members through /admin | 13 December 2026 |
| Access | Project owner | All six team members through shared password-protected access | 15 December 2026 (password protection verified) |
| Updates | Development team | All six team members through GitHub | Never (no security update test documented) |
| Monitoring | Project owner | Project owner through Vercel | 13 December 2026 |
| Backup and restore | No role yet (database recovery responsibility must be assigned) | Project owner through Neon | Never (no restore test documented) |
| Ownership | Project owner | leanderverschraegen | Never (no ownership transfer tested) |

- **Who edits which content in `/admin`:** All six team members have access to the admin screen and can maintain pages, study rooms, facilities and available time slots within their permissions.

- **How a new editor gets an account:** The project owner grants access to the password-protected admin screen. The shared password should be changed when a team member no longer requires access.

- **What needs a developer:** Changes to the booking logic, filters, navigation, content model, external integrations, website design and software security updates require a developer.

The project owner manages the service accounts and production settings. Secrets remain in Vercel's settings and local `.env.local` files.

## Left out, and in which order

1. **Privacy verification (R8):** Verify that the privacy information is accessible before booking and that no public page exposes a student's e-mail address. This is important before the site is used with real personal information.

2. **Booking confirmation wording:** Replace the remaining references to "Clinic" and "Back to the clinic" reported during the release check on 14 December 2026. These words may confuse students after making a reservation.

3. **Accessibility testing (R7):** Verify that all booking fields have visible labels and update the requirement result following the successful keyboard-only booking test on 14 December 2026. Both tasks should also be tested with a screen reader on a phone.

4. **Clearer initial navigation:** Improve the guidance for first-time visitors. During the retest on 14 December 2026, the participant initially needed some time to find where to look for a study room.

5. **Capacity filter (R4):** Allow students to filter study rooms by group size. Without this feature, students must check room capacities individually.

6. **Clearer group size instructions:** Explain the relationship between the number of remaining places in a time slot and the number of students entered in the booking form.

7. **Location filter (R5):** Allow students to filter study rooms by campus or location. Without this feature, students must check the location of each room individually.

- **What does not work yet, or could break:** The capacity and location filters have not been built. Privacy verification and mobile screen reader testing remain incomplete. Neon provides a 6-hour recovery history, but no snapshots or scheduled snapshots are currently configured, and no restore test has been documented. Dependabot alerts are disabled and automated code scanning is not configured. External services may become temporarily unavailable or reach their usage limits. The service accounts are also owned by one team member, which creates a dependency on that person.

- **What to do about it:** Complete the outstanding tests, assign responsibility for database backups and establish a recovery procedure. Perform a restore test using test data rather than the production database. Review the security settings and enable dependency alerts where appropriate. Arrange the transfer of service ownership to the future site owner when necessary. Address the remaining usability improvements in the order listed above.

## How you will know it works

- **Weekly bookings:** Count saved bookings in `/admin` every week. If there are 0 bookings despite at least 10 visits to the study rooms overview during that week, the project owner should perform a test booking and investigate the booking process.

- **Study room visits:** Check page views for `/rooms` in Vercel Web Analytics every week. If there are 0 visits despite at least 10 homepage views during that week, the project owner should check the website navigation and the Analytics integration.

- **Booking functionality:** Perform a test booking using made-up details after each production deployment. If 1 test booking fails, the development team should investigate immediately.

How to run, change and deploy the site safely:

- On your own computer: `docs/guides/local-setup.md`.

- Nothing different.

- A change reaches the live site through `main`. Never use Vercel's "Promote to Production": use Redeploy when needed, and check that the build log shows `MIGRATIONS: verified committed migrations`.

- **How a change goes live:** A change to the code goes live through a branch and a pull request with its preview and its AI note. Its author waits for the starter's checks, reads what they say, tests the preview and merges it into `main` once all applicable checks have passed. The production deployment and the affected functionality are then checked on the live site.

- **How we go back:** To go back to the version before, use **Revert** on the merged pull request on GitHub. It opens a new pull request that undoes the change: merge it like any other, so that its build runs. Never use Vercel's "Instant Rollback" or "Promote to Production". A revert leaves the database as it is: a migration that has already run stays.

- 
