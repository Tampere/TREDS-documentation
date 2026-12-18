'use client';

import { useId, useRef, useState } from 'react';
import {
  Pagination,
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHeader,
  TableHeaderCell,
  TableRow,
  Typography,
  vars,
} from '@tampere/treds';

const permits = Array.from({ length: 9 }, (_, i) => ({
  id: `PL-${1041 + i}`,
  status: i % 3 === 0 ? 'In progress' : 'Granted',
}));
const pageSize = 3;
const pageCount = Math.ceil(permits.length / pageSize);

export default function WithPagination() {
  const [page, setPage] = useState(0);
  const headingId = useId();
  const heading = useRef<HTMLHeadingElement>(null);

  // TableHeader's title can't take focus, so the page number lives in a heading that can.
  function changePage(index: number) {
    setPage(index);
    heading.current?.focus();
  }

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: vars.primitives.spacing['2'],
        width: '100%',
      }}
    >
      <Typography variant="h4" component="h4" id={headingId} ref={heading} tabIndex={-1}>
        Parking permits, page {page + 1} of {pageCount}
      </Typography>
      <Table aria-labelledby={headingId}>
        <TableHeader>
          <TableRow>
            <TableHeaderCell scope="col">ID</TableHeaderCell>
            <TableHeaderCell scope="col">Status</TableHeaderCell>
          </TableRow>
        </TableHeader>
        <TableBody>
          {permits.slice(page * pageSize, (page + 1) * pageSize).map((permit) => (
            <TableRow key={permit.id}>
              <TableHeaderCell scope="row">{permit.id}</TableHeaderCell>
              <TableCell>{permit.status}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <TableFooter variant="div">
        <Pagination
          pageCount={pageCount}
          activePageIndex={page}
          onPageChange={changePage}
          getAriaLabelForButton={(index) => `Page ${index + 1} of ${pageCount}`}
          leftButtonLabel="Previous page"
          rightButtonLabel="Next page"
        />
      </TableFooter>
    </div>
  );
}
