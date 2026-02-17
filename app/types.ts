export interface Expense {
  id: string;
  amount: number;
  category: string;
  description: string;
  date: string;
  created_at: string;
}

export interface CategorySummary {
  category: string;
  count: number;
  total: number;
}
