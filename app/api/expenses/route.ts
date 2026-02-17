import { NextRequest, NextResponse } from 'next/server';
import { nanoid } from 'nanoid';
import { getDatabase, Expense } from '@/lib/db';
import { expenseSchema, expenseQuerySchema } from '@/lib/validation';
import { z } from 'zod';

// Helper to convert amount to integer (paise/cents)
function toMoneyInt(amount: number): number {
  return Math.round(amount * 100);
}

// Helper to convert integer to decimal
function fromMoneyInt(amount: number): number {
  return amount / 100;
}

export async function POST(request: NextRequest) {
  try {
    const db = getDatabase();
    
    // Check for idempotency key
    const idempotencyKey = request.headers.get('idempotency-key');
    
    if (idempotencyKey) {
      // Check if this request has been processed before
      const existing = db.prepare(
        'SELECT response FROM idempotency_keys WHERE key = ?'
      ).get(idempotencyKey) as { response: string } | undefined;
      
      if (existing) {
        // Return cached response
        return NextResponse.json(JSON.parse(existing.response), { status: 200 });
      }
    }
    
    const body = await request.json();
    
    // Validate input
    const validatedData = expenseSchema.parse(body);
    
    // Generate ID and timestamps
    const id = nanoid();
    const now = new Date().toISOString();
    
    // Convert amount to integer for storage
    const amountInt = toMoneyInt(validatedData.amount);
    
    // Insert expense
    const insertExpense = db.prepare(`
      INSERT INTO expenses (id, amount, category, description, date, created_at)
      VALUES (?, ?, ?, ?, ?, ?)
    `);
    
    insertExpense.run(
      id,
      amountInt,
      validatedData.category,
      validatedData.description,
      validatedData.date,
      now
    );
    
    const expense: Expense = {
      id,
      amount: amountInt,
      category: validatedData.category,
      description: validatedData.description,
      date: validatedData.date,
      created_at: now,
    };
    
    // Response object with amount as decimal
    const response = {
      ...expense,
      amount: fromMoneyInt(expense.amount),
    };
    
    // Store idempotency key if provided
    if (idempotencyKey) {
      try {
        db.prepare(`
          INSERT INTO idempotency_keys (key, expense_id, response, created_at)
          VALUES (?, ?, ?, ?)
        `).run(
          idempotencyKey,
          id,
          JSON.stringify(response),
          now
        );
      } catch (error) {
        // If idempotency key already exists, it means another concurrent request won
        // We should return the existing response
        const existing = db.prepare(
          'SELECT response FROM idempotency_keys WHERE key = ?'
        ).get(idempotencyKey) as { response: string } | undefined;
        
        if (existing) {
          // Delete the expense we just created
          db.prepare('DELETE FROM expenses WHERE id = ?').run(id);
          return NextResponse.json(JSON.parse(existing.response), { status: 200 });
        }
      }
    }
    
    // Clean up old idempotency keys (older than 24 hours)
    const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
    db.prepare('DELETE FROM idempotency_keys WHERE created_at < ?').run(oneDayAgo);
    
    return NextResponse.json(response, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validation failed', details: error.errors },
        { status: 400 }
      );
    }
    
    console.error('Error creating expense:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const db = getDatabase();
    const searchParams = request.nextUrl.searchParams;
    
    // Validate query parameters
    const query = expenseQuerySchema.parse({
      category: searchParams.get('category') || undefined,
      sort: searchParams.get('sort') || undefined,
    });
    
    // Build SQL query
    let sql = 'SELECT * FROM expenses';
    const params: string[] = [];
    
    if (query.category) {
      sql += ' WHERE category = ?';
      params.push(query.category);
    }
    
    // Add sorting
    if (query.sort === 'date_desc') {
      sql += ' ORDER BY date DESC, created_at DESC';
    } else if (query.sort === 'date_asc') {
      sql += ' ORDER BY date ASC, created_at ASC';
    } else {
      // Default: newest first
      sql += ' ORDER BY created_at DESC';
    }
    
    const expenses = db.prepare(sql).all(...params) as Expense[];
    
    // Convert amounts to decimals for response
    const response = expenses.map(expense => ({
      ...expense,
      amount: fromMoneyInt(expense.amount),
    }));
    
    return NextResponse.json(response, { status: 200 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid query parameters', details: error.errors },
        { status: 400 }
      );
    }
    
    console.error('Error fetching expenses:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
