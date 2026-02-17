import { NextRequest, NextResponse } from 'next/server';
import { getDatabase } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const db = getDatabase();
    
    // Get categories with counts
    const categories = db.prepare(`
      SELECT 
        category,
        COUNT(*) as count,
        SUM(amount) as total
      FROM expenses
      GROUP BY category
      ORDER BY category ASC
    `).all() as Array<{ category: string; count: number; total: number }>;
    
    // Convert amounts to decimals
    const response = categories.map(cat => ({
      category: cat.category,
      count: cat.count,
      total: cat.total / 100,
    }));
    
    return NextResponse.json(response, { status: 200 });
  } catch (error) {
    console.error('Error fetching categories:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
