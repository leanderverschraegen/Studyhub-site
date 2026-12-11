For teams; a learner working alone can delete this file.

# Content and structure

Written by: Niels and Leander

What content your site holds and how it is organised. It is read by everyone who adds a page or a
field, so the site keeps one structure.

The collection your transactional task saves into is also named in `src/course-check.config.ts`,
with the text field that names a record: the course's checks read them there. Fill it in when your
own task replaces the booking example.

## Content inventory

| Content | User question | Source | Kept up to date by (a role) | Pages | Status |
| --- | --- | --- | --- | --- | --- |
| Study room name, campus location, opening day, and hours | Which study room is open on which UGent campus and when? | UGent library and campus study space schedules | Campus coordinator in `/admin` | Home (`/`), Study rooms (`/rooms`), Study room detail (`/rooms/<slug>`) | checked |
| Study room capacity (`Capacity`) | How many students fit in this study room? | Official room capacity limits per campus building | Campus coordinator in `/admin` | Study rooms (`/rooms`), Study room detail (`/rooms/<slug>`) | checked |
| Study room facilities (`Facilities`) | Does this room have Wi-Fi, power outlets, silent zones, or whiteboards? | Campus facility inventory | Campus coordinator in `/admin` | Study room detail (`/rooms/<slug>`), Facility detail (`/facilities/<slug>`) | checked |
| Upcoming time slots and remaining places (`Time Slots`) | Which upcoming dates and times can I reserve, and are places still available? | Live booking database in `/admin` | Campus coordinator in `/admin` (updated automatically on booking) | Study room detail (`/rooms/<slug>`) | checked |
| About StudyHub and how booking works | What is StudyHub, who is it for, and how does reserving a spot work? | Team project brief and student guidelines | Content editor in `/admin` or site pages | Home (`/`), About (`/about`) | written |
| Contact details and campus support notice | How can I reach the StudyHub team or report an issue with a study room? | Team contact details | Content editor | Contact (`/contact`) | written |
| Privacy notice for student bookings | What happens to my name and email address when I book a study room? | Course privacy notice and data handling rules | Content editor | Privacy (`/privacy`), Booking form (`/rooms/<slug>`) | written |

## Content model

| Collection | Its fields |
| --- | --- |
| Study rooms (`rooms`) | `name`, `slug`, `day`, `startTime`, `endTime`, `summary`, `capacity`, `facilities` |
| Facilities (`facilities`) | `name`, `slug`, `description`, `rooms` |
| Time slots (`time-slots`) | `room`, `startsAt`, `endsAt`, `places` |
| Bookings (`bookings`) | `timeSlot`, `name`, `email`, `studyGoal`, `groupSize` |

| Relation between | One-to-many or many-to-many |
| --- | --- |
| Study rooms and Time slots | One-to-many (one study room has many upcoming time slots; each time slot belongs to one study room) |
| Time slots and Bookings | One-to-many (one time slot can hold multiple bookings up to its available places; each booking reserves one time slot) |
| Study rooms and Facilities | Many-to-many (one study room offers multiple facilities, and each facility is available in multiple study rooms) |

- **Our many-to-many:** Study rooms (`rooms`) and Facilities (`facilities`). On each study room's page (`/rooms/<slug>`), its facilities are listed as links; on each facility's page (`/facilities/<slug>`), all study rooms offering that facility are listed.
- **Our drawing:** Hand-drawn entity-relationship diagram of `Study rooms`, `Facilities`, `Time slots`, and `Bookings` (to be uploaded as `docs/content-model.jpg` by Niels).

Four collections of our own topic (users, media and pages not counted):

- **Study rooms** (`clinics`): name, slug, day, start time, end time, summary, capacity, facilities.
- **Time slots** (`timeSlots`): starts at, places. Each time slot belongs to one study room (one-to-many).
- **Bookings** (`bookings`): name, e-mail, note, group size. Each booking is for one time slot (one-to-many).
- **Facilities** (`facilities`): name, slug, description.

Many-to-many: a study room has several facilities, and a facility is in several study rooms. The link is stored once, on the study rooms; the facilities read it back with a join. On the site: a study room's page (/rooms/<slug>) lists its facilities as links, and each facility's page (/facilities/<slug>) lists the study rooms that have it.

![Our content model](content-model.jpg)

## Sitemap

| Page | Address | Its job | Leads to |
| --- | --- | --- | --- |
| Home | `/` | Introduces StudyHub, explains how reserving a UGent study spot works, and highlights featured study rooms. | Study rooms (`/rooms`), Study room detail (`/rooms/<slug>`), About (`/about`), Contact (`/contact`), Privacy (`/privacy`) |
| Study rooms | `/rooms` | Lists all available UGent study rooms with their campus, opening hours, and capacity. | Study room detail (`/rooms/<slug>`) |
| Study room detail | `/rooms/<slug>` | Shows full room details, capacity, linked facilities, upcoming time slots, and the booking form. | Facility detail (`/facilities/<slug>`), Confirmation (`/rooms/<slug>?booked=1`) |
| Facility detail | `/facilities/<slug>` | Describes a specific facility (such as Power outlets or Silent study zone) and lists every study room that has it. | Study room detail (`/rooms/<slug>`), Study rooms (`/rooms`) |
| About | `/about` | Explains the purpose of StudyHub for UGent students and how campus reservations are managed. | Study rooms (`/rooms`), Contact (`/contact`) |
| Contact | `/contact` | Provides contact details and practical information for students with questions about campus study spaces. | Home (`/`), Study rooms (`/rooms`) |

| Page that does not count | Address |
| --- | --- |
| The confirmation page | `/rooms/<slug>` (inline confirmation banner shown after submitting a valid booking) |
| The privacy page | `/privacy` |
| The not-found page | Any non-existent URL (for example `/rooms/unknown-room`), showing a 404 message and a link back to Home |

## Navigation labels

- **The words in our main menu:** "Home", "Study rooms", "About", "Contact"
- **Why users will understand these words:** We chose "Study rooms" instead of generic terms like "Clinics" or "Spaces" because UGent students specifically look for a room or library space to study in, and the label matches the `/rooms` URL directly. "Home", "About", and "Contact" follow standard web conventions so first-time visitors immediately know where to find background info and support.

## Each user task, step by step

**Task 1:** Book a study room on a UGent campus.

1. On the home page (`/`), the user clicks **Study rooms** in the navigation menu (or the primary call-to-action button).
2. On the Study rooms page (`/rooms`), the user scans the available rooms and clicks on a study room (for example, *Kenniscentrum FPPW – Campus Dunant*).
3. On the study room's detail page (`/rooms/<slug>`), the user checks the room's capacity and facilities, selects an upcoming time slot with available places, fills in their name, email address, and what they will work on, and clicks **Book a room**.
4. The page displays the booking confirmation stating that the study room reservation is saved along with the room name and chosen time slot.

**Task 2:** Find study rooms by facility.

1. On the home page (`/`), the user clicks **Study rooms** in the navigation menu and opens any study room's detail page (`/rooms/<slug>`).
2. Under the room's facilities list, the user clicks a facility link (for example, **Power outlets** or **Silent study zone**).
3. On the facility page (`/facilities/<slug>`), the user sees the facility's description and a list of all study rooms that offer that facility, and can click any listed room to open its detail page and book a slot.
