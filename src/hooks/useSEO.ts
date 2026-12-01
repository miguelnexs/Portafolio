import { useEffect } from "react";
import { BRAND } from "@/lib/brand";

interface SEOProps {
  title: string;
  description: string;
  path?: string;
}

function setMeta(selector: string, attr: "name" | "property", key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

export function useSEO({ title, description, path = "/" }: SEOProps) {
  useEffect(() => {
    const fullTitle = title.includes(BRAND.name) ? title : `${title} | ${BRAND.name}`;
    const canonicalUrl = `${BRAND.siteUrl}${path === "/" ? "/" : path}`;

    document.title = fullTitle;
    setMeta('meta[name="description"]', "name", "description", description);
    setMeta('meta[property="og:title"]', "property", "og:title", fullTitle);
    setMeta('meta[property="og:description"]', "property", "og:description", description);
    setMeta('meta[property="og:url"]', "property", "og:url", canonicalUrl);
    setMeta('meta[name="twitter:title"]', "name", "twitter:title", fullTitle);
    setMeta('meta[name="twitter:description"]', "name", "twitter:description", description);
    setMeta('meta[name="twitter:url"]', "name", "twitter:url", canonicalUrl);

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;
  }, [title, description, path]);
}

