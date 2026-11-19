import { useEffect } from 'react'
import { brand } from '../data/site.ts'

type Seo = {
  title?: string
  description?: string
  image?: string
}

function setMeta(attribute: 'name' | 'property', key: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attribute, key)
    document.head.appendChild(tag)
  }
  tag.content = content
}

/** Per-page title, description, canonical URL and Open Graph tags. */
export function useSeo({ title, description = brand.description, image = '/images/hero-1.webp' }: Seo = {}) {
  useEffect(() => {
    const fullTitle = title ? `${title} | ${brand.name}` : `${brand.name} | ${brand.tagline}`
    const url = window.location.origin + window.location.pathname
    document.title = fullTitle
    setMeta('name', 'description', description)
    setMeta('property', 'og:title', fullTitle)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:url', url)
    setMeta('property', 'og:image', window.location.origin + image)
    setMeta('name', 'twitter:title', fullTitle)
    setMeta('name', 'twitter:description', description)

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = url
  }, [title, description, image])
}
