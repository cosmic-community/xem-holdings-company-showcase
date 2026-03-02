# XEM Holdings Company Showcase

![App Preview](https://imgix.cosmicjs.com/ec7c71f0-161c-11f1-8e06-1f75b4341799-photo-1533750349088-cd871a92f312-1772444895263.jpg?w=1200&h=300&fit=crop&auto=format,compress)

A modern company website that showcases services, team members, testimonials, and case studies with dynamic content from Cosmic.

## Features
- CMS-powered services, team, testimonials, and case studies
- Dynamic detail pages for services and case studies
- Responsive, modern UI with Tailwind CSS
- Optimized images using imgix
- Dedicated testimonials and team pages
- Built-in Cosmic badge and console capture script

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=69a558da2f592b85452c5c15&clone_repository=69a55e312f592b85452c5c74)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create a content model for a company website with services, team members, testimonials, and case studies"

### Code Generation Prompt

> "Based on the content model I created for "Create a content model for a company website with services, team members, testimonials, and case studies", now build a complete web application that showcases this content. Include a modern, responsive design with proper navigation, content display, and user-friendly interface."

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used
- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS
- Cosmic SDK

## Getting Started

### Prerequisites
- Bun installed locally
- A Cosmic bucket with the provided content model

### Installation
```bash
bun install
bun run dev
```

## Cosmic SDK Examples
```ts
import { cosmic } from '@/lib/cosmic'

const services = await cosmic.objects
  .find({ type: 'services' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

## Cosmic CMS Integration
This app uses the Cosmic SDK in server components to fetch Services, Team Members, Testimonials, and Case Studies. Object relationships are resolved using `depth(1)` to surface related services on case studies.

## Deployment Options
- Vercel (recommended for Next.js)
- Netlify (static export if desired)

Set your environment variables in the hosting dashboard:
- `COSMIC_BUCKET_SLUG`
- `COSMIC_READ_KEY`
- `COSMIC_WRITE_KEY`

<!-- README_END -->