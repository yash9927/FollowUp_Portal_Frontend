import React, { Fragment } from 'react';
import { Listbox, ListboxButton, ListboxOptions, ListboxOption, Transition } from '@headlessui/react';
import { ChevronUpDownIcon } from '@heroicons/react/20/solid';

export const Input = ({ label, type = 'text', error, className = '', ...props }) => (
  <div className="flex flex-col gap-1 w-full">
    {label && (
      <label className="text-[12px] font-bold text-slate-700 uppercase tracking-tight">{label}</label>
    )}
    <input
      type={type}
      className={`h-9 w-full px-3 bg-white border rounded-sm text-[13px] text-slate-900 placeholder:text-slate-400 outline-none transition-all shadow-sm ${
        error
          ? 'border-red-400 focus:border-red-500 focus:ring-1 focus:ring-red-500'
          : 'border-slate-300 hover:border-slate-400 focus:border-primary-600 focus:ring-1 focus:ring-primary-600'
      } ${className}`}
      {...props}
    />
    {error ? <p className="text-[11px] text-red-600 font-medium">{error}</p> : null}
  </div>
);

function normalizeOptions(options) {
  if (!options?.length) return [];
  return options.map((o) => {
    if (typeof o === 'string') {
      return { value: o, label: o === '' ? '—' : o };
    }
    return {
      value: o.value,
      label: o.label ?? String(o.value),
    };
  });
}

/**
 * Styled listbox (replaces native &lt;select&gt;) — options usually from /api/meta/*.
 * onChange: same shape as native — (e) => e.target.name, e.target.value
 */
export const Dropdown = ({
  label,
  name,
  options = [],
  value,
  onChange,
  disabled,
  placeholder,
  includeEmptyOption,
  emptyLabel,
  error,
}) => {
  const normalized = normalizeOptions(options);
  const extra =
    value !== undefined &&
    value !== null &&
    value !== '' &&
    !normalized.some((o) => o.value === value)
      ? [{ value, label: String(value) }]
      : [];
  const merged = [...normalized, ...extra];

  let list = merged;
  if (includeEmptyOption) {
    list = [
      { value: '', label: emptyLabel || 'All' },
      ...merged.filter((o) => o.value !== ''),
    ];
  }

  const selected = list.find((o) => o.value === value);
  const ph = placeholder || (label ? `Select ${label}` : 'Select…');
  const buttonLabel = selected?.label ?? ph;

  const handleChange = (v) => {
    onChange({ target: { name, value: v } });
  };

  return (
    <div className="flex flex-col gap-1 w-full">
      {label && (
        <label className="text-[12px] font-bold text-slate-700 uppercase tracking-tight">{label}</label>
      )}
      <Listbox value={value ?? ''} onChange={handleChange} disabled={disabled}>
        <div className="relative">
          <ListboxButton
            className={`relative h-9 w-full cursor-pointer rounded-sm border bg-white py-1.5 pl-3 pr-9 text-left text-[13px] text-slate-900 shadow-sm transition-all focus:outline-none focus:ring-1 disabled:cursor-not-allowed disabled:bg-slate-50 data-[hover]:border-slate-400 ${
              error
                ? 'border-red-400 focus:border-red-500 focus:ring-red-500'
                : 'border-slate-300 hover:border-slate-400 focus:border-primary-600 focus:ring-primary-600'
            }`}
          >
            <span className="block truncate">{buttonLabel}</span>
            <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2">
              <ChevronUpDownIcon className="h-4 w-4 text-slate-400" aria-hidden="true" />
            </span>
          </ListboxButton>
          <Transition
            as={Fragment}
            leave="transition ease-in duration-100"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <ListboxOptions className="absolute z-[100] mt-1 max-h-60 w-full overflow-auto rounded-md border border-slate-200 bg-white py-1 text-[13px] shadow-lg ring-1 ring-black/5 focus:outline-none">
              {list.map((opt) => (
                <ListboxOption
                  key={String(opt.value)}
                  value={opt.value}
                  className={({ focus }) =>
                    `relative cursor-pointer select-none py-2 pl-3 pr-9 ${
                      focus ? 'bg-primary-50 text-primary-900' : 'text-slate-900'
                    }`
                  }
                >
                  {opt.label}
                </ListboxOption>
              ))}
            </ListboxOptions>
          </Transition>
        </div>
      </Listbox>
      {error ? <p className="text-[11px] text-red-600 font-medium">{error}</p> : null}
    </div>
  );
};

export const DatePicker = ({ label, error, className = '', ...props }) => (
  <div className="flex flex-col gap-1 w-full">
    {label && (
      <label className="text-[12px] font-bold text-slate-700 uppercase tracking-tight">{label}</label>
    )}
    <input
      type="date"
      className={`h-9 w-full px-3 bg-white border rounded-sm text-[13px] text-slate-900 outline-none transition-all shadow-sm cursor-pointer ${
        error
          ? 'border-red-400 focus:border-red-500 focus:ring-1 focus:ring-red-500'
          : 'border-slate-300 hover:border-slate-400 focus:border-primary-600 focus:ring-1 focus:ring-primary-600'
      } ${className}`}
      {...props}
    />
    {error ? <p className="text-[11px] text-red-600 font-medium">{error}</p> : null}
  </div>
);
