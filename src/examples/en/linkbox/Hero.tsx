'use client';

import { Linkbox, vars } from '@tampere/treds';

export default function Hero() {
  return (
    // role: Safari drops the list role from a list with list-style: none.
    <ul
      role="list"
      style={{
        listStyle: 'none',
        margin: 0,
        padding: 0,
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(16rem, 1fr))',
        gap: vars.primitives.spacing['3'],
        width: '100%',
      }}
    >
      <li>
        <Linkbox
          href="#housing"
          eyebrow="Services"
          title="Housing"
          description="Rental housing, plots and housing advice."
        />
      </li>
      <li>
        <Linkbox
          href="#transport"
          eyebrow="Services"
          title="Transport"
          description="Public transport, parking and street works."
        />
      </li>
    </ul>
  );
}
