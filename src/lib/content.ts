export type Locale = "en" | "th";

export type L = { en: string; th: string };

export function pick(l: L, locale: Locale): string {
  return l[locale];
}

export interface Project {
  slug: string;
  name: string;
  index: string;
  category: L;
  tagline: L;
  description: L;
  highlights: L[];
  status: L;
  statusTone: "active" | "demo" | "progress";
  stack: string[];
}

export const nav = {
  work: { en: "Work", th: "ผลงาน" },
  about: { en: "About", th: "เกี่ยวกับ" },
  skills: { en: "Skills", th: "ทักษะ" },
  contact: { en: "Contact", th: "ติดต่อ" },
};

export const hero = {
  meta: { en: "Portfolio — Vol. 01", th: "Portfolio — Vol. 01" },
  status: { en: "Open for work", th: "เปิดรับงาน" },
  role: { en: "Full Stack Developer", th: "Full Stack Developer" },
  tagline: {
    en: "From interface to API.",
    th: "ตั้งแต่หน้าตา UI ไปจนถึง API",
  },
  intro: {
    en: "I build clean, thoughtful web applications — from the interface to the API and the database.",
    th: "ผมสร้างเว็บแอปพลิเคชันที่สะอาดและคิดมาอย่างดี ตั้งแต่หน้าตา UI ไปจนถึง API และฐานข้อมูล",
  },
  ctaWork: { en: "View work", th: "ดูผลงาน" },
  ctaContact: { en: "Get in touch", th: "ติดต่อ" },
  stats: [
    { value: "3", label: { en: "Projects built", th: "โปรเจค" } },
    { value: "4 mo", label: { en: "Internship", th: "ฝึกงาน" } },
    { value: "1", label: { en: "Semester to go", th: "เทอมก่อนจบ" } },
  ],
};

export const marquee = {
  open: { en: "Open to work", th: "เปิดรับงาน" },
  tech: [
    "Full Stack",
    "Frontend",
    "Backend",
    "Database",
    "UX/UI",
    "TypeScript",
    "Next.js",
    "React",
    "Node.js",
    "Prisma",
  ],
};

export const whatIdo = {
  kicker: { en: "What I do", th: "สิ่งที่ผมทำ" },
  heading: { en: "Four things I'm good at.", th: "สี่สิ่งที่ผมถนัด" },
  items: [
    {
      key: "frontend",
      title: { en: "Frontend", th: "Frontend" },
      desc: {
        en: "Responsive, accessible interfaces with React and Next.js — built to feel fast and look sharp.",
        th: "สร้างหน้าตาเว็บที่ responsive และเข้าถึงง่ายด้วย React และ Next.js ให้รู้สึกเร็วและสวยคม",
      },
      tags: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    },
    {
      key: "backend",
      title: { en: "Backend", th: "Backend" },
      desc: {
        en: "APIs, authentication, and server logic with Node.js, Express, and Bun.",
        th: "ทำ API, Authentication และฝั่ง server ด้วย Node.js, Express และ Bun",
      },
      tags: ["Node.js", "Express", "Bun"],
    },
    {
      key: "database",
      title: { en: "Database", th: "Database" },
      desc: {
        en: "Schema design and queries with MySQL and Prisma — modeled to match how the data is used.",
        th: "ออกแบบ schema และ query ด้วย MySQL และ Prisma ให้ตรงกับวิธีการใช้ข้อมูลจริง",
      },
      tags: ["MySQL", "Prisma", "SQLite"],
    },
    {
      key: "uxui",
      title: { en: "UX/UI", th: "UX/UI" },
      desc: {
        en: "Interfaces with a strong sense of UX/UI, confident with Tailwind CSS and shadcn/ui.",
        th: "ออกแบบ UI ด้วยความเข้าใจ UX/UI มั่นใจในการใช้ Tailwind CSS และ shadcn/ui",
      },
      tags: ["Tailwind CSS", "shadcn/ui", "Design systems"],
    },
  ],
};

export const work = {
  kicker: { en: "Selected work", th: "ผลงาน" },
  heading: { en: "Three projects worth your time.", th: "สามโปรเจคที่อยากให้ดู" },
  sub: {
    en: "Built start to finish, and still growing.",
    th: "ลงมือทำเองตั้งแต่ต้น และยังพัฒนาต่อเนื่อง",
  },
};

export const projects: Project[] = [
  {
    slug: "erp",
    name: "Pocky — ERP",
    index: "01",
    category: { en: "ERP — Software house", th: "ERP — Software House" },
    tagline: {
      en: "ERP system for field & contract staff",
      th: "ระบบ ERP สำหรับพนักงานภาคสนามและพนักงานตามสัญญา",
    },
    description: {
      en: "An ERP platform built for a software house — managing employees, partner companies, contracts, and branches. Staff check in through LINE LIFF, while admin and HR run everything from a dashboard.",
      th: "แพลตฟอร์ม ERP ที่พัฒนาให้ Software House สำหรับจัดการพนักงาน บริษัทคู่สัญญา สัญญาจ้าง และสาขา พนักงานเช็กอินผ่าน LINE LIFF ส่วน Admin และ HR จัดการทุกอย่างผ่าน Dashboard",
    },
    highlights: [
      {
        en: "Led the frontend and contributed backend + API integration",
        th: "รับผิดชอบ Frontend เป็นหลัก พร้อมทำ Backend และเชื่อม API บางส่วน",
      },
      {
        en: "Built company & contract modules with CRUD and batch APIs",
        th: "พัฒนาโมดูลบริษัทและสัญญาจ้าง พร้อม CRUD และ batch API",
      },
      {
        en: "Built the HR dashboard with date filters, search, and pagination",
        th: "พัฒนา HR Dashboard พร้อมตัวกรองวันที่ การค้นหา และ pagination",
      },
      {
        en: "Connected contract data to Pocky and work status",
        th: "เชื่อมข้อมูลสัญญากับ Pocky และสถานะการปฏิบัติงาน",
      },
    ],
    status: {
      en: "Demo — some modules connect to real systems, not yet production-ready",
      th: "ระดับเดโม — บางโมดูลเชื่อมระบบจริงแล้ว แต่ยังไม่พร้อม Production",
    },
    statusTone: "demo",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Prisma",
      "MySQL",
      "LINE LIFF",
    ],
  },
  {
    slug: "excel-converter",
    name: "Excel Converter",
    index: "02",
    category: { en: "Web app — Data tooling", th: "เว็บแอป — เครื่องมือข้อมูล" },
    tagline: {
      en: "Convert asset data into a fixed Excel template",
      th: "แปลงข้อมูลสินทรัพย์เป็น Excel Template ที่กำหนด",
    },
    description: {
      en: "A web app that imports raw asset data and converts it into a company-defined Excel template — cutting hours of manual entry across many files and sheets.",
      th: "เว็บแอปที่นำเข้าไฟล์ข้อมูลสินทรัพย์และแปลงเป็น Excel Template ตามที่บริษัทกำหนด ช่วยลดงานกรอกข้อมูลจำนวนมากในหลายไฟล์และหลายชีต",
    },
    highlights: [
      {
        en: "Import and convert data into the target template",
        th: "นำเข้าไฟล์ข้อมูลและแปลงออกตาม Template",
      },
      {
        en: "Validate and fix source data before conversion",
        th: "ตรวจสอบและแก้ไขข้อมูลต้นฉบับก่อนแปลง",
      },
      {
        en: "Save and switch templates as company formats change",
        th: "บันทึกและเปลี่ยน Template เมื่อรูปแบบของบริษัทเปลี่ยน",
      },
    ],
    status: {
      en: "~70–80% conversion accuracy — active development",
      th: "แปลงข้อมูลได้ประมาณ 70–80% — พัฒนาต่อเนื่อง",
    },
    statusTone: "active",
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "ExcelJS",
      "SheetJS (xlsx)",
      "JSZip",
      "Python (openpyxl)",
      "Google GenAI SDK",
    ],
  },
  {
    slug: "line-booking",
    name: "LINE Queue Booking",
    index: "03",
    category: { en: "LINE bot — Booking", th: "LINE bot — ระบบจอง" },
    tagline: {
      en: "Barbershop queue booking through LINE",
      th: "ระบบจองคิวร้านตัดผมผ่าน LINE",
    },
    description: {
      en: "A booking system that shows open slots as LINE Flex Messages and lets customers book in-chat — reducing wait time at the shop.",
      th: "ระบบจองคิวที่แสดง Slot ว่างเป็น Flex Message และให้ลูกค้าจองผ่านแชท ช่วยลดการรอคิวที่ร้าน",
    },
    highlights: [
      {
        en: "Flex Message slots with button and command booking",
        th: "แสดง Slot ว่างเป็น Flex Message และจองผ่านปุ่มหรือคำสั่ง",
      },
      {
        en: "Prevent duplicate & full slots with transaction + retry",
        th: "ป้องกันการจองซ้ำและ Slot เต็ม พร้อม transaction และ retry",
      },
      {
        en: "Cancel bookings and release slots via backend API",
        th: "ยกเลิกการจองและคืนความจุ Slot ผ่าน Backend API",
      },
      {
        en: "Admin dashboard: today's queue, COMPLETED status, soft-delete slots",
        th: "Admin Dashboard แสดงคิววันนี้ เปลี่ยนสถานะ และปิด Slot แบบ soft delete",
      },
    ],
    status: {
      en: "Frontend + admin dashboard working locally; backend/runtime issues remain — not yet deployed",
      th: "Frontend และ Admin Dashboard ใช้งานได้ใน local ส่วน Backend/runtime ยังมีปัญหา ยังไม่ Deploy",
    },
    statusTone: "progress",
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "shadcn/ui",
      "Bun",
      "Express 5",
      "Prisma 7",
      "SQLite",
      "LINE Messaging API",
      "Webhook",
      "Flex Message",
    ],
  },
];

export const about = {
  kicker: { en: "About", th: "เกี่ยวกับฉัน" },
  heading: {
    en: "Frontend-leaning developer, growing into full stack.",
    th: "ถนัด Frontend กำลังเติบโตสู่ Full Stack",
  },
  body: [
    {
      en: "I'm a final-year student with one semester to go, coming off a four-month internship, and preparing to begin my career as a Full Stack Developer.",
      th: "ผมเป็นนักศึกษาปี 4 เหลืออีกหนึ่งเทอม ผ่านการฝึกงานมา 4 เดือน และกำลังเตรียมตัวเข้าสู่สายงาน Full Stack Developer",
    },
    {
      en: "I care about clean interfaces and solid fundamentals — comfortable on the frontend with React and Tailwind, while actively deepening my backend, database, and API skills.",
      th: "ผมใส่ใจเรื่องหน้าตาและประสบการณ์การใช้งานเป็นพิเศษ ถนัดฝั่ง Frontend กับ React และ Tailwind และกำลังพัฒนาทักษะ Backend ฐานข้อมูล และ API อย่างต่อเนื่อง",
    },
  ],
  facts: [
    { en: "Final-year student", th: "นักศึกษาปี 4" },
    { en: "4-month internship", th: "ฝึกงาน 4 เดือน" },
    { en: "1 semester to graduation", th: "เหลือ 1 เทอมก่อนจบ" },
  ],
  currentlyTitle: { en: "Currently", th: "ตอนนี้" },
  currently: [
    {
      en: "Deepening backend & database skills",
      th: "พัฒนาทักษะ Backend และฐานข้อมูล",
    },
    {
      en: "Building a portfolio of real projects",
      th: "สร้าง portfolio จากโปรเจคจริง",
    },
    {
      en: "Preparing for Full Stack roles",
      th: "เตรียมตัวเข้าสู่สายงาน Full Stack",
    },
  ],
};

export const skills = {
  kicker: { en: "Skills", th: "ทักษะ" },
  heading: { en: "What I work with", th: "สิ่งที่ผมใช้งาน" },
  stackTitle: { en: "Tech stack", th: "Tech stack" },
  strongTitle: { en: "Strong", th: "ถนัด" },
  strong: [
    { en: "Good sense of UX/UI", th: "เข้าใจงาน UX/UI ค่อนข้างดี" },
    {
      en: "Confident with shadcn/ui & Tailwind CSS",
      th: "ใช้ shadcn/ui และ Tailwind CSS ได้อย่างมั่นใจ",
    },
  ],
  developingTitle: { en: "Developing", th: "กำลังพัฒนา" },
  developing: [
    { en: "Backend development", th: "การพัฒนา Backend" },
    { en: "Database design", th: "การออกแบบและเข้าใจฐานข้อมูล" },
    { en: "Building APIs", th: "การสร้าง API" },
    { en: "Auth & login systems", th: "ระบบ Login และ Authentication" },
    { en: "ERP systems", th: "การพัฒนาระบบ ERP" },
  ],
  stack: [
    "JavaScript",
    "TypeScript",
    "Python",
    "Next.js",
    "React",
    "Node.js",
    "Express",
    "Bun",
    "MySQL",
    "Prisma",
    "shadcn/ui",
    "Tailwind CSS",
  ],
};

export const process = {
  kicker: { en: "How I work", th: "วิธีทำงาน" },
  heading: { en: "Four steps. No mystery.", th: "สี่ขั้นตอน ตรงไปตรงมา" },
  steps: [
    {
      index: "01",
      title: { en: "Plan", th: "วางแผน" },
      desc: {
        en: "Understand the goal, list the work, and agree on scope before writing code.",
        th: "ทำความเข้าใจเป้าหมาย ลิสต์งาน และตกลงขอบเขตก่อนเริ่มเขียนโค้ด",
      },
    },
    {
      index: "02",
      title: { en: "Design", th: "ออกแบบ" },
      desc: {
        en: "Sketch the interface and data model so the build is clear from the start.",
        th: "ร่างหน้าตาและโครงสร้างข้อมูลให้ชัดเจนก่อนลงมือ",
      },
    },
    {
      index: "03",
      title: { en: "Build", th: "พัฒนา" },
      desc: {
        en: "Write it in small, testable steps — frontend, backend, and database together.",
        th: "ลงมือทำทีละส่วนแบบตรวจสอบได้ ทั้ง frontend, backend และฐานข้อมูล",
      },
    },
    {
      index: "04",
      title: { en: "Ship", th: "ส่งมอบ" },
      desc: {
        en: "Verify, build, and deliver something that works on real devices.",
        th: "ตรวจสอบ build และส่งมอบสิ่งที่ใช้งานได้จริง",
      },
    },
  ],
};

export const contact = {
  kicker: { en: "Contact", th: "ติดต่อ" },
  heading: {
    en: "Got a project in mind? Let's talk.",
    th: "มีโปรเจคไหม? มาคุยกัน",
  },
  body: {
    en: "Open to Full Stack Developer roles and collaborations. Say hello anytime.",
    th: "เปิดรับตำแหน่ง Full Stack Developer และงานร่วมกัน ทักมาได้เลย",
  },
  status: { en: "Open for work", th: "เปิดรับงาน" },
  email: "pgplagrob@gmail.com",
  githubLabel: "github.com/pgplagrob",
  githubUrl: "https://github.com/pgplagrob",
  rights: {
    en: "All rights reserved.",
    th: "สงวนลิขสิทธิ์",
  },
};
