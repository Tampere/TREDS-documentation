'use client';

import { useEffect, useId, useState } from 'react';
import { createPortal } from 'react-dom';
import { usePathname } from 'next/navigation';
import { TextLink, Typography } from '@tampere/treds';

const sectionHeadings = '.doc-main article .prose > h2[id]';

// Built from the rendered h2s, so it needs no per-page configuration. Without JS it
// simply doesn't appear, which loses nothing: the headings are still on the page.
export function OnThisPage({ label }: { label: string }) {
  const pathname = usePathname();
  const titleId = useId();
  const [headings, setHeadings] = useState<{ id: string; text: string }[]>([]);
  const [slot, setSlot] = useState<HTMLElement | null>(null);

  // Also rebuilt on DOM changes, because a hot reload in `next dev` swaps the content without
  // changing the path.
  useEffect(() => {
    const main = document.querySelector('.doc-main');
    const read = () => {
      const found = [...document.querySelectorAll<HTMLElement>(sectionHeadings)];
      const next = found.map((h) => ({ id: h.id, text: h.textContent ?? '' }));
      setHeadings((prev) => (JSON.stringify(prev) === JSON.stringify(next) ? prev : next));
    };
    read();
    if (!main) return;
    const observer = new MutationObserver(read);
    observer.observe(main, { childList: true, subtree: true, characterData: true });
    return () => observer.disconnect();
  }, [pathname]);

  // Placed in the DOM before the first section, so keyboard and screen reader users reach it
  // after the title and lead, not after the whole page; CSS keeps it in the right-hand column.
  useEffect(() => {
    const first = document.querySelector(sectionHeadings);
    if (headings.length < 2 || !first) return;
    const el = document.createElement('div');
    el.className = 'on-this-page-slot';
    first.before(el);
    setSlot(el);
    return () => {
      el.remove();
      setSlot(null);
    };
  }, [headings]);

  if (headings.length < 2 || !slot) return null;
  return createPortal(
    <nav aria-labelledby={titleId} className="on-this-page" data-pagefind-ignore>
      <Typography variant="caption" component="h2" id={titleId} className="on-this-page-title">
        {label}
      </Typography>
      <ul>
        {headings.map((h) => (
          <li key={h.id}>
            <TextLink href={`#${h.id}`} size="p2">
              {h.text}
            </TextLink>
          </li>
        ))}
      </ul>
    </nav>,
    slot
  );
}
