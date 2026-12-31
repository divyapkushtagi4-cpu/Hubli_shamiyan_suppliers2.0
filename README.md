# HUBLI SHAMIYANA SUPPLIERS — SINCE 1988
### Redesigned Production Website & Event Management System

![Hubli Shamiyana Suppliers Logo](frontend/assets/logo/logo.png)

> **Quality Policy:** *"WE UNDERSTAND QUALITY AND PLACE IT ON TOP."*  
> **Brand Headline:** *"Celebrate With Us!"*  
> **Headquarters:** Opp. Shri Srinivas Garden, Kusugal Road, Keshwapur, Hubballi, Karnataka – 580023.  
> **Contact Numbers:** +91 98452 50550 / +91 94481 12345  
> **Official Email:** hublishamiyana@gmail.com  
> **Instagram:** [@hubli_shamiyana_](https://www.instagram.com/hubli_shamiyana_/)

---

## 🌟 Technology Stack & Architecture

As requested, this project **does not use React, Next.js, Vite, JSX, or React Three Fiber**.

- **Frontend:** Semantic HTML5, CSS3, Vanilla JavaScript (ES6+), responsive layout, and custom lightbox/video players.
- **Backend:** Node.js HTTP/Express REST API serving frontend static assets, handling enquiry submissions, and managing content.
- **Database:** Full MySQL production schema (`database/hubli_shamiyan_db.sql`) with automatic JSON persistence fallback (`backend/data/db.json`) for seamless zero-dependency local runs.
- **Runtime:** Built-in portable Node.js v24 environment (`nodejs/`) included directly inside the repository for 1-click execution.

---

## 🚀 How to Run the Website Locally

You can launch the complete production website directly on your machine in one step:

### Method 1: One-Click Desktop Launcher (Recommended)
Double-click either:
1. `RUN_LOCAL.bat` or
2. `RUN_HUBLI_SHAMIYANA.bat`

This will automatically:
- Start the production Node server on `http://localhost:5000`.
- Open your default web browser directly to `http://localhost:5000`.

### Method 2: Command Line (PowerShell / Terminal)
From `e:\hubli_shamiyan_project`:
```cmd
.\nodejs\node.exe backend\server.js
```
Then visit:
- **Website:** [http://localhost:5000](http://localhost:5000)
- **Admin Portal:** [http://localhost:5000/admin.html](http://localhost:5000/admin.html) *(Default credentials: `admin` / `admin123`)*
- **API Health Check:** [http://localhost:5000/api/health](http://localhost:5000/api/health)

---

## 🌐 Complete Web Pages & Implementation

1. **Home (`index.html`)**
   - Exact aesthetic alignment with **demo hubli.pdf Page 1**.
   - Original company logo and orange brand styling (#F47B00).
   - "CELEBRATE LIFE, Celebrate With Us!" cinematic hero with real event photography.
   - Verified stats: *Since 1988 (36+ Years)*, *180+ In-House Workforce*, *5000+ Grand Events*, *100% On-Time Delivery*.
   - Featured services, video walkthroughs, and Instagram community callout.

2. **Services (`services.html`)**
   - Category A: **Wedding Events** (Mandaps, Receptions, Sangeet, Haldi/Mehendi, Floral Décor).
   - Category B: **Government Functions** (State Inaugurations, Official Convocations, VIP Dais).
   - Category C: **Corporate & Medical Conclaves** (Hospet Conclave, AGMs, Trade Exhibitions).
   - Category D: **Special Celebrations** (Theme Parties, Cocktails, Anniversaries, Birthdays - *PDF Page 3 reference*).
   - Category E: **Event Infrastructure** (Truss structures, 25,000+ chairs, carpet runners, logistics).

3. **About Us (`about.html`)**
   - *"CREATING GRAND EXPERIENCES SINCE 1988"*
   - Full history of founders **G. Poornachandra Rao** and **G. Srinivasa Rao** with **actual high-resolution portraits**.
   - Verified 180+ workforce breakdown: 6 Site Managers, 150+ Riggers, 15+ Electricians, 10+ Drapers.
   - Company vision, mission, and quality promise.

4. **Gallery (`gallery.html`)**
   - 22+ real event photographs categorized by Weddings, Receptions, Government, Conferences, Exhibitions, Stage Decorations, and Shamiyana Structures.
   - Interactive category filter pills.
   - High-definition image Lightbox with backdrop dimming and keyboard/click closing.

5. **Videos (`videos.html`)**
   - Custom responsive HTML5 video cards with full playback controls.
   - High-resolution real MP4 videos (`v1.mp4` through `v8.mp4`) and drone aerial footage (`dron.mp4`).
   - Official Instagram Reels integration.

6. **Testimonials (`testimonials.html`)**
   - Elegant warm cream quote cards matching **demo hubli.pdf Page 9**.
   - Verified customer reviews from the Hospet Medical Conference, family weddings, and state committees.

7. **Contact Us (`contact.html`)**
   - 4-card information grid matching **demo hubli.pdf Page 10** (Our Office, General Enquiries, Call Us, Our Timings).
   - Verified Hubballi phone numbers with **Click-to-Call** and **WhatsApp Direct Chat**.
   - Embedded Google Maps pointing directly to Kusugal Road, Keshwapur, Hubballi.
   - Validated Enquiry Form with instant REST API submission.

8. **Admin Management Console (`admin.html`)**
   - Secure login portal (`admin` / `admin123`).
   - Real-time customer enquiry review and deletion.
   - Live gallery item creation, category filtering, and item management.
   - Video portfolio management and company contact information updater.
