import React from 'react';
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableSortHeader,
  TableCell
} from '../Table';
import SearchBar from '../SearchBar';
import Pagination from '../Pagination';
import EmptyState from '../EmptyState';
import Loader from '../Loader';
import './DataTable.css';

export const DataTable = ({
  columns = [],
  data = [],
  keyField = 'id',
  isLoading = false,
  totalItems,
  page = 1,
  pageSize = 10,
  onPageChange,
  onPageSizeChange,
  onSort,
  sortColumn,
  sortDirection,
  onSearch,
  searchPlaceholder = 'Search data...',
  selectedRows = [],
  onSelectRow,
  onSelectAll,
  bulkActions,
  emptyTitle = 'No Records Found',
  emptyDescription = 'No entries match your current search or filter criteria.',
  className = ''
}) => {
  const actualTotalItems = totalItems !== undefined ? totalItems : data.length;
  const isAllSelected = data.length > 0 && selectedRows.length === data.length;
  const isSomeSelected = selectedRows.length > 0 && selectedRows.length < data.length;

  return (
    <div className={`datatable-wrapper ${className}`}>
      {/* Header Toolbar (Search & Bulk Actions) */}
      <div className="datatable-header-toolbar">
        {onSearch && (
          <div style={{ flex: 1, maxWidth: '24rem' }}>
            <SearchBar
              onSearch={onSearch}
              placeholder={searchPlaceholder}
            />
          </div>
        )}

        {selectedRows.length > 0 && bulkActions && (
          <div className="datatable-bulk-actions">
            <span>{selectedRows.length} selected</span>
            {bulkActions}
          </div>
        )}
      </div>

      {/* Main Table Content */}
      {isLoading ? (
        <div className="datatable-loading-container">
          <Loader size="md" />
          <span style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
            Loading records...
          </span>
        </div>
      ) : data.length === 0 ? (
        <EmptyState
          title={emptyTitle}
          description={emptyDescription}
        />
      ) : (
        <>
          <Table>
            <TableHeader>
              <TableRow hoverable={false}>
                {onSelectAll && (
                  <TableHead style={{ width: '40px' }}>
                    <input
                      type="checkbox"
                      className="datatable-checkbox"
                      checked={isAllSelected}
                      ref={(el) => {
                        if (el) el.indeterminate = isSomeSelected;
                      }}
                      onChange={onSelectAll}
                    />
                  </TableHead>
                )}

                {columns.map((col) => (
                  col.sortable && onSort ? (
                    <TableSortHeader
                      key={col.key}
                      sortable={true}
                      sortDirection={sortColumn === col.key ? sortDirection : null}
                      onSort={() => onSort(col.key)}
                      style={{ width: col.width }}
                    >
                      {col.header}
                    </TableSortHeader>
                  ) : (
                    <TableHead key={col.key} style={{ width: col.width }}>
                      {col.header}
                    </TableHead>
                  )
                ))}
              </TableRow>
            </TableHeader>

            <TableBody>
              {data.map((row, index) => {
                const rowKey = row[keyField] || index;
                const isSelected = selectedRows.includes(rowKey);

                return (
                  <TableRow key={rowKey} selected={isSelected}>
                    {onSelectRow && (
                      <TableCell>
                        <input
                          type="checkbox"
                          className="datatable-checkbox"
                          checked={isSelected}
                          onChange={() => onSelectRow(rowKey)}
                        />
                      </TableCell>
                    )}

                    {columns.map((col) => (
                      <TableCell key={col.key}>
                        {col.render ? col.render(row[col.key], row, index) : row[col.key]}
                      </TableCell>
                    ))}
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>

          {/* Pagination */}
          {onPageChange && (
            <Pagination
              currentPage={page}
              totalItems={actualTotalItems}
              pageSize={pageSize}
              onPageChange={onPageChange}
              onPageSizeChange={onPageSizeChange}
            />
          )}
        </>
      )}
    </div>
  );
};

export default DataTable;
