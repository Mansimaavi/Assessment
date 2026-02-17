# 💰 Expense Tracker

A production-grade full-stack personal finance application for tracking and managing expenses. Built with Next.js, TypeScript, and SQLite, optimized for deployment on Vercel.

![Expense Tracker](https://img.shields.io/badge/Status-Production%20Ready-brightgreen)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![Next.js](https://img.shields.io/badge/Next.js-14.2-black)

## 🌟 Features

### Core Functionality
- ✅ **Create Expenses**: Add expenses with amount, category, description, and date
- ✅ **View Expenses**: Display all expenses in a clean, organized list
- ✅ **Filter by Category**: Filter expenses by specific categories
- ✅ **Sort by Date**: Sort expenses newest first or oldest first
- ✅ **Real-time Totals**: See total amount for filtered expenses

### Advanced Features
- 🔒 **Idempotent API**: Prevents duplicate expense creation on retries/refreshes
- 💰 **Precise Money Handling**: Stores amounts as integers (paise) to avoid floating-point errors
- 📊 **Summary Dashboard**: View total, average, count, and top category at a glance
- 🎯 **Input Validation**: Client and server-side validation with Zod
- ⚡ **Optimistic UI**: Loading and error states for better UX
- 🎨 **Responsive Design**: Works seamlessly on mobile, tablet, and desktop
- 🔄 **Auto-cleanup**: Idempotency keys expire after 24 hours
- 📱 **PWA Ready**: Can be installed as a Progressive Web App

## 🏗️ Architecture

### Tech Stack
- **Frontend**: Next.js 14 (App Router), React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: SQLite with better-sqlite3 (synchronous, fast, embedded)
- **Validation**: Zod
- **Date Handling**: date-fns
- **Deployment**: Vercel

### Project Structure
```
expense-tracker/
├── app/
│   ├── api/
│   │   ├── expenses/route.ts    # Main expense endpoints
│   │   └── categories/route.ts  # Category summary endpoint
│   ├── components/
│   │   ├── ExpenseForm.tsx      # Add expense form
│   │   ├── ExpenseList.tsx      # Expense list view
│   │   ├── ExpenseFilters.tsx   # Filter controls
│   │   └── ExpenseSummary.tsx   # Summary dashboard
│   ├── page.tsx                 # Main page
│   ├── layout.tsx               # Root layout
│   ├── globals.css              # Global styles
│   └── types.ts                 # TypeScript types
├── lib/
│   ├── db.ts                    # Database setup & types
│   └── validation.ts            # Zod schemas
├── scripts/
│   └── setup-db.js             # Database initialization
└── data/
    └── expenses.db             # SQLite database (created at runtime)
```

## 📊 Data Model

### Expense Schema
```typescript
{
  id: string;           // Unique nanoid
  amount: number;       // Stored as integer (paise/cents)
  category: string;     // Predefined categories
  description: string;  // User description
  date: string;         // ISO 8601 date
  created_at: string;   // ISO 8601 timestamp
}
```

### Idempotency Keys
```typescript
{
  key: string;          // Client-generated unique key
  expense_id: string;   // Associated expense ID
  response: string;     // Cached JSON response
  created_at: string;   // Timestamp for cleanup
}
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd expense-tracker
```

2. **Install dependencies**
```bash
npm install
```

3. **Initialize database**
```bash
npm run db:setup
```

4. **Run development server**
```bash
npm run dev
```

5. **Open browser**
```
http://localhost:3000
```

## 📦 Deployment to Vercel

### Option 1: Deploy via Git

1. **Push to GitHub**
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-repo-url>
git push -u origin main
```

2. **Import to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Click "Deploy"

### Option 2: Deploy via CLI

```bash
npm install -g vercel
vercel
```

### Important Vercel Configuration

The database is stored in `/tmp` on Vercel (serverless environment). For production use, consider:
- **Vercel Postgres**: For persistent, scalable storage
- **Supabase**: Free PostgreSQL with good Next.js integration
- **PlanetScale**: Serverless MySQL

Currently, the SQLite database resets on each deployment but persists during the deployment lifetime.

## 🔑 Key Design Decisions

### 1. **Idempotency (Network Reliability)**
- Implemented idempotency keys to handle duplicate requests
- Prevents double-spending when users retry failed requests
- Keys expire after 24 hours (auto-cleanup)

**Why?** In production, users may:
- Click submit multiple times
- Experience network timeouts
- Refresh after submitting

### 2. **Money as Integers**
- Amounts stored as integers (₹1.00 = 100 paise)
- Avoids floating-point precision errors
- Converted to decimal only for display

**Why?** Floating-point math is imprecise:
```javascript
0.1 + 0.2 === 0.30000000000000004  // ❌
10 + 20 === 30                      // ✅
```

### 3. **SQLite for Persistence**
- Embedded, zero-config database
- Fast synchronous operations
- Perfect for small-to-medium datasets
- Easy local development

**Trade-off**: Not ideal for Vercel serverless (resets on deploy). For production, migrate to Postgres/MySQL.

### 4. **Server-Side Validation**
- Zod schemas validate all inputs
- Prevents malicious/malformed data
- Type-safe end-to-end

**Why?** Never trust client-side validation alone.

### 5. **Next.js App Router**
- Modern React Server Components
- API routes co-located with frontend
- Automatic code splitting
- Built-in optimization

## ⚖️ Trade-offs & Limitations

### What I Prioritized
1. **Correctness over features**: Idempotency, validation, money handling
2. **User experience**: Loading states, error handling, responsive design
3. **Code quality**: TypeScript, clean architecture, separation of concerns
4. **Production readiness**: Error handling, edge cases, security

### What I Intentionally Did NOT Do
1. **Authentication**: Out of scope for MVP
2. **Edit/Delete expenses**: Can extend later
3. **Multi-currency support**: Single currency (₹) for simplicity
4. **Advanced analytics**: Basic summary only
5. **Unit tests**: Focused on implementation (tests would be next priority)
6. **Real-time sync**: Not needed for single-user app

### Known Limitations
- **Database resets on Vercel**: SQLite in `/tmp` is ephemeral
- **No pagination**: All expenses loaded at once (fine for personal use)
- **No export feature**: Can add CSV/PDF export later
- **Single user**: No multi-user support

## 🧪 Testing Idempotency

To test the idempotency feature:

1. **Open Browser DevTools** → Network tab → Slow 3G
2. **Submit an expense**
3. **Immediately click submit again** (before response)
4. **Result**: Only one expense created (same idempotency key)

Or test programmatically:
```javascript
const idempotencyKey = 'test-key-123';

// First request
await fetch('/api/expenses', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Idempotency-Key': idempotencyKey,
  },
  body: JSON.stringify({
    amount: 100.50,
    category: 'Food & Dining',
    description: 'Lunch',
    date: new Date().toISOString(),
  }),
});

// Retry with same key → Returns same response, no duplicate
await fetch('/api/expenses', { /* same as above */ });
```

## 🎨 UI/UX Features

- **Gradient backgrounds**: Modern, polished look
- **Color-coded categories**: Visual distinction
- **Smooth animations**: Hover effects, transitions
- **Sticky form**: Stays visible while scrolling
- **Mobile-first**: Optimized for all screen sizes
- **Accessible**: Semantic HTML, proper labels

## 🔐 Security Considerations

- ✅ Server-side validation (Zod)
- ✅ SQL injection prevention (parameterized queries)
- ✅ Input sanitization
- ✅ CORS handled by Next.js
- ✅ No exposed secrets

**Note**: Add authentication (NextAuth.js) for real production use.

## 📈 Future Enhancements

If extending this project:

1. **Authentication**: Add user accounts (NextAuth.js)
2. **Persistent DB**: Migrate to Postgres/MySQL
3. **Edit/Delete**: Full CRUD operations
4. **Export**: CSV/PDF reports
5. **Recurring expenses**: Auto-add monthly bills
6. **Budget tracking**: Set category budgets
7. **Charts**: Spending trends over time
8. **Tags**: Multi-tag expenses
9. **Attachments**: Upload receipts
10. **Multi-currency**: Support multiple currencies

## 🐛 Debugging

**Database not found?**
```bash
npm run db:setup
```

**Build errors?**
```bash
rm - rf .next node_modules
npm install
npm run build
```

**Vercel deployment issues?**
- Check build logs in Vercel dashboard
- Ensure Node.js version is 18+ in Vercel settings
- Verify `better-sqlite3` is in `dependencies` (not `devDependencies`)

## 📝 API Documentation

### POST /api/expenses
Create a new expense.

**Headers:**
- `Content-Type: application/json`
- `Idempotency-Key: <unique-key>` (optional but recommended)

**Body:**
```json
{
  "amount": 100.50,
  "category": "Food & Dining",
  "description": "Lunch at restaurant",
  "date": "2026-02-17T10:00:00.000Z"
}
```

**Response (201):**
```json
{
  "id": "abc123",
  "amount": 100.50,
  "category": "Food & Dining",
  "description": "Lunch at restaurant",
  "date": "2026-02-17T10:00:00.000Z",
  "created_at": "2026-02-17T10:05:00.000Z"
}
```

### GET /api/expenses
Retrieve expenses with optional filtering and sorting.

**Query Parameters:**
- `category` (optional): Filter by category
- `sort` (optional): `date_desc` | `date_asc`

**Examples:**
```
GET /api/expenses
GET /api/expenses?category=Food%20%26%20Dining
GET /api/expenses?sort=date_desc
GET /api/expenses?category=Shopping&sort=date_asc
```

**Response (200):**
```json
[
  {
    "id": "abc123",
    "amount": 100.50,
    "category": "Food & Dining",
    "description": "Lunch",
    "date": "2026-02-17T10:00:00.000Z",
    "created_at": "2026-02-17T10:05:00.000Z"
  }
]
```

### GET /api/categories
Get category summaries.

**Response (200):**
```json
[
  {
    "category": "Food & Dining",
    "count": 15,
    "total": 4525.50
  }
]
```

## 📄 License

MIT

## 👨‍💻 Author

Built with ❤️ for production-quality expense tracking.

---

**Note**: This application demonstrates production-ready patterns for handling real-world challenges like network retries, money precision, and data validation. It's designed to be extended and maintained over time, not just a throwaway prototype.
