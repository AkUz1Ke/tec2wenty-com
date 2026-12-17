# TEC2WENTY

TEC2WENTY is a portfolio prototype for an investment-tracking product focused on emerging and established markets. It presents a landing page, sector dashboards, and a consolidated market overview in a responsive interface.

- **Live preview:** [tec2wenty-com.vercel.app](https://tec2wenty-com.vercel.app)
- **Repository:** [github.com/AkUz1Ke/tec2wenty-com](https://github.com/AkUz1Ke/tec2wenty-com)

> **Prototype notice:** Market figures, holdings, news items, and performance charts in this project are illustrative sample data. They are not live market data, investment research, recommendations, or a record of actual positions. The waitlist form currently validates an email address but does not store or transmit submissions.

## Features

- Responsive product landing page with an interactive globe visual.
- Sector dashboards for technology, energy, and crypto.
- Consolidated T20 overview with sample market indices, holdings, and headlines.
- About and contact pages.
- Accessible interface elements, responsive layouts, and dark visual styling.
- Production analytics through Vercel Analytics.

## Technology

- [Next.js](https://nextjs.org/) 16 with the App Router
- [React](https://react.dev/) 19 and [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/) 4
- [pnpm](https://pnpm.io/) for package management
- [Vercel Analytics](https://vercel.com/docs/analytics)

## Getting started

### Requirements

Install a current Node.js LTS release and pnpm. The repository declares pnpm `12.3.4` as its package manager.

### Install and run

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). To create and run a production build locally:

```bash
pnpm build
pnpm start
```

## Project structure

```text
app/                    App Router pages, shared layout, and server action
  [sector]/             Dynamic sector dashboard route
  about/                About page
  contact/              Contact page
  t20/                  Consolidated T20 overview
components/             Page sections, dashboards, globe, and UI components
lib/                    Sector and T20 sample data, formatting utilities
public/                 Site icons and static assets
```

### Main routes

| Route | Purpose |
| --- | --- |
| `/` | Product landing page and waitlist form |
| `/about` | Project overview and origin story |
| `/contact` | Contact page |
| `/t20` | Consolidated sample market dashboard |
| `/tech`, `/energy`, `/crypto` | Sector dashboards |

## Data and privacy

The dashboards are backed by local static sample data in `lib/sectors.ts` and `lib/t20.ts`; the performance charts are generated deterministically in the browser/server from fixed seeds. No market-data API or database is connected. The waitlist action only checks the submitted email format and returns a success state; it does not persist the address. Do not enter real personal information into the demo form.

Vercel Analytics is rendered in production. Review the relevant provider's privacy documentation and configure analytics to meet your deployment and legal requirements.

Keep credentials and environment-specific values out of source control. Local environment files matching `.env*.local` are ignored by Git; never commit secrets. If a credential is ever committed, revoke or rotate it rather than relying on deleting it from the latest version.

## Deployment

The project is configured for deployment on Vercel. Connect the repository to a Vercel project and use the standard Next.js build and start commands. Configure any future environment variables in the deployment platform, not in source files. There are currently no external API or database credentials required to run the prototype.

## Current limitations

- Market data is static and illustrative, not connected to a live provider.
- The waitlist does not save or send submitted email addresses.
- Contact details and company history shown in the UI are placeholder content and should be verified before presenting the website as an operating business.
- No automated test or lint scripts are currently defined in `package.json`.

## License

No open-source license is included. Unless a license is added, the source is provided for viewing and portfolio review; reuse, redistribution, or modification is not granted.