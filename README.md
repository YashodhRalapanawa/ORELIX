<p align="center">
  <img src="public/orelix-emblem.png" alt="ORELIX emblem" width="96" height="96" />
</p>

<h1 align="center">ORELIX</h1>

<p align="center">
  <strong>Smart Solutions. Greater Possibilities.</strong><br />
  <em>Innovating Beyond Limits</em>
</p>

<p align="center">
  A software company from Colombo, Sri Lanka, building custom software, web and mobile apps,
  CRM and ERP systems, and AI solutions for businesses in Sri Lanka and worldwide.
</p>

<p align="center">
  <a href="https://orelix-1.onrender.com/"><strong>Visit the website →</strong></a>
</p>

---

## About ORELIX

Have a business idea? Need a smarter digital solution? ORELIX turns that vision into software that
fits the way your business really works, with nothing off the shelf.

We work with first-time founders, growing small businesses and multi-branch companies. Every
project is shaped to the client's budget and stage, delivered in clear weekly steps, and supported
long after launch.

### What we stand for

| Value | What it means for our clients |
| --- | --- |
| **Innovation** | Forward-looking software and AI that keeps your business ahead, never boxed in by off-the-shelf limits. |
| **Progress** | Every sprint brings real momentum: faster workflows, clearer visibility and systems that grow with you. |
| **Your success** | Technology only matters when it moves your business forward. We measure our work by the revenue, efficiency and confidence it brings you. |

## What we do

| | Service | What you get |
| --- | --- | --- |
| 01 | **Custom Software Development** | Desktop, cloud and enterprise software built around your exact business logic; modernising old systems; API integrations. |
| 02 | **Web & Mobile Applications** | Fast websites, client portals and online stores; iOS and Android apps; booking apps and progressive web apps. |
| 03 | **CRM & ERP Systems** | Sales pipelines with automatic follow-ups; inventory, purchasing and finance modules; live dashboards for managers. |
| 04 | **Business Management Systems** | POS, invoicing and multi-branch management; HR, attendance and payroll; alerts, audit logs and permissions. |
| 05 | **AI & Digital Solutions** | AI support assistants on WhatsApp and the web; document processing and smart analytics; digital transformation and cloud rollout. |

## Industries we build for

- **Retail & e-commerce:** POS with live stock, online stores with delivery and payments, loyalty programs.
- **Restaurants & hospitality:** online ordering and reservations, kitchen displays, multi-outlet dashboards.
- **Healthcare & clinics:** appointment booking with WhatsApp/SMS reminders, secure patient records, billing and pharmacy stock.
- **Education & training:** student and attendance management, online learning and exams, fee collection and parent apps.
- **Logistics & distribution:** dispatch and route planning, live delivery tracking, warehouse and distributor portals.
- **Real estate & services:** lead CRM with automatic follow-ups, listing websites, online bookings and AI chat assistants.

## How we work

1. **Vision & discovery (week 1).** We map your goals, users and bottlenecks into a clear plan.
   *You get:* a project blueprint and a fixed-scope proposal.
2. **Design & prototype (weeks 2–3).** You see and click through your product before any production code is written.
   *You get:* a clickable prototype you can try.
3. **Custom engineering (sprints).** We build in weekly milestones with live demos, clean tested code and security built in.
   *You get:* working software, demoed every week.
4. **Launch & growth (ongoing).** We deploy, train your team, monitor the system and keep improving it.
   *You get:* a live product, a trained team and ongoing care.

## Contact us

| | |
| --- | --- |
| **Website** | [orelix-1.onrender.com](https://orelix-1.onrender.com/) |
| **Email** | [orelix1111@gmail.com](mailto:orelix1111@gmail.com) |
| **Phone / WhatsApp** | [+94 78 563 7459](https://wa.me/94785637459) |
| **Facebook** | [ORELIX](https://www.facebook.com/people/Orelix/61596718003671/) |
| **Location** | Colombo, Sri Lanka (GMT+5:30), working with clients worldwide |

Free consultation, a reply within 24 hours, and no obligation.

---

## About this repository

This repository holds the official ORELIX website: five pages (Home, Services, Industries, About
and Contact) with an evening-sky design featuring the ORELIX emblem. It is live at
**<https://orelix-1.onrender.com/>**, hosted on [Render](https://render.com).

### Built with

- [Next.js 15](https://nextjs.org) (App Router), exported as a static site
- [React 19](https://react.dev) and TypeScript
- [Tailwind CSS 4](https://tailwindcss.com)
- [Lucide](https://lucide.dev) icons
- [Web3Forms](https://web3forms.com), which delivers contact form messages straight to the ORELIX inbox

### Run it locally

You need [Node.js](https://nodejs.org) 18.18 or newer.

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>.

### Build for production

```bash
npm run build
```

The finished site is written to the `out/` folder, ready to upload to any static host (GitHub
Pages, Vercel, Netlify and others). To serve it from a sub-folder, such as
`username.github.io/ORELIX`, set the base path when building:

```bash
NEXT_PUBLIC_BASE_PATH=/ORELIX npm run build
```

### Where things live

| Path | What it holds |
| --- | --- |
| `src/lib/company.ts` | All company content: contact details, services, industries, process steps and FAQs. Edit text here, not in the pages. |
| `src/app/` | One folder per page, plus the shared layout and global styles. |
| `src/components/` | Navigation, footer, contact form and the shared building blocks. |
| `src/components/sky/` | The evening sky background with animated stars. |
| `public/` | Logo, emblem and images. |

### Contact form

The form on the Contact page sends messages through Web3Forms to `orelix1111@gmail.com`. Its
access key is stored in `src/lib/company.ts`; it is public by design and can only deliver mail to
that inbox. Submissions and settings are in the [Web3Forms dashboard](https://app.web3forms.com),
under the same email address.

---

<p align="center">© ORELIX · Colombo, Sri Lanka</p>
