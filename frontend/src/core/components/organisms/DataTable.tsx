import { useState, useCallback, useMemo } from 'react';

interface PaginationConfig {
  page: number;
  pageSize: number;
  total: number;
  onChange?: (page: number, pageSize: number) => void;
}

interface DataTableProps<T> {
  columns: {
    key: string;
    title: string;
    dataIndex?: string;
    width?: number;
    align?: 'left' | 'center' | 'right';
    render?: (value: unknown, record: T, index: number) => React.ReactNode;
  }[];
  dataSource: T[];
  rowKey: keyof T | ((record: T) => string);
  loading?: boolean;
  pagination?: PaginationConfig;
  onRowClick?: (record: T) => void;
  toolbar?: React.ReactNode;
}

export default function DataTable<T extends Record<string, unknown>>({
  columns,
  dataSource,
  rowKey,
  loading = false,
  pagination,
  onRowClick,
  toolbar,
}: DataTableProps<T>) {
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  const handleSort = useCallback(
    (key: string) => {
      if (sortKey === key) {
        setSortOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'));
      } else {
        setSortKey(key);
        setSortOrder('asc');
      }
    },
    [sortKey],
  );

  const sortedData = useMemo(() => {
    if (!sortKey) return dataSource;
    return [...dataSource].sort((a, b) => {
      const aVal = a[sortKey] ?? '';
      const bVal = b[sortKey] ?? '';
      const cmp = String(aVal).localeCompare(String(bVal));
      return sortOrder === 'asc' ? cmp : -cmp;
    });
  }, [dataSource, sortKey, sortOrder]);

  const getRowKey = (record: T, index: number): string => {
    if (typeof rowKey === 'function') return rowKey(record);
    return String(record[rowKey] ?? index);
  };

  const getCellValue = (record: T, col: (typeof columns)[0], index: number) => {
    if (col.render) return col.render(col.dataIndex ? record[col.dataIndex] : record, record, index);
    if (col.dataIndex) return String(record[col.dataIndex] ?? '-');
    return '-';
  };

  if (loading) {
    return (
      <div className="data-table-wrapper">
        {toolbar && <div className="data-table-toolbar">{toolbar}</div>}
        <div className="data-table-loading">
          <div className="table-skeleton">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="skeleton-row">
                {columns.map((col) => (
                  <div key={col.key} className="skeleton-cell" style={{ width: col.width }} />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="data-table-wrapper">
      {toolbar && <div className="data-table-toolbar">{toolbar}</div>}
      <div className="data-table-scroll">
        <table className="data-table">
          <thead>
            <tr>
              {columns.map((col) => (
                <th
                  key={col.key}
                  style={{ width: col.width, textAlign: col.align || 'left' }}
                  onClick={() => col.sortable !== false && handleSort(col.key)}
                  className={col.sortable !== false ? 'sortable' : ''}
                >
                  {col.title}
                  {sortKey === col.key && (
                    <span className="sort-icon">{sortOrder === 'asc' ? ' ▲' : ' ▼'}</span>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sortedData.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="empty-cell">
                  暂无数据
                </td>
              </tr>
            ) : (
              sortedData.map((record, index) => (
                <tr
                  key={getRowKey(record, index)}
                  onClick={() => onRowClick?.(record)}
                  className={onRowClick ? 'clickable' : ''}
                >
                  {columns.map((col) => (
                    <td
                      key={col.key}
                      style={{ textAlign: col.align || 'left' }}
                    >
                      {getCellValue(record, col, index)}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      {pagination && (
        <div className="data-table-pagination">
          <span className="pagination-info">
            共 {pagination.total} 条
          </span>
          <div className="pagination-btns">
            <button
              disabled={pagination.page <= 1}
              onClick={() => pagination.onChange?.(pagination.page - 1, pagination.pageSize)}
            >
              上一页
            </button>
            <span className="pagination-current">{pagination.page}</span>
            <button
              disabled={pagination.page * pagination.pageSize >= pagination.total}
              onClick={() => pagination.onChange?.(pagination.page + 1, pagination.pageSize)}
            >
              下一页
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
