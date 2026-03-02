export interface CosmicImage {
  url: string
  imgix_url: string
}

export interface CosmicObject {
  id: string
  slug: string
  title: string
  content?: string
  metadata?: Record<string, unknown>
  type?: string
  created_at?: string
  modified_at?: string
}

export interface Service extends CosmicObject {
  type?: 'services'
  metadata?: {
    name?: string
    short_description?: string
    detailed_overview?: string
    icon_image?: CosmicImage
  }
}

export interface TeamMember extends CosmicObject {
  type?: 'team-members'
  metadata?: {
    name?: string
    role_title?: string
    short_bio?: string
    headshot?: CosmicImage
  }
}

export interface Testimonial extends CosmicObject {
  type?: 'testimonials'
  metadata?: {
    client_name?: string
    company?: string
    quote?: string
    client_photo?: CosmicImage
  }
}

export interface CaseStudy extends CosmicObject {
  type?: 'case-studies'
  metadata?: {
    title?: string
    summary?: string
    body_content?: string
    featured_image?: CosmicImage
    related_service?: Service
  }
}