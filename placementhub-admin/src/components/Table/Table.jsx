import React from 'react';
import { ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';
import './Table.css';

export const Table = ({
  children,
  striped = false,
  compact = false,
  hoverable = true,
  className = '',
  ...props
}) => {
  const tableClasses = [
    'table-element',
    striped ? 'table-striped' : '',
    compact ? 'table-compact' : '',
    className
  ].filter(Boolean).join(' ');

  return (
    <div className="table-container">
      <table className={tableClasses} {...props}>
        {children}
      </table>
    </div>
  );
};

export const TableHeader = ({ children, className = '', ...props }) => (
  <thead className={`table-header ${className}`} {...props}>
    {children}
  </thead>
);

export const TableBody = ({ children, className = '', ...props }) => (
  <tbody className={`table-body ${className}`} {...props}>
    {children}
  </tbody>
);

export const TableRow = ({
  children,
  selected = false,
  hoverable = true,
  className = '',
  ...props
}) => {
  const rowClasses = [
    'table-row',
    hoverable ? 'table-row-hover' : '',
    selected ? 'table-row-selected' : '',
    className
  ].filter(Boolean).join(' ');

  return (
    <tr className={rowClasses} {...props}>
      {children}
    </tr>
  );
};

export const TableHead = ({ children, className = '', ...props }) => (
  <th className={`table-head ${className}`} {...props}>
    {children}
  </th>
);

export const TableSortHeader = ({
  children,
  sortable = true,
  sortDirection = null, // 'asc' | 'desc' | null
  onSort,
  className = '',
  ...props
}) => {
  return (
    <th
      className={`table-head ${sortable ? 'table-sort-header' : ''} ${className}`}
      onClick={sortable ? onSort : undefined}
      {...props}
    >
      <div className="table-sort-content">
        <span>{children}</span>
        {sortable && (
          <span style={{ display: 'inline-flex', opacity: sortDirection ? 1 : 0.4 }}>
            {sortDirection === 'asc' ? (
              <ArrowUp size={14} />
            ) : sortDirection === 'desc' ? (
              <ArrowDown size={14} />
            ) : (
              <ArrowUpDown size={14} />
            )}
          </span>
        )}
      </div>
    </th>
  );
};

export const TableCell = ({ children, className = '', ...props }) => (
  <td className={`table-cell ${className}`} {...props}>
    {children}
  </td>
);

export default Table;
