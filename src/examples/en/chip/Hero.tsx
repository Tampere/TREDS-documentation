'use client';

import { useId, useState } from 'react';
import { Chip, Fieldset, vars } from '@tampere/treds';

export default function Hero() {
  const [pools, setPools] = useState(true);
  const [libraries, setLibraries] = useState(false);
  const [area, setArea] = useState(true);
  const librariesId = useId();

  // The removed tag's button disappears with it, so move focus to the chip before it.
  // Chip takes no ref, but it passes `id` to its input.
  function removeArea() {
    setArea(false);
    document.getElementById(librariesId)?.focus();
  }

  return (
    <Fieldset legend="Show on map">
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: vars.primitives.spacing['2'] }}>
        <Chip checked={pools} onChange={setPools}>
          Swimming pools
        </Chip>
        <Chip id={librariesId} checked={libraries} onChange={setLibraries}>
          Libraries
        </Chip>
        {area && (
          <Chip onRemove={removeArea} removeLabel="Remove Hervanta">
            Hervanta
          </Chip>
        )}
      </div>
    </Fieldset>
  );
}
