import React from 'react';
import { Text, useText } from './text';

export interface Column {
  label: Text;
  align?: 'left' | 'center' | 'right';
}

const ALIGN: Record<NonNullable<Column['align']>, string> = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
};

export interface DataTableProps {
  columns: (Column | Text)[];
  /** One array of cells per row. Cells can be plain text or any element (badges, buttons). */
  rows: React.ReactNode[][];
  /** Shown when `rows` is empty. */
  empty?: Text;
  /** Optional key per row; falls back to the index. */
  rowKeys?: string[];
}

const toColumn = (column: Column | Text): Column =>
  typeof column === 'object' && 'label' in column ? column : { label: column as Text };

export const DataTable: React.FC<DataTableProps> = ({ columns, rows, empty, rowKeys }) => {
  const tx = useText();
  const cols = columns.map(toColumn);
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-[13px] font-semibold text-slate-800">
        <thead className="bg-[#f3ecdc] text-[12.5px] uppercase tracking-wider text-slate-600 border-b border-[#e2d9c4]">
          <tr>
            {cols.map((col, index) => (
              <th
                key={index}
                className={`py-2.5 px-3 whitespace-nowrap ${ALIGN[col.align ?? 'left']}`}
              >
                {tx(col.label)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#eee6d5]">
          {rows.length === 0 && (
            <tr>
              <td
                colSpan={cols.length}
                className="py-6 px-3 text-center text-slate-500 font-semibold"
              >
                {tx(empty ?? { hi: 'कोई रिकॉर्ड नहीं', en: 'No records' })}
              </td>
            </tr>
          )}
          {rows.map((cells, rowIndex) => (
            <tr key={rowKeys?.[rowIndex] ?? rowIndex} className="hover:bg-[#f6efe1] transition">
              {cells.map((cell, cellIndex) => (
                <td
                  key={cellIndex}
                  className={`py-2.5 px-3 align-middle first:pl-4 last:pr-4 ${ALIGN[cols[cellIndex]?.align ?? 'left']}`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

/** Two-line cell: primary value with a muted second line (e.g. farmer name + district). */
export const StackedCell: React.FC<{ primary: React.ReactNode; secondary?: React.ReactNode }> = ({
  primary,
  secondary,
}) => (
  <div className="leading-tight">
    <div className="font-extrabold text-slate-900">{primary}</div>
    {secondary && (
      <div className="text-[12.5px] text-slate-500 font-semibold mt-0.5">{secondary}</div>
    )}
  </div>
);

/** Monospace cell for registration numbers, UTRs and IDs. */
export const MonoCell: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span className="font-mono text-[12.5px] font-bold text-slate-700 whitespace-nowrap">
    {children}
  </span>
);
