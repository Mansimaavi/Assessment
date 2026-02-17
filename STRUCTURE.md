# Project Structure

```
expense-tracker/
├── app/                          # Next.js App Router
│   ├── api/                      # API Routes
│   │   ├── categories/
│   │   │   └── route.ts         # GET /api/categories - Category summaries
│   │   ├── expenses/
│   │   │   └── route.ts         # GET/POST /api/expenses - Main endpoints
│   │   └── health/
│   │       └── route.ts         # GET /api/health - Health check
│   ├── components/              # React Components
│   │   ├── ExpenseFilters.tsx   # Filter and sort controls
│   │   ├── ExpenseForm.tsx      # Add expense form
│   │   ├── ExpenseList.tsx      # Expense list view
│   │   └── ExpenseSummary.tsx   # Summary dashboard
│   ├── globals.css              # Global styles
│   ├── layout.tsx               # Root layout
│   ├── metadata.ts              # SEO metadata
│   ├── page.tsx                 # Home page
│   └── types.ts                 # TypeScript types
├── lib/                         # Shared utilities
│   ├── constants.ts             # App constants
│   ├── db.ts                    # Database setup
│   ├── utils.ts                 # Utility functions
│   └── validation.ts            # Zod schemas
├── public/                      # Static assets
│   ├── favicon.svg              # Favicon
│   ├── index.html               # HTML template
│   └── manifest.json            # PWA manifest
├── scripts/
│   └── setup-db.js             # Database initialization
├── data/                        # Database (created at runtime)
│   └── expenses.db             # SQLite database
├── .env.example                 # Environment variables template
├── .eslintrc.json              # ESLint config
├── .gitignore                  # Git ignore rules
├── .nvmrc                      # Node version
├── DEPLOYMENT.md               # Deployment guide
├── next.config.mjs             # Next.js config
├── package.json                # Dependencies
├── postcss.config.mjs          # PostCSS config
├── README.md                   # Main documentation
├── tailwind.config.ts          # Tailwind config
├── TESTING.md                  # Testing guide
├── tsconfig.json               # TypeScript config
└── vercel.json                 # Vercel config
```

## Key Files Explained

### Backend

- **app/api/expenses/route.ts**: Main API endpoint for creating and retrieving expenses. Implements idempotency.
- **app/api/categories/route.ts**: Endpoint for category summaries.
- **app/api/health/route.ts**: Health check endpoint for monitoring.
- **lib/db.ts**: Database initialization and management using better-sqlite3.
- **lib/validation.ts**: Zod schemas for request validation.

### Frontend

- **app/page.tsx**: Main page component, handles state and orchestrates child components.
- **app/components/ExpenseForm.tsx**: Form for adding expenses with validation.
- **app/components/ExpenseList.tsx**: Displays expenses with category colors.
- **app/components/ExpenseFilters.tsx**: Filter and sort controls.
- **app/components/ExpenseSummary.tsx**: Dashboard showing total, average, count, top category.

### Configuration

- **next.config.mjs**: Next.js configuration for better-sqlite3.
- **tailwind.config.ts**: Tailwind theme customization.
- **tsconfig.json**: TypeScript strict mode configuration.
- **vercel.json**: Vercel deployment configuration.

### Database Schema

```sql
-- Expenses table
CREATE TABLE expenses (
  id TEXT PRIMARY KEY,          -- nanoid
  amount INTEGER NOT NULL,      -- stored as paise (cents)
  category TEXT NOT NULL,
  description TEXT NOT NULL,
  date TEXT NOT NULL,           -- ISO 8601
  created_at TEXT NOT NULL      -- ISO 8601
);

-- Idempotency keys table
CREATE TABLE idempotency_keys (
  key TEXT PRIMARY KEY,
  expense_id TEXT NOT NULL,
  response TEXT NOT NULL,       -- cached JSON response
  created_at TEXT NOT NULL,
  FOREIGN KEY (expense_id) REFERENCES expenses(id)
);
```

## Data Flow

### Creating an Expense

1. User fills form → `ExpenseForm.tsx`
2. Form validation (client-side)
3. Generate idempotency key (nanoid)
4. POST to `/api/expenses` with key in header
5. Server validates with Zod
6. Check if idempotency key exists
   - If yes: Return cached response
   - If no: Create expense, cache response
7. Convert amount to paise, store in SQLite
8. Return expense (amount as rupees)
9. Update UI, show success message

### Viewing Expenses

1. Component mounts → `page.tsx`
2. GET `/api/expenses` with filters
3. Server queries SQLite with filters/sorting
4. Convert amounts to rupees
5. Return JSON array
6. Update state
7. Render `ExpenseList`, `ExpenseSummary`

## Technology Choices

| Technology | Why? |
|------------|------|
| Next.js 14 | Modern React framework, API routes, automatic optimization |
| TypeScript | Type safety, better DX, catch errors early |
| Tailwind CSS | Rapid UI development, consistent design, small bundle |
| better-sqlite3 | Fast, synchronous, embedded, zero-config |
| Zod | Runtime validation, type inference, great DX |
| nanoid | Compact, URL-friendly IDs |
| date-fns | Lightweight date formatting |

## Code Organization Principles

1. **Separation of Concerns**: API logic in routes, UI in components, utilities in lib
2. **Type Safety**: TypeScript everywhere, shared types in `app/types.ts`
3. **Validation**: Zod schemas for all inputs
4. **Reusability**: Shared utilities in `lib/utils.ts`
5. **Constants**: Centralized in `lib/constants.ts`
6. **Error Handling**: Consistent error responses, user-friendly messages

## Performance Optimizations

- Server-side rendering for initial load
- Automatic code splitting by Next.js
- Indexed database queries
- Efficient state management
- Optimized images and fonts (Inter font)
- Minimal JavaScript bundle

## Security Measures

- Server-side validation (never trust client)
- Parameterized SQL queries (prevent injection)
- Input sanitization
- No exposed secrets
- CORS handled by Next.js
- Rate limiting ready (future enhancement)

---

**Note**: This structure is designed for maintainability and scalability while keeping complexity low.
