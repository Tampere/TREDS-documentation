'use client';

import { primitives, Typography } from '@tampere/treds';
import { contrast, isHex } from './utils';

export function ColorPalette() {
  return (
    <div className="palette">
      {Object.entries(primitives.colors).map(([group, stops]) => (
        <section key={group} className="palette-group">
          <Typography variant="h5" component="h3" className="palette-title">
            {group}
          </Typography>
          <ul className="swatches" role="list">
            {Object.entries(stops)
              .filter(([, hex]) => isHex(hex))
              .map(([stop, hex]) => (
                <Swatch key={stop} label={stop} hex={hex as string} />
              ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

// An <li>, so each colour's name, value and contrast are read as one item of its group.
export function Swatch({ label, hex }: { label: string; hex: string }) {
  const onWhite = contrast(hex, '#ffffff');
  return (
    <li className="swatch">
      <div className="swatch-chip" style={{ background: hex }} />
      <Typography variant="caption" component="span" className="swatch-label">
        <code>{label}</code>
        <span>{hex}</span>
        <span title="Contrast against white">{onWhite.toFixed(2)}:1</span>
      </Typography>
    </li>
  );
}
