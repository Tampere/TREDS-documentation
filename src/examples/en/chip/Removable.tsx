'use client';

import { useRef, useState } from 'react';
import { Button, Chip, vars } from '@tampere/treds';

const initialAreas = ['Hervanta', 'Kaleva', 'City centre'];

export default function Removable() {
  const [areas, setAreas] = useState(initialAreas);
  const tagsRef = useRef<HTMLDivElement>(null);
  const restoreRef = useRef<HTMLButtonElement>(null);

  // A removed tag takes its focused button with it: move focus to the next tag's remove
  // button, the previous one if the last tag went, or the restore button if none are left.
  function remove(index: number) {
    const left = areas.length - 1;
    setAreas((current) => current.filter((_, i) => i !== index));
    // Chip exposes no ref to its remove button, so find it once the list has re-rendered.
    requestAnimationFrame(() => {
      const buttons = tagsRef.current?.querySelectorAll('button');
      (buttons?.[Math.min(index, left - 1)] ?? restoreRef.current)?.focus();
    });
  }

  return (
    <div style={{ display: 'grid', gap: vars.primitives.spacing['3'], width: '100%' }}>
      <div
        ref={tagsRef}
        style={{ display: 'flex', flexWrap: 'wrap', gap: vars.primitives.spacing['2'] }}
      >
        {areas.map((area, index) => (
          <Chip key={area} onRemove={() => remove(index)} removeLabel={`Remove ${area}`}>
            {area}
          </Chip>
        ))}
      </div>
      <div>
        <Button ref={restoreRef} variant="secondary" onClick={() => setAreas(initialAreas)}>
          Restore areas
        </Button>
      </div>
    </div>
  );
}
