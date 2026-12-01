import React, { createContext, useContext, useEffect, useState } from 'react';
import { defaults } from './defaults.js';
import { sanityClient, CONTENT_QUERY } from './sanity.js';

const ContentContext = createContext(defaults);
export const useContent = () => useContext(ContentContext);

// Empty/missing Sanity fields fall back to the built-in copy, field by field.
const filled = (v) => v !== null && v !== undefined && v !== '' && !(Array.isArray(v) && v.length === 0);
const mergeObject = (base, incoming) => {
  const out = { ...base };
  if (incoming) for (const [k, v] of Object.entries(incoming)) if (filled(v)) out[k] = v;
  return out;
};
const mergeList = (base, incoming) => (filled(incoming) ? incoming : base);

function merge(remote) {
  return {
    settings: mergeObject(defaults.settings, remote.settings),
    home: mergeObject(defaults.home, remote.home),
    contact: mergeObject(defaults.contact, remote.contact),
    faqs: mergeList(defaults.faqs, remote.faqs),
    reviews: mergeList(defaults.reviews, remote.reviews),
    gallery: mergeList(defaults.gallery, remote.gallery),
  };
}

export function ContentProvider({ children }) {
  const [content, setContent] = useState(defaults);

  useEffect(() => {
    if (!sanityClient) return;
    let cancelled = false;
    sanityClient
      .fetch(CONTENT_QUERY)
      .then((remote) => !cancelled && setContent(merge(remote)))
      .catch((err) => console.warn('Sanity fetch failed, using built-in content:', err));
    return () => {
      cancelled = true;
    };
  }, []);

  return <ContentContext.Provider value={content}>{children}</ContentContext.Provider>;
}

// "a\n\nb" -> ['a', 'b']
export const paragraphs = (text) => (text || '').split(/\n{2,}/).filter(Boolean);
// "077144 59384" -> "07714459384"
export const phoneHref = (phone) => `tel:${(phone || '').replace(/\s+/g, '')}`;
