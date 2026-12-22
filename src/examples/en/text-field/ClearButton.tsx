'use client';

import { useState } from 'react';
import { TextField } from '@tampere/treds';

export default function ClearButton() {
  const [value, setValue] = useState('Hämeenkatu 1');
  return (
    <TextField
      inputLabel="Street address"
      autoComplete="street-address"
      value={value}
      onChange={(e) => setValue(e.currentTarget.value)}
      showClearButton
      clearButtonLabel="Clear street address"
      onClearButtonClick={() => setValue('')}
    />
  );
}
