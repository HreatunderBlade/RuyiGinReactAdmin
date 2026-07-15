import { useState } from 'react';

interface FilterField {
  name: string;
  label: string;
  type: 'input' | 'select' | 'dateRange';
  placeholder?: string;
  options?: { label: string; value: string | number }[];
}

interface FilterBarProps {
  fields: FilterField[];
  onSearch: (values: Record<string, string>) => void;
  onReset?: () => void;
  loading?: boolean;
}

export default function FilterBar({ fields, onSearch, onReset, loading }: FilterBarProps) {
  const [values, setValues] = useState<Record<string, string>>({});

  const handleChange = (name: string, value: string) => {
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSearch = () => {
    onSearch(values);
  };

  const handleReset = () => {
    setValues({});
    onReset?.();
  };

  return (
    <div className="filter-bar">
      <div className="filter-fields">
        {fields.map((field) => (
          <div key={field.name} className="filter-field">
            {field.type === 'input' && (
              <input
                className="filter-input"
                placeholder={field.placeholder || field.label}
                value={values[field.name] || ''}
                onChange={(e) => handleChange(field.name, e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              />
            )}
            {field.type === 'select' && field.options && (
              <select
                className="filter-select"
                value={values[field.name] || ''}
                onChange={(e) => handleChange(field.name, e.target.value)}
              >
                <option value="">{field.label}</option>
                {field.options.map((opt) => (
                  <option key={String(opt.value)} value={String(opt.value)}>
                    {opt.label}
                  </option>
                ))}
              </select>
            )}
          </div>
        ))}
      </div>
      <div className="filter-actions">
        <button className="btn btn-primary" onClick={handleSearch} disabled={loading}>
          {loading ? '搜索中...' : '搜索'}
        </button>
        <button className="btn btn-ghost" onClick={handleReset}>
          重置
        </button>
      </div>
    </div>
  );
}
