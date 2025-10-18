# Tej Kumar G - Resume Website

A modern, premium resume website built with Next.js, TypeScript, and Tailwind CSS.

## Features

- **Responsive Design**: Works perfectly on all devices
- **Dark/Light Theme**: Toggle between dark and light modes
- **Smooth Animations**: Professional animations and transitions
- **Static Export**: Optimized for fast loading and easy deployment
- **SEO Optimized**: Meta tags and OpenGraph for better discoverability

## Sections

- Hero section with introduction
- Key achievements showcase
- Professional experience timeline
- Featured projects with expandable details
- Comprehensive technical skills
- Contact information

## Getting Started

### Prerequisites

- Node.js 18+ installed

### Installation

```bash
npm install
```

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the website.

### Build

Build the production version:

```bash
npm run build
```

The static site will be exported to the `out` folder.

## Deployment Options

### Option 1: Vercel (Recommended)

1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Deploy:
   ```bash
   vercel
   ```

### Option 2: Netlify

1. Install Netlify CLI:
   ```bash
   npm i -g netlify-cli
   ```

2. Deploy:
   ```bash
   npm run build
   netlify deploy --prod --dir=out
   ```

### Option 3: GitHub Pages

1. Build the site:
   ```bash
   npm run build
   ```

2. Push the `out` folder to your gh-pages branch

### Option 4: Any Static Hosting

The `out` folder contains the complete static website. You can upload it to:
- AWS S3 + CloudFront
- Google Cloud Storage
- Azure Static Web Apps
- Cloudflare Pages
- Any web server (nginx, Apache, etc.)

## Project Structure

```
resume-website/
├── app/
│   ├── globals.css          # Global styles
│   ├── layout.tsx            # Root layout with metadata
│   └── page.tsx              # Main homepage
├── components/
│   ├── ThemeToggle.tsx       # Dark/light theme toggle
│   ├── Hero.tsx              # Hero section
│   ├── Achievements.tsx      # Key achievements
│   ├── Experience.tsx        # Professional experience
│   ├── Projects.tsx          # Featured projects
│   ├── Skills.tsx            # Technical skills
│   └── Contact.tsx           # Contact section
├── public/                   # Static assets
├── next.config.ts            # Next.js configuration
├── tailwind.config.ts        # Tailwind configuration
└── tsconfig.json             # TypeScript configuration
```

## Customization

To update the resume content:
1. Edit the component files in the `components/` folder
2. Update personal information in the respective components
3. Modify colors and styling in `tailwind.config.ts` and `app/globals.css`

## Technologies Used

- **Next.js 15**: React framework for production
- **TypeScript**: Type-safe development
- **Tailwind CSS 3**: Utility-first CSS framework
- **React 19**: UI library

## License

Copyright © 2025 Tej Kumar G. All rights reserved.
