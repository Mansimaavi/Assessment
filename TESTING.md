# Testing Guide

This document outlines how to test the Expense Tracker application.

## Manual Testing Checklist

### Basic Functionality

#### ✅ Create Expense
- [ ] Fill out the form with valid data
- [ ] Click "Add Expense"
- [ ] Verify expense appears in the list
- [ ] Verify success message shows
- [ ] Verify form clears after submission

#### ✅ Validation
- [ ] Try to submit empty form
- [ ] Try negative amount
- [ ] Try amount = 0
- [ ] Try very large amount (1 crore+)
- [ ] Try empty description
- [ ] Try future date
- [ ] Verify appropriate error messages

#### ✅ View Expenses
- [ ] Create multiple expenses
- [ ] Verify all expenses appear in list
- [ ] Verify amounts are formatted correctly (₹X.XX)
- [ ] Verify dates are formatted correctly
- [ ] Verify categories show with colors

#### ✅ Filter by Category
- [ ] Create expenses in different categories
- [ ] Select a category filter
- [ ] Verify only that category shows
- [ ] Verify "All Categories" shows all
- [ ] Verify total updates when filtered

#### ✅ Sort by Date
- [ ] Create expenses with different dates
- [ ] Select "Newest First"
- [ ] Verify order is correct
- [ ] Select "Oldest First"
- [ ] Verify order reverses

#### ✅ Summary Dashboard
- [ ] Verify total is accurate
- [ ] Verify count is accurate
- [ ] Verify average is calculated correctly
- [ ] Verify top category shows highest spend

### Advanced Features

#### ✅ Idempotency Testing

**Test 1: Network Delay Simulation**
1. Open Browser DevTools → Network
2. Set throttling to "Slow 3G"
3. Submit an expense
4. Immediately click submit again (before first completes)
5. **Expected**: Only one expense created

**Test 2: Manual Idempotency Key**
```javascript
// In browser console
const addExpense = async (key) => {
  const response = await fetch('/api/expenses', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Idempotency-Key': key,
    },
    body: JSON.stringify({
      amount: 100,
      category: 'Testing',
      description: 'Test expense',
      date: new Date().toISOString(),
    }),
  });
  return response.json();
};

// Run twice with same key
await addExpense('test-123');
await addExpense('test-123'); // Should return same expense
```

**Expected**: Both calls return the same expense ID, only one created.

#### ✅ Money Precision Testing

**Test: Decimal Amounts**
1. Add expense: ₹10.50
2. Add expense: ₹20.25
3. Add expense: ₹5.99
4. **Expected Total**: ₹36.74 (not ₹36.73999999)

**Test: Large Amounts**
1. Add expense: ₹999999.99
2. **Expected**: Displays correctly, no overflow

#### ✅ Edge Cases

**Empty State**
- [ ] Start with no expenses
- [ ] Verify "No expenses yet" message
- [ ] Verify summary shows zeros

**Large Dataset**
- [ ] Create 50+ expenses
- [ ] Verify performance is acceptable
- [ ] Verify scrolling works
- [ ] Verify filters still work

**Concurrent Requests**
```javascript
// In browser console - submit 10 requests simultaneously
const promises = Array(10).fill(null).map((_, i) => 
  fetch('/api/expenses', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Idempotency-Key': `concurrent-${i}`,
    },
    body: JSON.stringify({
      amount: 10 + i,
      category: 'Food & Dining',
      description: `Concurrent test ${i}`,
      date: new Date().toISOString(),
    }),
  })
);

await Promise.all(promises);
// Verify 10 expenses created
```

### Error Handling

#### ✅ API Errors
- [ ] Stop the dev server
- [ ] Try to load the page
- [ ] Verify error message shows
- [ ] Restart server
- [ ] Verify page recovers

#### ✅ Invalid Data
```javascript
// In browser console - send invalid data
await fetch('/api/expenses', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    amount: -100,  // Invalid
    category: '',  // Invalid
    description: 'x'.repeat(1000),  // Too long
    date: 'invalid-date',  // Invalid
  }),
});
// Expected: 400 Bad Request with validation errors
```

### UI/UX Testing

#### ✅ Responsive Design
- [ ] Test on mobile (375px width)
- [ ] Test on tablet (768px width)
- [ ] Test on desktop (1920px width)
- [ ] Verify all elements are readable
- [ ] Verify no horizontal scroll
- [ ] Verify form is usable on mobile

#### ✅ Loading States
- [ ] Throttle network to Slow 3G
- [ ] Submit expense
- [ ] Verify loading spinner shows
- [ ] Verify button is disabled
- [ ] Verify form is disabled

#### ✅ Accessibility
- [ ] Navigate form with Tab key
- [ ] Submit form with Enter key
- [ ] Verify labels are associated with inputs
- [ ] Verify error messages are announced
- [ ] Test with screen reader (optional)

### Performance Testing

#### ✅ Page Load
- [ ] Open Chrome DevTools → Lighthouse
- [ ] Run audit
- [ ] Verify Performance score > 90
- [ ] Verify Accessibility score > 90

#### ✅ API Performance
```javascript
// In browser console - measure API speed
const start = performance.now();
await fetch('/api/expenses');
const end = performance.now();
console.log(`Took ${end - start}ms`);
// Expected: < 100ms for local, < 500ms for production
```

## Automated Testing (Future)

### Unit Tests
```typescript
// Example test structure
describe('Expense API', () => {
  it('should create expense', async () => {
    // Test implementation
  });
  
  it('should handle idempotency', async () => {
    // Test implementation
  });
  
  it('should validate input', async () => {
    // Test implementation
  });
});
```

### Integration Tests
```typescript
describe('Expense Flow', () => {
  it('should create and retrieve expense', async () => {
    // Test implementation
  });
  
  it('should filter by category', async () => {
    // Test implementation
  });
});
```

## API Testing with curl

### Create Expense
```bash
curl -X POST http://localhost:3000/api/expenses \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: test-123" \
  -d '{
    "amount": 100.50,
    "category": "Food & Dining",
    "description": "Lunch",
    "date": "2026-02-17T12:00:00.000Z"
  }'
```

### Get All Expenses
```bash
curl http://localhost:3000/api/expenses
```

### Filter by Category
```bash
curl "http://localhost:3000/api/expenses?category=Food%20%26%20Dining"
```

### Sort by Date
```bash
curl "http://localhost:3000/api/expenses?sort=date_desc"
```

### Health Check
```bash
curl http://localhost:3000/api/health
```

## Database Testing

### Verify Schema
```bash
npm run db:setup
sqlite3 data/expenses.db ".schema"
```

Expected output:
```sql
CREATE TABLE expenses (
  id TEXT PRIMARY KEY,
  amount INTEGER NOT NULL,
  category TEXT NOT NULL,
  description TEXT NOT NULL,
  date TEXT NOT NULL,
  created_at TEXT NOT NULL
);
-- ... indexes and idempotency table
```

### Check Data
```bash
sqlite3 data/expenses.db "SELECT * FROM expenses LIMIT 5;"
```

### Verify Idempotency Keys
```bash
sqlite3 data/expenses.db "SELECT key, expense_id, created_at FROM idempotency_keys;"
```

## Production Testing (Vercel)

After deploying to Vercel:

1. **Smoke Test**
   - [ ] Open production URL
   - [ ] Verify page loads
   - [ ] Create an expense
   - [ ] Verify it appears

2. **API Test**
   ```bash
   curl https://your-app.vercel.app/api/health
   ```

3. **Monitor Logs**
   - Go to Vercel dashboard
   - Check function logs
   - Verify no errors

4. **Performance**
   - Run Lighthouse on production URL
   - Verify scores

## Bug Reporting

If you find a bug, please include:
- Steps to reproduce
- Expected behavior
- Actual behavior
- Browser/environment
- Screenshots (if applicable)
- Console errors (if any)

## Test Results Template

```markdown
## Test Results - [Date]

### Functionality: ✅ Pass / ❌ Fail
- Create Expense: ✅
- View Expenses: ✅
- Filter: ✅
- Sort: ✅
- Summary: ✅

### Advanced Features: ✅ Pass / ❌ Fail
- Idempotency: ✅
- Money Precision: ✅
- Error Handling: ✅

### UI/UX: ✅ Pass / ❌ Fail
- Responsive: ✅
- Loading States: ✅
- Accessibility: ✅

### Performance
- Lighthouse Score: 95/100
- API Response: 50ms

### Issues Found
- None

### Notes
- All tests passed successfully
```

---

**Happy Testing! 🧪**
