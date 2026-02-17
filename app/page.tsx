'use client';

import { useState, useEffect, useCallback } from 'react';
import { ExpenseForm } from './components/ExpenseForm';
import { ExpenseList } from './components/ExpenseList';
import { ExpenseFilters } from './components/ExpenseFilters';
import { ExpenseSummary } from './components/ExpenseSummary';
import type { Expense } from './types';

export default function Home() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [filteredExpenses, setFilteredExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState({
    category: '',
    sort: 'date_desc' as 'date_desc' | 'date_asc' | '',
  });

  const fetchExpenses = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      const params = new URLSearchParams();
      if (filters.category) params.append('category', filters.category);
      if (filters.sort) params.append('sort', filters.sort);
      
      const response = await fetch(`/api/expenses?${params.toString()}`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch expenses');
      }
      
      const data = await response.json();
      setExpenses(data);
      setFilteredExpenses(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchExpenses();
  }, [fetchExpenses]);

  const handleExpenseAdded = () => {
    fetchExpenses();
  };

  const handleFiltersChange = (newFilters: typeof filters) => {
    setFilters(newFilters);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-3">
            💰 Expense Tracker
          </h1>
          <p className="text-lg text-slate-600">
            Track your spending, understand your finances
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
          {/* Left Column - Form */}
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <ExpenseForm onExpenseAdded={handleExpenseAdded} />
            </div>
          </div>

          {/* Right Column - List and Filters */}
          <div className="lg:col-span-2 space-y-6">
            {/* Summary */}
            <ExpenseSummary expenses={filteredExpenses} />

            {/* Filters */}
            <ExpenseFilters
              filters={filters}
              onFiltersChange={handleFiltersChange}
              expenses={expenses}
            />

            {/* Expense List */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                <p className="font-medium">Error loading expenses</p>
                <p className="text-sm">{error}</p>
              </div>
            )}

            <ExpenseList expenses={filteredExpenses} loading={loading} />
          </div>
        </div>
      </div>
    </main>
  );
}
