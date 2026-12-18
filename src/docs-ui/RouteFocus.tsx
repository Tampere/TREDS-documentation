'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

// Client-side navigation leaves focus on the link that was followed, so a keyboard user has to
// tab through the chrome again and a screen reader doesn't announce the new page. Move focus to
// the new page's title instead, or to the section a `#hash` points to. Skipped on first load
// (focus belongs at the document start) and on hash-only changes (the pathname stays the same;
// the target heading takes focus itself).
export function RouteFocus() {
  const pathname = usePathname();
  const previous = useRef(pathname);

  useEffect(() => {
    if (previous.current === pathname) return;
    previous.current = pathname;
    const hash = decodeURIComponent(window.location.hash.slice(1));
    const target =
      (hash && document.getElementById(hash)) || document.querySelector<HTMLElement>('main h1');
    target?.focus();
  }, [pathname]);

  return null;
}
