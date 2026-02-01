'use client';

import DataTableRD, { TableColumn } from 'react-data-table-component';

interface DataTableProps<T> {
  title?: string;
  columns: TableColumn<T>[];
  data: T[];
  progressPending?: boolean;
  onRowClicked?: (row: T) => void;
}

const customStyles = {
  header: { style: { fontSize: '22px', fontWeight: 'bold', color: '#EEEEEE', backgroundColor: '#222831' } },
  headRow: { style: { backgroundColor: '#393E46', borderBottom: '1px solid #222831' } },
  headCells: { style: { fontWeight: '600', fontSize: '14px', color: '#EEEEEE' } },
  rows: { style: { minHeight: '60px', fontSize: '14px', color: '#EEEEEE', backgroundColor: '#222831' } },
  pagination: { style: { borderTop: '1px solid #393E46', color: '#EEEEEE', backgroundColor: '#222831' } },
};

export default function DataTable<T>({ title, columns, data, progressPending, onRowClicked }: DataTableProps<T>) {
  // Tambahkan kolom No otomatis
  const columnsWithNo: TableColumn<T>[] = [
    {
      name: 'No',
      selector: (_, index) => index + 1,
      width: '60px',
      sortable: false,
    },
    ...columns,
  ];

  return (
    <div className="overflow-x-auto">
      <DataTableRD
        title={title}
        columns={columnsWithNo}
        data={data}
        progressPending={progressPending}
        pagination
        highlightOnHover
        responsive
        dense
        customStyles={customStyles}
        onRowClicked={onRowClicked}
      />
    </div>
  );
}
