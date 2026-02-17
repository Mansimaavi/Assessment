'use client';

import { useMemo } from 'react';
import type { Expense } from '../types';

interface ExpenseSummaryProps {
  expenses: Expense[];
}

export function ExpenseSummary({ expenses }: ExpenseSummaryProps) {
  const summary = useMemo(() => {
    const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);
    
    // Group by category
    const byCategory = expenses.reduce((acc, expense) => {
      if (!acc[expense.category]) {
        acc[expense.category] = 0;
      }
      acc[expense.category] += expense.amount;
      return acc;
    }, {} as Record<string, number>);

    // Get top category
    const topCategory = Object.entries(byCategory).sort((a, b) => b[1] - a[1])[0];

    return {
      total,
      count: expenses.length,
      average: expenses.length > 0 ? total / expenses.length : 0,
      topCategory: topCategory ? { name: topCategory[0], amount: topCategory[1] } : null,
    };
  }, [expenses]);

  return (
    <div className="bg-gradient-to-br from-primary-600 to-primary-700 rounded-xl shadow-lg p-6 text-white">
      <h2 className="text-lg font-semibold mb-4 opacity-90">Summary</h2>
      
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div>
          <div className="text-sm opacity-80 mb-1">Total</div>
          <div className="text-2xl font-bold">
            ₹{summary.total.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
        </div>

        <div>
          <div className="text-sm opacity-80 mb-1">Count</div>
          <div className="text-2xl font-bold">{summary.count}</div>
        </div>

        <div>
          <div className="text-sm opacity-80 mb-1">Average</div>
          <div className="text-2xl font-bold">
            ₹{summary.average.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
        </div>

        <div>
          <div className="text-sm opacity-80 mb-1">Top Category</div>
          <div className="text-lg font-bold truncate" title={summary.topCategory?.name}>
            {summary.topCategory?.name || 'N/A'}
          </div>
          {summary.topCategory && (
            <div className="text-xs opacity-80">
              ₹{summary.topCategory.amount.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
