# For My Thangha Poovey — Interactive 3D Heirloom Diary

An intimate, candlelit interactive 3D leather diary web experience built with **Google Stitch**, **Spline 3D**, **React + TypeScript**, **Tailwind CSS**, and **Motion for React**.

## Tech Stack
- **UI Design System & Layouts:** Designed via Google Stitch MCP (`Thangha Poovey Heirloom Diary` design system, desktop & mobile opening, letter-reading, and closing screens, plus botanical pressed-flower artwork).
- **3D Scene:** Built & exported via Spline MCP (`https://prod.spline.design/EErO38LkRdHEHIMb/scene.splinecode`) and integrated with `@splinetool/react-spline` and `@splinetool/runtime`.
- **Animations:** `motion/react` (Framer Motion) for smooth stage transitions, staggered paragraph & scroll-triggered reveals, floating golden dust particles, and interactive UI feedback.
- **Fallback & Mobile Optimization:** Automatic WebGL detection, load-timeout fallback, and a responsive CSS-3D leather diary fallback (`FallbackDiary3D`).

## Local Development
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
```
