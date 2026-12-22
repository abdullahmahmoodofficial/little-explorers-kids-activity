# Little Explorers Kids Activity Center

Website **#25 of the 100 Websites Challenge** — a complete, professional
website for a kids activity center in Lahore, Pakistan.

Built by **Abdullah Mahmood**.

## What it is

A six-page activity center website for **Little Explorers Kids Activity
Center**:

- **Home** (`index.html`) — hero with free trial classes, trained staff and
  a safe indoor play zone, why the center, programs preview, birthday
  party banner (Rs. 25,000 for up to 15 children), testimonials
- **Programs** (`programs.html`) — six programs with age ranges and monthly
  fees in Rs.: Story & Reading Club Rs. 4,500, Adventure Play Zone
  Rs. 5,000 (or Rs. 500 per visit), Art & Craft Studio Rs. 6,000, Music
  & Rhythm Rs. 6,500, Little Kickers Football Rs. 7,500, Young Scientists
  Lab Rs. 8,000 — with a filter by age group (3–5 / 6–8 / 9–12) and a
  weekly timetable
- **Events** (`events.html`) — upcoming events: Art Exhibition & Family
  Day (Sat 28 Nov 2026, free), Winter Science Fair (Sat 5 Dec 2026,
  Rs. 500), Kids Talent Show (Sat 12 Dec 2026, Rs. 300), Little Kickers
  Mini Tournament (Sun 20 Dec 2026, Rs. 1,000 per team), weekly
  Storytelling Morning (free for members), plus birthday parties — and
  an age checker: enter a child's birth date and it suggests the right
  programs for their age
- **Registration** (`registration.html`) — three clear steps: pick age
  group & program, see the fee update live (program fee × children,
  10% sibling discount for 2+ children, one-time registration
  Rs. 2,000), then confirm. A confirmed registration gets a reference
  like `LE-XXXXXX` and a one-tap WhatsApp confirmation to the center
- **About** (`about.html`) — Ayesha Rahman (Founder & Head of Programs),
  Usman Tariq (Sports & Adventure Coach), Mahnoor Fatima (Art & Music
  Teacher); membership plans — Explorer Rs. 5,000/month, Adventurer
  Rs. 9,000/month, Super Explorer Rs. 14,000/month; testimonials
  (4.9★ from 400+ parents) and FAQs
- **Contact** (`contact.html`) — Main Boulevard, Johar Town,
  Lahore. Mon–Fri 3:00 PM – 8:00 PM, Sat–Sun 10:00 AM – 8:00 PM.
  Phone 0300 987 6543, hello@littleexplorers.pk, Google Maps
  directions, and a message form

## How to run locally

No build step and no backend. Any static server works:

```bash
# Option 1 — Python (from this folder)
python3 -m http.server 8000
# then open http://localhost:8000

# Option 2 — just open index.html in a browser
```

Google Fonts (Manrope + Fredoka) load from fonts.googleapis.com; the site
falls back to system fonts offline.

## Project structure

```text
.
├── index.html            # Home
├── programs.html         # Programs & fees, with age-group filter + timetable
├── events.html           # Upcoming events + age checker
├── registration.html     # Registration steps, live fee, reference + WhatsApp
├── about.html            # Team, membership plans, testimonials, FAQs
├── contact.html          # Hours, location, message form
├── assets/
│   ├── css/
│   │   └── style.css     # All styles (responsive, light + dark)
│   ├── js/
│   │   └── script.js     # Menu, filter, age checker, registration
│   │                     # form + live estimate + reference + WhatsApp,
│   │                     # FAQ, hours highlight, open/closed badge
│   └── img/
│       ├── img-01.jpg    # Hero — children painting in art class
│       ├── img-02.jpg    # Football — children in kits on the grass
│       ├── img-03.jpg    # Reading — children with story books
│       ├── img-04.jpg    # Music — children playing instruments
│       ├── img-05.jpg    # Science — children doing an experiment
│       └── img-06.jpg    # Play zone — indoor playground with slides
├── README.md
└── .gitignore
```

## Notes

- Registrations are front-end only: the form validates the required fields
  and shows an on-page confirmation. There is no server or database.
- Prices, staff, hours and contact details are the center's own content
  from the finished website — please update them here if the center
  changes them.
- The hero "Open Now" badge is time-aware: it reads the visitor's
  clock against the opening hours above.

## Challenge

This is website #25 in Abdullah Mahmood's **100 Websites Challenge**
— one professional business website at a time, following the
"Top 100 Business Website Ideas for Pakistan" list.
