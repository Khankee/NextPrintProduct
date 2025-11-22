# Product Printer Application

## Overview
Simple one-page Next.js web application for printing product information (name and price in KZT) optimized for thermal receipt printers.

## Features
- Product name and price input form
- Browser-based print functionality using window.print()
- Print-optimized CSS for thermal receipt printers (XP-365B compatible)
- Responsive design with Tailwind CSS
- Russian language labels (Названия, Цена)

## Tech Stack
- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS v3

## Project Structure
```
/
├── app/
│   ├── page.tsx          # Main page with product form and print functionality
│   ├── layout.tsx        # Root layout
│   └── globals.css       # Global styles with thermal printer print media queries
├── next.config.ts        # Next.js configuration
├── tailwind.config.ts    # Tailwind CSS configuration
├── tsconfig.json         # TypeScript configuration
└── package.json          # Dependencies and scripts
```

## Running the Application
- Dev server: `npm run dev` (runs on port 5000)
- Build: `npm run build`
- Start production: `npm start`

## How to Use
1. Enter product name in the first field
2. Enter price (in KZT) in the second field
3. Click "Print Product Label" button
4. Browser print dialog will appear showing only the product information
5. Select your XP-365B thermal printer and print

## Printer Configuration
- Optimized for XP-365B thermal printer (58mm paper width)
- Supports paper widths: 20-82mm
- Minimal margins for thermal receipt format
- Monospace font for better thermal printer compatibility

## Recent Changes
- 2025-11-22: Initial project setup with Next.js, React, and Tailwind CSS
- 2025-11-22: Implemented product form with print functionality
- 2025-11-22: Added print-optimized CSS for clean output
- 2025-11-22: Optimized print layout for XP-365B thermal printer (58mm paper)
- 2025-11-22: Changed labels to Russian (Названия, Цена)
- 2025-11-22: Removed "Product Information" heading from print output
