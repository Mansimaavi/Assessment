'use client';

import { useMemo } from 'react';
import type { Expense } from '../types';

type SortOption = 'date_desc' | 'date_asc' | '';

interface ExpenseFiltersProps {
  filters: {
    category: string;
    sort: SortOption;
  };
  onFiltersChange: (filters: { category: string; sort: SortOption }) => void;
  expenses: Expense[];
}

export function ExpenseFilters({ filters, onFiltersChange, expenses }: ExpenseFiltersProps) {
  // Get unique categories from expenses
  const categories = useMemo(() => {
    const uniqueCategories = new Set(expenses.map((e) => e.category));
    return Array.from(uniqueCategories).sort();
  }, [expenses]);

  return (
    <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 border border-slate-200">
      <h3 className="text-lg font-semibold text-slate-900 mb-4">Filters & Sorting</h3>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Category Filter */}
        <div>
          <label htmlFor="filter-category" className="block text-sm font-medium text-slate-700 mb-1">
            Filter by Category
          </label>
          <select
            id="filter-category"
            value={filters.category}
            onChange={(e) => onFiltersChange({ ...filters, category: e.target.value })}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Sort */}
        <div>
          <label htmlFor="filter-sort" className="block text-sm font-medium text-slate-700 mb-1">
            Sort by Date
          </label>
          <select
            id="filter-sort"
            value={filters.sort}
            onChange={(e) => onFiltersChange({ ...filters, sort: e.target.value as SortOption })}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
          >
            <option value="date_desc">Newest First</option>
            <option value="date_asc">Oldest First</option>
          </select>
        </div>
      </div>

      {/* Active Filters */}
      {(filters.category || filters.sort) && (
        <div className="mt-4 flex flex-wrap gap-2">
          {filters.category && (
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-primary-100 text-primary-700 border border-primary-200">
              Category: {filters.category}
              <button
                onClick={() => onFiltersChange({ ...filters, category: '' })}
                className="ml-2 text-primary-700 hover:text-primary-900"
              >
                ✕
              </button>
            </span>
          )}
          <button
            onClick={() => onFiltersChange({ category: '', sort: 'date_desc' })}
            className="text-sm text-slate-600 hover:text-slate-900 underline"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
}
