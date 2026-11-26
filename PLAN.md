# Portfolio — Weraphat Pankab

แผนงาน + ขอบเขตสำหรับพอร์ตโฟลิโอ (ให้รู้ scope ตอนทำงานต่อ)

## ภาพรวม

เว็บพอร์ตโฟลิโอส่วนตัว หน้าเดียว (single page) สไตล์ **light minimal + editorial**
อ้างอิงจาก 2 งาน: [codeofsagar.in](https://codeofsagar.in/) (โครงสร้างเนื้อหา) +
[marittak.vercel.app](https://marittak.vercel.app/) (เลย์เอาต์ editorial: section ตัวเลข, marquee, status badge, process)

## ขอบเขตที่ล็อกแล้ว (Decisions)

| เรื่อง | ค่าที่เลือก |
|---|---|
| Stack | Next.js 16.4.6 + Tailwind CSS 4 + TypeScript (App Router) · package manager: **bun** |
| ธีม | Light minimal (พื้น `#faf9f7`, ตัวอักษร `#1c1b1a`) |
| ภาษา | English หลัก + Thai (ปุ่มสลับ EN/TH) |
| Fonts | Inter (sans) · Noto Sans Thai (ไทย) · Instrument Serif (หัว/สำเนียง) |
| เนื้อหาส่วนตัว | ❌ ไม่ใส่ (อายุ, ค่านิยม, เป้าหมายชีวิต) |
| 3D / ตัวละครขยับ | ❌ ไม่ใส่ |

## Sections (ลำดับบนหน้า)

| # | Section | id | ไฟล์ | เนื้อหา |
|---|---|---|---|---|
| — | Nav | — | `components/Nav.tsx` | โลโก้ WP + ลิงก์ + ปุ่ม EN/TH |
| — | Hero | `#top` | `components/Hero.tsx` | ชื่อใหญ่ + tagline + stats + CTA + รูป |
| — | Marquee | — | `components/Marquee.tsx` | ข้อความวิ่ง "Open to work ✳ …" |
| — | What I do | `#what-i-do` | `components/WhatIDo.tsx` | 4 การ์ด Frontend/Backend/Database/UX-UI |
| 01 | Selected Work | `#work` | `components/SelectedWork.tsx` | 3 โปรเจค (ERP, Excel, LINE) |
| 02 | About | `#about` | `components/About.tsx` | bio + facts + Currently |
| 03 | Skills | `#skills` | `components/Skills.tsx` | tech stack + Strong/Developing |
| 04 | How I work | `#process` | `components/HowIWork.tsx` | Plan→Design→Build→Ship |
| 05 | Contact | `#contact` | `components/Contact.tsx` | email + GitHub + footer (เวลา Bangkok + back-to-top) |

## โครงสร้างไฟล์สำคัญ

```
src/
  app/
    layout.tsx        # fonts + metadata + LanguageProvider
    page.tsx          # ประกอบทุก section
    globals.css       # ธีม + reveal + mask + marquee animation
  components/          # sections + Reveal/MaskReveal/Parallax/SmoothScroll/LanguageToggle/LocalTime/BackToTop
  lib/
    content.ts        # ข้อมูลทั้งหมด (bilingual) + types
    i18n.tsx          # LanguageProvider + useLanguage (context)
    lenis.ts          # lenis instance singleton
public/profile.jpg     # รูปโปรไฟล์ (460×460)
```

## Scroll animation (เพิ่มแล้ว)

- **Lenis** (`gsap` + `lenis`) — smooth scroll + จัดการลิงก์ `#anchor` อัตโนมัติ · mount ใน `layout.tsx` ผ่าน `SmoothScroll.tsx`
- **GSAP ScrollTrigger**
  - `MaskReveal.tsx` — หัวข้อ/ชื่อใหญ่เลื่อนขึ้นจาก mask (hero + หัว section)
  - `Parallax.tsx` — รูปโปรไฟล์ขยับตาม scroll แบบ scrub
  - `Reveal.tsx` — fade-up ตอน scroll (IntersectionObserver + CSS transition)
- เคารพ `prefers-reduced-motion` (ปิด animation ทั้งหมดเมื่อผู้ใช้ตั้งลด motion)

## แหล่งข้อมูล

- เนื้อหามาจาก: `C:\Users\pgpla\Desktop\About_me_for_note\about me` (brain/*.md)
- ข้อมูลส่วนตัว: ชื่อ Weraphat Pankab · GitHub `github.com/pgplagrob` · email `pgplagrob@gmail.com`

## รายการที่เหลือ (TODO)

- [ ] เปิด `npm run dev` เช็กหน้าตา/ responsive บนเบราว์เซอร์จริง
- [ ] ปรับเนื้อหา tagline / description ตามที่อยากแก้ (อยู่ใน `lib/content.ts`)
- [ ] เพิ่ม favicon เอง (ตอนนี้ยังเป็น default Next.js) ใน `public/`
- [ ] เพิ่ม OG image / metadata สำหรับแชร์ (ตอนนี้มีแค่ title+description)
- [ ] เพิ่ม LinkedIn / social อื่นเมื่อมีข้อมูล
- [ ] ใส่ลิงก์ repo/screenshot จริงของแต่ละโปรเจคเมื่อพร้อม
- [ ] Deploy (เช่น Vercel) — ยังไม่ได้ทำ
- [ ] (ไม่บังคับ) แก้ warning `turbopack.root` เพราะ `package-lock.json` อยู่นอก git repo — ตั้ง `turbopack.root` ใน `next.config.ts`

## วิธีรัน

```bash
bun run dev      # เริ่ม dev server (http://localhost:3000)
bun run build    # build production
bun run lint     # eslint
```

## ตัดออก (ไม่ทำ)

ตัวละคร 3D · Testimonials · Brands/clients · หน้า Photography/Playground/FAQ · Sound toggle · เนื้อหาส่วนตัว (อายุ/ค่านิยม/เป้าหมาย)
