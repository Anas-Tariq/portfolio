/* Content from "Anas Tariq: Professional Source of Truth" v2 (Nov 2026). Role words: Owned / Contributed. */
var PROJECTS = [
  { id: "inbox", title: "Omnichannel inbox", tag: "Owned", org: "ExaCall", period: "Dec 2024 – present",
    status: "Used internally (alpha/beta), tested on 3 staging tenants made for testing. Not yet in production.",
    blurb: "One agent workspace for every messaging channel. I built and owned its frontend from scratch as the sole frontend developer.",
    points: [
      "Conversation lists with All, Assigned and Unassigned views, filters by status, assignee, channel and date, history and unread state.",
      "Messaging with files, emojis, reactions, replies, canned responses, slash-style commands and WhatsApp template messages.",
      "Unifies WhatsApp, Telegram, Instagram and Messenger conversations, with assignment, filtering and reporting. WhatsApp and Telegram are the most tested.",
      "Designed the real-time event layer, publish/subscribe channels over WebSockets: 7 event types across public and private channels, covering subscription lifecycle, message synchronization and unread state.",
      "Replaced a client-triggered webhook with a server-authoritative request plus one targeted real-time event for read and unread state, removing an unnecessary dependency.",
      "Agreed normalized conversation and message contracts with backend engineers, so a single frontend serves every channel."
    ], stack: ["React", "Pusher", "REST", "Optimistic UI"] },
  { id: "ispeaker", title: "Education platform", tag: "Owned", org: "Refilex", period: "Apr 2023 – Nov 2024",
    status: "No longer online.",
    blurb: "A real-time education and mentoring platform: courses, consultations, a social feed, a marketplace, a wallet, chat and video rooms.",
    points: [
      "Initiated the frontend architecture: 13 feature modules, each split into components, services, pages and styles, with Redux Toolkit slices.",
      "Owned chat, Pusher-driven notifications and live updates, and the Jitsi Meet video-room integration.",
      "Set up the Arabic and English i18n and right-to-left foundation, which each developer then applied to their own pages.",
      "Worked on the admin dashboards in React, TypeScript and React Query.",
      "Contributed to the PayPal integration. Major technical decisions were made together with the CTO."
    ], stack: ["React", "Redux Toolkit", "Pusher", "Jitsi Meet", "i18n and RTL"] },
  { id: "campaign", title: "ExaCall Campaign", tag: "Owned", org: "ExaCall", period: "Dec 2024 – present",
    status: "Rebuilt after significant changes in the business flow.",
    blurb: "I rebuilt the campaign module after major business-flow changes.",
    points: [
      "Campaign listing, campaign states and state-dependent actions, plus reporting views.",
      "Dynamic creation forms for flows that involve channels, customer selection and voice or messaging. The current implementation supports WhatsApp.",
      "Turned its table into a metadata-driven table and page system, now used in every CRUD and report page across 8 of the platform's 10 apps."
    ], stack: ["React", "Tailwind CSS", "Dynamic forms"] },
  { id: "shared", title: "Shared frontend infrastructure", tag: "Contributed", org: "ExaCall", period: "Dec 2024 – present",
    status: "In use across the platform's microfrontends.",
    blurb: "The shared layer under a multi-tenant platform of 10 microfrontend apps, where each organization has its own permissions, rules and look.",
    points: [
      "Table and Page system: used by every CRUD and report page in 8 of the 10 apps.",
      "Permission utility: applies each organization's permissions and rules to components and routes in 9 of the 10 apps.",
      "Per-tenant theming: configured the shared style guide's Tailwind theme on per-tenant CSS variables, so each organization gets its own look.",
      "Style guide: Tailwind configuration, shared design tokens, an Export component and a Form Builder proof of concept.",
      "Root config: application integration and routes, including adding projects to the Single-SPA container, which I took on while the Frontend Lead was away."
    ], stack: ["Single-SPA", "Tailwind CSS", "Microfrontends"] },
  { id: "channels", title: "Channel Manager", tag: "Contributed", org: "ExaCall", period: "Dec 2024 – present",
    status: "Handed to a coworker, which I keep supporting.",
    blurb: "The page in admin settings where messaging channels are configured.",
    points: [
      "Created the page and its first version, and moved provider connection out of the Inbox into it.",
      "Built the provider list and connection foundation, because provider management belongs to the platform rather than one product module.",
      "Handed it to a coworker when I took on the temporary lead duties."
    ], stack: ["React", "Provider connection", "Platform design"] },
  { id: "invoices", title: "Customer-facing invoices", tag: "Contributed", org: "ExaCall", period: "Dec 2024 – present",
    status: "Deployed.",
    blurb: "Invoice links in the console only opened for system users, so an organization's own clients could not see their invoice.",
    points: [
      "Proposed and shipped an invoice page that an organization's clients open by link or QR code without an account, with print and PDF or spreadsheet export.",
      "Recommended making Export a reusable component, like Table, and extended it to export tables.",
      "Created the Easypanel project and deployed it. Built with Vite, React, Tailwind CSS and jsPDF."
    ], stack: ["Vite", "React", "Tailwind CSS", "jsPDF", "Easypanel"] },
  { id: "pos", title: "Point of sale", tag: "Contributed", org: "Refilex", period: "Apr 2023 – Nov 2024",
    status: "Still in development when I left Refilex.",
    blurb: "A flexible point-of-sale app for cafés, restaurants and markets, built equally with another frontend developer.",
    points: [
      "Authentication with email or username and OTP, a reusable NumPad, table selection, customer counts and item selection.",
      "Order data handling, frontend calculations and transformations, and sending finalized orders to the backend.",
      "The hard part: complex client-side data and calculations that leaned heavily on localStorage."
    ], stack: ["React", "localStorage", "Reusable NumPad"] },
  { id: "renuterra", title: "Recycling platform", tag: "Contributed", org: "Refilex", period: "Apr 2023 – Nov 2024",
    status: "Delivered to the client.",
    blurb: "A B2B waste and recycling service platform.",
    points: [
      "Established the frontend architecture, and worked on the admin dashboard in React, TypeScript and React Query.",
      "Location selection constrained to service coverage areas, using the Google Maps API.",
      "Complex forms and business workflows with Redux state."
    ], stack: ["React", "Redux", "Google Maps API", "CSS Modules"] }
];
