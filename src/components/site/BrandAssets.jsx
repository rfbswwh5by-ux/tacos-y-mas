import { useEffect } from "react";

const META_TARGETS = [
  { key: "og:image", attr: "property" },
  { key: "twitter:image", attr: "name" },
];

function setHeadTag(selector, create) {
  let node = document.head.querySelector(selector);
  if (!node) {
    node = create();
    document.head.appendChild(node);
  }
  return node;
}

export default function BrandAssets({ logoUrl }) {
  useEffect(() => {
    if (!logoUrl) return;

    const icon = setHeadTag('link[rel="icon"]', () => {
      const link = document.createElement("link");
      link.rel = "icon";
      return link;
    });
    icon.setAttribute("href", logoUrl);

    const apple = setHeadTag('link[rel="apple-touch-icon"]', () => {
      const link = document.createElement("link");
      link.rel = "apple-touch-icon";
      return link;
    });
    apple.setAttribute("href", logoUrl);

    META_TARGETS.forEach(({ key, attr }) => {
      const meta = setHeadTag(`meta[${attr}="${key}"]`, () => {
        const tag = document.createElement("meta");
        tag.setAttribute(attr, key);
        return tag;
      });
      meta.setAttribute("content", logoUrl);
    });
  }, [logoUrl]);

  return null;
}