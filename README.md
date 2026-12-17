# Automatyzuj.it – Portfolio & Software House ⚡

A modern B2B digital business card and portfolio focused on conversion. Built from scratch with performance, minimalist editorial design, and lead generation in mind, utilizing integrated meeting scheduling systems.

## Tech Stack

* **Framework:** [Next.js 16](https://nextjs.org/) (App Router, Turbopack)
* **Language:** TypeScript
* **Styling:** Tailwind CSS 4 (design tokens, full Dark/Light Mode support)
* **3D:** Three.js + React Three Fiber (real-time hero scene, lazy-loaded)
* **Typography:** Archivo variable (width axis) via `next/font`
* **Icons:** Lucide React
* **Infrastructure:** Resend (email notifications), Cal.com (booking system)

##  Key Features

* **Performance:** Static rendering, AVIF/WebP images, the WebGL scene loads only after first paint and pauses off-screen.
* **3D brand mark:** The "//" logo rendered as a glass-and-emerald object; a pre-rendered frame of the same scene is the instant poster and the Open Graph artwork.
* **Lead Generation:** Site-wide quote dialog, full contact form and direct integration with a meeting scheduling widget.
* **SEO:** Per-page canonical URLs and Open Graph images, schema.org graph (ProfessionalService, Person, FAQPage, BreadcrumbList, CreativeWork, Service), image sitemap, `llms.txt`.
* **Dynamic Portfolio:** Featured case studies (Home) and a full archive (`/realizacje`).

##  Local Setup

1. Clone the repository:
   ```bash
   git clone [https://github.com/kuben75/CleanDev.git](https://github.com/kuben75/CleanDev.git)
   ```
2. Install the dependencies:
   ```bash
   npm install
   ```
3. Configure environment variables by creating a .env.local file in the root directory:
    ```bash
      RESEND_API_KEY=re_YourResendKey
   ```
4. Run the development server:
   ```bash
   npm run dev
   ```
The application will be available at http://localhost:3000.

## License
All rights reserved. Automatyzuj.it (2026).
