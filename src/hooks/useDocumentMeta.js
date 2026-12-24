import { useEffect } from 'react';
import { siteConfig } from '../config/siteConfig';

/**
 * Sets per-route document title, meta description, Open Graph tags, and canonical URL.
 * Prepared for future SSR/prerender integration.
 */
export function useDocumentMeta({ title, description, path = '/' }) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | ${siteConfig.siteTitle}`
      : siteConfig.seoDefaults.defaultTitle;
    document.title = fullTitle;

    const desc = description || siteConfig.seoDefaults.defaultDescription;
    setMeta('name', 'description', desc);
    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', desc);
    setMeta('property', 'og:url', `${siteConfig.seoDefaults.canonicalBase}${path}`);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', `${siteConfig.seoDefaults.canonicalBase}${path}`);
  }, [title, description, path]);
}

function setMeta(attr, key, content) {
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}
