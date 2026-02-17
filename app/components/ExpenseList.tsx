'use client';

import { format } from 'date-fns';
import type { Expense } from '../types';

interface ExpenseListProps {
  expenses: Expense[];
  loading: boolean;
}

const CATEGORY_COLORS: Record<string, string> = {
  'Food & Dining': 'bg-orange-100 text-orange-700 border-orange-200',
  'Transportation': 'bg-blue-100 text-blue-700 border-blue-200',
  'Shopping': 'bg-pink-100 text-pink-700 border-pink-200',
  'Entertainment': 'bg-purple-100 text-purple-700 border-purple-200',
  'Bills & Utilities': 'bg-yellow-100 text-yellow-700 border-yellow-200',
  'Healthcare': 'bg-red-100 text-red-700 border-red-200',
  'Education': 'bg-indigo-100 text-indigo-700 border-indigo-200',
  'Travel': 'bg-teal-100 text-teal-700 border-teal-200',
  'Other': 'bg-gray-100 text-gray-700 border-gray-200',
};

export function ExpenseList({ expenses, loading }: ExpenseListProps) {
  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-8 border border-slate-200">
        <div className="flex items-center justify-center">
          <svg className="animate-spin h-8 w-8 text-primary-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <span className="ml-3 text-slate-600">Loading expenses...</span>
        </div>
      </div>
    );
  }

  if (expenses.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-8 border border-slate-200 text-center">
        <div className="text-6xl mb-4">📝</div>
        <h3 className="text-xl font-semibold text-slate-900 mb-2">No expenses yet</h3>
        <p className="text-slate-600">Add your first expense to get started tracking your spending.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-200 bg-slate-50">
        <h2 className="text-xl font-semibold text-slate-900">
          Expenses ({expenses.length})
        </h2>
      </div>
      
      <div className="divide-y divide-slate-200">
        {expenses.map((expense) => (
          <div
            key={expense.id}
            className="p-4 sm:p-6 hover:bg-slate-50 transition-colors"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                      CATEGORY_COLORS[expense.category] || CATEGORY_COLORS['Other']
                    }`}
                  >
                    {expense.category}
                  </span>
                  <span className="text-xs text-slate-500">
                    {format(new Date(expense.date), 'MMM dd, yyyy')}
                  </span>
                </div>
                <p className="text-slate-900 font-medium truncate">
                  {expense.description}
                </p>
              </div>
              
              <div className="flex items-center justify-between sm:justify-end sm:flex-col sm:items-end gap-2">
                <div className="text-2xl font-bold text-slate-900">
                  ₹{expense.amount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </div>
                <div className="text-xs text-slate-500">
                  {format(new Date(expense.created_at), 'HH:mm')}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
