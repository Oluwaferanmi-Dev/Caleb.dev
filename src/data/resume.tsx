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
    "I build ordering and booking systems, online platforms and mobile apps for restaurants, shops, schools and other businesses, in Nigeria and abroad.",
  summary:
    "I'm a full-stack engineer in Lagos. I take products from the first idea to launch, then keep them running.\n\nI was the only engineer on Farrah Tutors, a tutoring platform with separate portals for admins, tutors, students and parents. I also built YRDLY's website, web app and mobile app, including a marketplace that holds each payment until delivery. Most recently I completed Fadiva's online store for its supermarket, café and restaurant in Abuja. Earlier, I worked on client websites at KNFRMD Web Corp in Vancouver and led frontend work on LeanSite at FUNKASH Technology.\n\nI work mainly with Next.js, React Native, TypeScript and Supabase.",
  services: [
    {
      title: "Ordering and booking systems",
      description:
        "For restaurants, cafés, supermarkets and service businesses. Customers order, book and pay online, and your staff change prices, items and availability themselves.",
    },
    {
      title: "Portals and dashboards",
      description:
        "Separate logins for admins, staff and clients, with schedules, records and approvals in one place.",
    },
    {
      title: "Mobile apps",
      description:
        "iPhone and Android apps that share the same accounts and data as your website.",
    },
    {
      title: "Fixes, redesigns and upkeep",
      description:
        "I repair, redesign and maintain websites and apps that are already live.",
    },
  ],
  videos: [
    {
      title: "Online ordering",
      description: "For restaurants, cafés and shops.",
      src: "/videos/ordering.mp4",
      poster: "/videos/ordering.webp",
      length: "28 sec",
      demo: { href: "/demos/ordering.html", label: "Try the ordering demo" },
    },
    {
      title: "Appointment booking",
      description: "For salons, clinics and anyone who takes bookings.",
      src: "/videos/booking.mp4",
      poster: "/videos/booking.webp",
      length: "29 sec",
      demo: { href: "/demos/booking.html", label: "Try the booking demo" },
    },
    {
      title: "Work I have delivered",
      description: "Fadiva, Farrah Tutors, Nurturly Care and YRDLY.",
      src: "/videos/work-delivered.mp4",
      poster: "/videos/work-delivered.webp",
      length: "41 sec",
      demo: { href: "#projects", label: "See the projects" },
    },
  ],
  // Clients' own words. Shorten if needed, but never reword or invent.
  testimonials: [
    {
      quote:
        "We needed a centralised platform to manage our tutoring business. We now have a comprehensive tutoring management platform with dedicated portals for administrators, tutors, students and parents. He was professional, patient and attentive to our requirements.",
      name: "Rumonat Oresegun",
      role: "Founder, Farrah Tutors",
    },
    {
      quote:
        "We needed a reliable digital solution to establish our online presence and support the way we connect with customers. He was dedicated, approachable and willing to understand our vision. He demonstrated good technical problem-solving skills.",
      name: "Osen Pogoson",
      role: "Founder, Nurturly Care",
    },
    {
      quote:
        "We needed someone who could take that vision and turn it into a fully functional product. What started as an idea has become a real product serving users across Nigeria. He demonstrated exceptional commitment, technical ability and ownership.",
      name: "Boluwatife Lasisi",
      role: "Founder of YRDLY, where I lead development",
    },
    {
      quote:
        "We had an existing website that needed significant technical improvements. He was knowledgeable, thorough and willing to understand the technical challenges of the existing platform. He approached the work with a focus on improving the system and getting it ready for production.",
      name: "Fadivah",
      role: "Founder, Fadiva",
    },
  ],
  process: [
    {
      title: "Tell me the problem",
      description:
        "Send a message or voice note about what slows you down, such as orders lost in chats or bookings kept on paper.",
    },
    {
      title: "Get a fixed price in writing",
      description:
        "I reply with what I will build, how long it takes and what it costs, before any work starts.",
    },
    {
      title: "Try it before it goes live",
      description:
        "You get a private test version to use on your own phone, and we correct what doesn't fit how you work.",
    },
    {
      title: "Launch, then keep it running",
      description:
        "I show your staff how to use it, and stay available for fixes and changes after launch.",
    },
  ],
  avatarUrl: "/headshot.webp",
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
    tel: "+234 702 614 6243",
    whatsapp:
      "https://wa.me/2347026146243?text=Hello%20Oluwaferanmi%2C%20I%20saw%20your%20portfolio%20and%20I%20need%20help%20with%20",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/Oluwaferanmi-Dev",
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
      title: "Full-Stack Developer",
      logoUrl: "/funkashlogo.png",
      start: "Jan 2025",
      end: "May 2026",
      description:
        "Led frontend development of LeanSite (formerly Limpiar), a platform for property managers and cleaning agencies. Built the dashboards for admins, property managers, cleaners and agencies, and connected them to the booking, scheduling and job status APIs.",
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
        "Built responsive websites for clients in the nonprofit, music and business sectors, including donation and engagement features for Eden Restoration Program. Improved search visibility and page speed across client sites.",
    },
    {
      company: "Self-employed",
      href: "",
      badges: [],
      location: "Remote",
      title: "Freelance Full-Stack Developer",
      logoUrl: "/headshot.webp",
      start: "2020",
      end: "Present",
      description:
        "Build websites, web apps and mobile apps for clients, from planning to launch and maintenance. Projects include Farrah Tutors, Fadiva, Nurturly Care and Street Priests.",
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
      title: "Farrah Tutors",
      href: "https://www.farrahtutors.com/",
      dates: "Jan 2026 - Present",
      active: true,
      description:
        "Farrah Tutors arranged lessons by phone and message. I built its online platform as the only engineer: a public website and separate portals for admins, tutors, students and parents. It covers booking, live online classes and shared whiteboards, and each role sees only what it needs. I still maintain it.",
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "Supabase",
        "Tailwind CSS",
        "Vercel",
      ],
      links: [
        {
          type: "Website",
          href: "https://www.farrahtutors.com/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/project images/farrahtutors.webp",
      video: "",
    },
    {
      title: "Fadiva",
      href: "",
      dates: "Dec 2026",
      active: true,
      description:
        "An online store for a supermarket, café and restaurant in Abuja. Customers fill one cart from all three, then pay online, by bank transfer or after ordering on WhatsApp, for delivery or pickup. Staff manage products, prices, stock and orders from their own dashboard. I took over the project and completed it. It is in testing before launch.",
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "PostgreSQL",
        "Prisma",
        "Monnify",
        "Tailwind CSS",
      ],
      links: [
      ],
      image: "/project images/fadiva.webp",
      video: "",
    },
    {
      title: "Nurturly Care",
      href: "",
      dates: "2026",
      active: true,
      description:
        "A website and hiring system for a home-care agency in Houston, USA. Families send care enquiries online and caregivers apply with a resume. Staff move each applicant through the hiring stages on one board, and it connects to the agency's AxisCare care management software.",
      technologies: [
        "Next.js",
        "TypeScript",
        "Supabase",
        "Contentful",
        "AxisCare",
        "Resend",
        "Tailwind CSS",
      ],
      links: [
      ],
      image: "/project images/nurturly.webp",
      video: "",
    },
    {
      title: "YRDLY Web App",
      href: "https://app.yrdly.ng/",
      dates: "Current",
      active: true,
      description:
        "A neighbourhood app for Nigerian communities, with a local marketplace, events and tickets, business bookings and messaging. Marketplace payments are held until the buyer confirms delivery, and buyers can open a dispute. I built the public website too. More than 700 people had signed up by November 2026.",
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "Supabase",
        "PostGIS",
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
          type: "Website",
          href: "https://yrdly.ng/",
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
      title: "YRDLY Mobile App",
      href: "https://play.google.com/store/apps/details?id=com.yrdly",
      dates: "Current",
      active: true,
      description:
        "The YRDLY app for phones, live on Google Play. It uses the same accounts and data as the web app, and adds push notifications and offline access to the marketplace, events, bookings and messages.",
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
      ],
      image: "/project images/yrdly-mobile.webp",
      video: "",
    },
    {
      title: "Street Priests",
      href: "https://streetpriests.org",
      dates: "Aug 2025 - Nov 2025",
      active: true,
      description:
        "The website for a nonprofit in Calabar that rescues, shelters and educates children living on the street. I designed and built the full site, with clear ways for visitors to donate and volunteer.",
      technologies: [
        "React",
        "TypeScript",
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
      image: "/project images/streetpriest.webp",
      video: "",
    },
    {
      title: "LeanSite",
      href: "https://getleansite.com/",
      dates: "Jan 2025 - May 2025",
      active: true,
      description:
        "A platform for property managers and cleaning agencies, built at FUNKASH Technology. I led the frontend: four dashboards, for admins, property managers, cleaners and agencies, connected to the booking, scheduling and job status APIs.",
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
      image: "/project images/limpiar.webp",
      video: "",
    },
    {
      title: "OwnGen",
      href: "https://owngen-marketing.vercel.app",
      dates: "Nov 2026 - Present",
      active: true,
      description:
        "An AI image studio for Windows that runs on the user's own graphics card, so prompts and pictures stay on their computer. I built the website and a working desktop prototype. It has not launched yet.",
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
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
      ],
      image: "/project images/owngen.webp",
      video: "",
    },
  ],
  hackathons: [],
} as const;
