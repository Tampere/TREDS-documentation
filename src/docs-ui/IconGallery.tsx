'use client';

import { useEffect, useState, type ComponentType, type SVGProps } from 'react';
import * as treds from '@tampere/treds';
import { TextField, Typography } from '@tampere/treds';
import type { Lang } from '@/i18n';
import { IconTile } from './IconTile';

// Read from the package's own exports, so a new icon appears here without editing this file.
const icons = Object.entries(treds)
  .filter(([name, value]) => name.endsWith('Icon') && typeof value === 'function')
  .sort(([a], [b]) => a.localeCompare(b)) as [string, ComponentType<SVGProps<SVGSVGElement>>][];

const labels = {
  en: {
    filter: 'Filter icons',
    clear: 'Clear',
    count: (shown: number, total: number) =>
      shown === total ? `${total} icons` : `${shown} of ${total} icons`,
    none: 'No matches. Try e.g. "search" or "arrow".',
    tile: {
      actions: 'download or copy',
      png: 'Download PNG',
      svg: 'Download SVG',
      copy: 'Copy code',
      copied: (snippet: string) => `${snippet} copied to clipboard`,
      downloaded: (fileName: string) => `${fileName} downloaded`,
      failed: (fileName: string) => `Downloading ${fileName} failed. Try again.`,
    },
  },
};

export function IconGallery({ lang }: { lang: Lang }) {
  const l = labels[lang];
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('');
  const [openName, setOpenName] = useState<string | null>(null);

  // A visually hidden message left in the page is found later, out of context.
  useEffect(() => {
    if (!status) return;
    const timer = setTimeout(() => setStatus(''), 2000);
    return () => clearTimeout(timer);
  }, [status]);

  // Cleared first, so the same message twice in a row is still announced the second time.
  function announce(message: string) {
    setStatus('');
    setTimeout(() => setStatus(message), 100);
  }
  const q = query.trim().toLowerCase().replace(/\s+/g, '');
  const shown = icons.filter(([name]) => name.toLowerCase().includes(q));

  return (
    <div className="icon-gallery">
      <TextField
        inputLabel={l.filter}
        value={query}
        onChange={(e) => setQuery(e.currentTarget.value)}
        showClearButton
        clearButtonLabel={l.clear}
        onClearButtonClick={() => setQuery('')}
      />
      <Typography variant="p2" className="icon-count" aria-live="polite">
        {shown.length ? l.count(shown.length, icons.length) : l.none}
      </Typography>
      <ul className="icon-grid">
        {shown.map(([name, Icon]) => (
          <IconTile
            key={name}
            name={name}
            Icon={Icon}
            opened={openName === name}
            onOpenChange={(opened) => setOpenName(opened ? name : null)}
            onStatus={announce}
            labels={l.tile}
          />
        ))}
      </ul>
      <p className="visually-hidden" role="status">
        {status}
      </p>
    </div>
  );
}
