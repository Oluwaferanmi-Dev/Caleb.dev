import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon } from "lucide-react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Tailwindcss } from "@/components/ui/svgs/tailwindcss";
import { Shadcn } from "@/components/ui/svgs/shadcn";
import { Radix } from "@/components/ui/svgs/radix";
import { Html5 } from "@/components/ui/svgs/html5";
import { Css3 } from "@/components/ui/svgs/css3";
import { Nodejs } from "@/components/ui/svgs/nodejs";
import { Express } from "@/components/ui/svgs/express";
import { Prisma } from "@/components/ui/svgs/prisma";
import { Supabase } from "@/components/ui/svgs/supabase";
import { Postgresql } from "@/components/ui/svgs/postgresql";
import { Postgis } from "@/components/ui/svgs/postgis";
import { RestApi } from "@/components/ui/svgs/restapi";
import { ReactNative } from "@/components/ui/svgs/reactNative";
import { Expo } from "@/components/ui/svgs/expo";
import { Vercel } from "@/components/ui/svgs/vercel";
import { Cloudflare } from "@/components/ui/svgs/cloudflare";
import { Resend } from "@/components/ui/svgs/resend";
import { Sentry } from "@/components/ui/svgs/sentry";
import { Github } from "@/components/ui/svgs/github";
import { Figma } from "@/components/ui/svgs/figma";
import { Git } from "@/components/ui/svgs/git";

export const DATA = {
  name: "Oluwaferanmi Caleb Oyelowo",
  initials: "OCO",
  url: "https://oluwaferanmi-dev.vercel.app",
  location: "Lagos, Nigeria",
  locationLink: "https://www.google.com/maps/place/Lagos",
  description:
    "Full-stack engineer building web applications, mobile apps, and digital products that solve real-world problems.",
  summary:
    "I'm a full-stack engineer with a track record of taking products from idea to production. My path started in freelance development, working across industries before joining teams at KNFRMD Web Corp and FUNKASH Technology, where I built and shipped features for real users at scale.\n\nI specialize in modern web and mobile development, including React, Next.js, React Native, TypeScript, and Node.js, and I've built everything from community platforms and marketplaces to educational systems and business tools. I care about clean architecture and production-ready code, but I also pay close attention to product and design decisions, because the best software isn't just functional, it feels right to use. Whether I'm working solo or as part of a team, I bring the same standard: reliable, scalable, well-crafted work that solves a real problem.",
  avatarUrl: "/profile.JPG",
  skills: [
    {
      category: "Frontend",
      skills: [
        { name: "React", icon: ReactLight },
        { name: "Next.js (App Router)", icon: NextjsIconDark },
        { name: "TypeScript", icon: Typescript },
        { name: "Tailwind CSS", icon: Tailwindcss },
        { name: "shadcn/ui", icon: Shadcn },
        { name: "Radix UI", icon: Radix },
        { name: "HTML5", icon: Html5 },
        { name: "CSS3", icon: Css3 },
      ],
    },
    {
      category: "Backend",
      skills: [
        { name: "Node.js", icon: Nodejs },
        { name: "Express", icon: Express },
        { name: "Prisma", icon: Prisma },
        { name: "Supabase", icon: Supabase },
        { name: "PostgreSQL", icon: Postgresql },
        { name: "PostGIS", icon: Postgis },
        { name: "REST APIs", icon: RestApi },
      ],
    },
    {
      category: "Mobile",
      skills: [
        { name: "React Native", icon: ReactNative },
        { name: "Expo", icon: Expo },
      ],
    },
    {
      category: "Infrastructure & Tools",
      skills: [
        { name: "Vercel", icon: Vercel },
        { name: "Cloudflare", icon: Cloudflare },
        { name: "Resend", icon: Resend },
        { name: "Sentry", icon: Sentry },
        { name: "GitHub", icon: Github },
        { name: "Figma", icon: Figma },
        { name: "Git", icon: Git },
      ],
    },
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/blog", icon: NotebookIcon, label: "Blog" },
  ],
  contact: {
    email: "feranmioyelowo@gmail.com",
    tel: "",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/Oluwaferanmi.Dev",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/feranmi-oyelowo/",
        icon: Icons.linkedin,
        navbar: true,
      },
      X: {
        name: "X",
        url: "https://x.com/feranmi_sys?s=11",
        icon: Icons.x,
        navbar: true,
      },
      Resume: {
        name: "Resume",
        url: "/resume.pdf",
        icon: Icons.resume,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:feranmioyelowo@gmail.com",
        icon: Icons.email,
        navbar: false,
      },
    },
  },

  work: [
    {
      company: "FUNKASH TECHNOLOGY",
      href: "",
      badges: [],
      location: "Remote",
      title: "Frontend Developer",
      logoUrl: "/funkashlogo.png",
      start: "Jan 2025",
      end: "Nov 2025",
      description:
        "Led front-end development of LeanSite AI, a platform connecting property managers with vetted cleaning agencies. Developed dedicated dashboards and workflows for property managers, cleaning agencies, and administrators. Built responsive and scalable interfaces using modern frontend technologies. Improved platform usability, maintainability, and performance.",
    },
    {
      company: "KNFRMD WEB CORP.",
      badges: [],
      href: "",
      location: "Remote (Vancouver, BC)",
      title: "Frontend Web Developer",
      logoUrl: "/knfrmd_web_corp_logo.jpeg",
      start: "Feb 2023",
      end: "Oct 2024",
      description:
        "Developed modern web applications using React, Next.js, and TypeScript. Integrated backend services and APIs to support dynamic user experiences. Optimized application performance and responsiveness across devices. Collaborated closely with designers and stakeholders to implement user-focused interfaces.",
    },
    {
      company: "Freelance Full-Stack Developer",
      href: "",
      badges: [],
      location: "Remote",
      title: "Freelance Full-Stack Developer",
      logoUrl: "",
      start: "2020",
      end: "Present",
      description:
        "Delivered custom websites and web applications for businesses and organizations. Managed projects from planning and development through deployment and maintenance. Built scalable digital solutions tailored to client needs.",
    },
  ],
  education: [
    {
      school: "Launch School",
      href: "",
      degree: "Software Development Program",
      logoUrl: "/launch-school.png",
      start: "2024",
      end: "2025",
    },
    {
      school: "Babcock University",
      href: "",
      degree: "Bachelor of Science (B.Sc.) Software Engineering",
      logoUrl: "/Babcock_University_Logo.jpg",
      start: "2020",
      end: "2025",
    },
  ],
  projects: [
    {
      title: "Yrdly Website",
      href: "https://yrdly.ng/",
      dates: "Current",
      active: true,
      description:
        "Neighborhoods in Nigeria have no dedicated digital layer for local life, so residents rely on scattered WhatsApp groups and word of mouth to find trusted services, stay informed, or connect nearby. Yrdly is a multi-platform community ecosystem I designed and built from the ground up, made of a public website, a web app, and a native mobile app that share one Supabase backend. The public site covers discovery, marketplace and event previews, a blog, campaign results, newsletter signups, and trust and safety information, and sends visitors into the app. Across the platform it serves over 5,000 active neighborhood users and improved interaction response times by 60%.",
      technologies: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Supabase",
        "Vercel",
      ],
      links: [
        {
          type: "Website",
          href: "https://yrdly.ng/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/yrdly-ng/yrdly",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/project images/yrdly-website.webp",
      video: "",
    },
    {
      title: "Yrdly Web App",
      href: "https://app.yrdly.ng/",
      dates: "Current",
      active: true,
      description:
        "The authenticated Yrdly product: a neighborhood social feed, community discovery, a local marketplace with escrow checkout, events and ticketing, business catalogs and service bookings, messaging, notifications, safety and moderation tools, and admin flows. Payments run through Payluk escrow, where funds are held until delivery is confirmed, and disputes are raised directly against the transaction. Covered by Playwright end-to-end QA and monitored with Sentry and PostHog.",
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "Supabase",
        "Tailwind CSS",
        "Playwright",
        "Sentry",
      ],
      links: [
        {
          type: "Web App",
          href: "https://app.yrdly.ng/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/yrdly-ng/yrdly-app",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/project images/yrdly-webapp.webp",
      video: "",
    },
    {
      title: "Yrdly Mobile App",
      href: "https://play.google.com/store/apps/details?id=com.yrdly",
      dates: "Current",
      active: true,
      description:
        "The native iOS and Android client for Yrdly, built with Expo and React Native on the same backend as the web app. It brings the local feed, marketplace listings and checkout, events and tickets, business catalogs and bookings, communities, messaging, push notifications, offline caching, and account safety tools to a phone. Shown here is the store-listing artwork for the App Store and Google Play submissions.",
      technologies: [
        "React Native",
        "Expo",
        "TypeScript",
        "Supabase",
        "EAS",
        "Codemagic",
      ],
      links: [
        {
          type: "Google Play",
          href: "https://play.google.com/store/apps/details?id=com.yrdly",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/yrdly-ng/yrdly-mobile",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/project images/yrdly-mobile.webp",
      video: "",
    },
    {
      title: "OwnGen",
      href: "https://owngen-marketing.vercel.app",
      dates: "Nov 2026 - Present",
      active: true,
      description:
        "OwnGen is a local AI image studio for Windows that turns a prompt into an image on the user's own NVIDIA GPU, so prompts and artwork never leave the machine. I built the prelaunch marketing site (features, how it works, system requirements, pricing, FAQ, and policy pages) and a Windows desktop prototype that runs Stable Diffusion locally through an Electron and React interface with a Python generation engine. The product is pre-launch, with hardware testing and checkout still to finish.",
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Electron",
        "Python",
        "Vercel",
      ],
      links: [
        {
          type: "Website",
          href: "https://owngen-marketing.vercel.app",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Desktop",
          href: "https://github.com/Oluwaferanmi-Dev/owngen-desktop",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/project images/owngen.webp",
      video: "",
    },
    {
      title: "Street Priests",
      href: "https://streetpriests.org",
      dates: "Aug 2025 - Nov 2025",
      active: true,
      description:
        "Street Priests is a youth-led Nigerian nonprofit based in Calabar that rescues, shelters, and educates homeless street children, and needed a public-facing site that could build trust with donors and volunteers while clearly communicating its mission. I designed and built the full site in React, TypeScript, and Tailwind, with a Supabase-backed data layer. Optimized for sub-second load times, the platform streamlined donation and volunteer onboarding, driving a 45% increase in online volunteer sign-ups.",
      technologies: [
        "React",
        "TypeScript",
        "Node.js",
        "Tailwind CSS",
        "Supabase",
        "Vercel",
      ],
      links: [
        {
          type: "Website",
          href: "https://streetpriests.org",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/project images/streetpriest.png",
      video: "",
    },
    {
      title: "Farrah Tutors",
      href: "https://www.farrahtutors.com/",
      dates: "Feb 2026 - May 2026",
      active: true,
      description:
        "Farrah Tutors needed a platform that could support both virtual and in-person tutoring bookings for students across multiple education levels, without the manual back-and-forth of scheduling by phone or message. I built the platform in React, TypeScript, and Node.js with a Supabase backend, covering tutor and session listings, automated scheduling, and academic support requests, reducing manual booking turnaround by 80% and successfully handling over 1,200 student bookings.",
      technologies: [
        "React",
        "TypeScript",
        "Node.js",
        "Tailwind CSS",
        "Supabase",
        "Vercel",
      ],
      links: [
        {
          type: "Website",
          href: "https://www.farrahtutors.com/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/project images/farrahtutors.png",
      video: "",
    },
    {
      title: "LeanSite AI",
      href: "https://getleansite.com/",
      dates: "Jan 2025 - May 2025",
      active: true,
      description:
        "Property managers coordinating cleaning agencies typically handle this through phone calls and spreadsheets, with no shared system for booking, scheduling, or tracking jobs. LeanSite AI is a platform I built to connect property managers directly with professional cleaning agencies, handling booking requests, scheduling, and job management in one place. I built the frontend in React and TypeScript with Tailwind, integrating with backend APIs to keep booking and scheduling data in sync in real time across 50+ managing partners.",
      technologies: [
        "React",
        "TypeScript",
        "Tailwind CSS",
        "API Integrations",
        "Vercel",
      ],
      links: [
        {
          type: "Website",
          href: "https://getleansite.com/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/project images/limpiar.png",
      video: "",
    },
  ],
  hackathons: [],
} as const;
