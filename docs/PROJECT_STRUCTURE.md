# Project Structure Documentation

This document provides a detailed breakdown of the RecruitFlow project structure, explaining the purpose of each directory and file.

## Directory Tree

```
recruitflow/
├── app/                          # Next.js App Router directory
│   ├── api/                      # Backend API routes
│   │   ├── auth/                 # Authentication endpoints
│   │   │   ├── login/
│   │   │   │   └── route.ts      # POST /api/auth/login
│   │   │   ├── logout/
│   │   │   │   └── route.ts      # POST /api/auth/logout
│   │   │   ├── me/
│   │   │   │   └── route.ts      # GET /api/auth/me
│   │   │   └── signup/
│   │   │       └── route.ts      # POST /api/auth/signup
│   │   └── applications/         # Application CRUD endpoints
│   │       ├── [id]/
│   │       │   └── route.ts      # GET/PATCH/DELETE /api/applications/[id]
│   │       ├── stats/
│   │       │   └── route.ts      # GET /api/applications/stats
│   │       └── route.ts          # GET/POST /api/applications
│   ├── auth/                     # Authentication pages
│   │   ├── login/
│   │   │   └── page.tsx          # Login page UI
│   │   └── sign-up/
│   │       └── page.tsx          # Signup page UI
│   ├── dashboard/                # Protected dashboard area
│   │   ├── applications/
│   │   │   ├── [id]/
│   │   │   │   └── page.tsx      # Application detail/edit page
│   │   │   └── new/
│   │   │       └── page.tsx      # Add new application form
│   │   └── page.tsx              # Dashboard home (stats + table)
│   ├── globals.css               # Global styles & Tailwind config
│   ├── layout.tsx                # Root layout (fonts, metadata)
│   └── page.tsx                  # Landing page (homepage)
├── components/                   # React components
│   ├── ui/                       # shadcn/ui base components
│   │   ├── accordion.tsx
│   │   ├── alert.tsx
│   │   ├── avatar.tsx
│   │   ├── badge.tsx             # Used for status indicators
│   │   ├── button.tsx            # Used throughout app
│   │   ├── card.tsx              # Used for stats cards
│   │   ├── dropdown-menu.tsx     # Used in dashboard header
│   │   ├── input.tsx             # Used in all forms
│   │   ├── label.tsx             # Used with form inputs
│   │   ├── select.tsx            # Used for dropdowns
│   │   ├── table.tsx             # Used for applications table
│   │   ├── textarea.tsx          # Used for notes/cover letter
│   │   └── ...                   # Other shadcn components
│   ├── application-detail.tsx    # Application detail view component
│   ├── applications-table.tsx    # Main table with search/filter
│   ├── dashboard-header.tsx      # Header with user info & logout
│   └── stats-cards.tsx           # Dashboard statistics cards
├── docs/                         # Documentation files
│   ├── PROJECT_STRUCTURE.md      # This file
│   ├── TECH_STACK.md            # Technology documentation
│   └── API_REFERENCE.md         # API endpoint documentation
├── lib/                          # Utility libraries
│   ├── models/                   # TypeScript type definitions
│   │   ├── application.ts        # Application interface & types
│   │   └── user.ts               # User interface & types
│   ├── auth.ts                   # JWT & password utilities
│   ├── mongodb.ts                # MongoDB connection singleton
│   └── utils.ts                  # General utility functions
├── hooks/                        # Custom React hooks
│   ├── use-mobile.tsx            # Mobile detection hook
│   └── use-toast.ts              # Toast notification hook
├── proxy.ts                      # Middleware for route protection
├── next.config.mjs               # Next.js configuration
├── package.json                  # Dependencies & scripts
├── tsconfig.json                 # TypeScript configuration
├── tailwind.config.ts            # Tailwind CSS configuration
├── postcss.config.mjs            # PostCSS configuration
├── .env.local                    # Environment variables (gitignored)
├── .eslintrc.json                # ESLint configuration
├── .gitignore                    # Git ignore rules
└── README.md                     # Project overview
```

---

## Directory Details

### `/app` - Next.js App Router

The `app` directory is the heart of Next.js 16's App Router. It uses file-system based routing where folders define routes.

#### Routing Convention:
- `page.tsx` - Creates a route that returns UI
- `layout.tsx` - Shared UI that wraps multiple pages
- `route.ts` - API endpoint (doesn't return UI)
- `[id]` - Dynamic route segment (e.g., `/applications/123`)

---

### `/app/api` - Backend API Routes

API routes are server-side endpoints that handle HTTP requests. Each `route.ts` file exports functions named after HTTP methods: `GET`, `POST`, `PATCH`, `DELETE`.

#### `/app/api/auth` - Authentication Endpoints

**signup/route.ts**
```typescript
POST /api/auth/signup
Body: { email, password, name, company?, role? }
Response: { user: { id, email, name } }
```
- Validates email format and password strength
- Hashes password with bcrypt
- Creates user in MongoDB
- Returns user object (no password)

**login/route.ts**
```typescript
POST /api/auth/login
Body: { email, password }
Response: { user: { id, email, name } }
```
- Finds user by email
- Compares password with bcrypt
- Generates JWT token
- Sets HTTP-only cookie with token
- Returns user object

**logout/route.ts**
```typescript
POST /api/auth/logout
Response: { message: "Logged out successfully" }
```
- Clears authentication cookie
- Invalidates session

**me/route.ts**
```typescript
GET /api/auth/me
Response: { user: { id, email, name, company, role } }
```
- Validates JWT from cookie
- Fetches current user from database
- Returns user profile

#### `/app/api/applications` - Application CRUD

**route.ts** (Collection endpoints)
```typescript
GET /api/applications
Query: ?search=text&status=reviewing&sort=appliedDate
Response: { applications: Application[] }

POST /api/applications
Body: { candidateName, email, position, ... }
Response: { application: Application }
```

**[id]/route.ts** (Single resource endpoints)
```typescript
GET /api/applications/[id]
Response: { application: Application }

PATCH /api/applications/[id]
Body: { status?, notes?, ... }
Response: { application: Application }

DELETE /api/applications/[id]
Response: { message: "Application deleted" }
```

**stats/route.ts** (Aggregations)
```typescript
GET /api/applications/stats
Response: {
  total: number,
  new: number,
  reviewing: number,
  interview: number,
  offer: number,
  rejected: number
}
```

---

### `/app/auth` - Authentication Pages

**login/page.tsx**
- Login form UI
- Email/password inputs
- Client-side form validation
- Calls `POST /api/auth/login`
- Redirects to `/dashboard` on success

**sign-up/page.tsx**
- Signup form UI
- Email, password, name, company, role inputs
- Password confirmation
- Calls `POST /api/auth/signup`
- Redirects to `/dashboard` on success

---

### `/app/dashboard` - Protected Application Area

Protected by middleware - requires authentication to access.

**page.tsx** (Dashboard Home)
- Server Component that fetches applications and stats
- Renders `<StatsCards>` with application counts
- Renders `<ApplicationsTable>` with all applications
- Includes `<DashboardHeader>` with user info

**applications/new/page.tsx**
- Form to add new candidate application
- Inputs for all application fields
- Calls `POST /api/applications`
- Redirects to dashboard on success

**applications/[id]/page.tsx**
- Dynamic route for viewing single application
- Fetches application data server-side
- Renders `<ApplicationDetail>` component
- Supports editing and deleting

---

### `/components` - React Components

#### `/components/ui` - shadcn/ui Components

Pre-built, customizable components copied from shadcn/ui. These are the building blocks of the UI.

**Commonly Used Components:**
- `Button` - All clickable actions
- `Input` - Text inputs in forms
- `Select` - Dropdown selections
- `Badge` - Status indicators with colors
- `Card` - Content containers
- `Table` - Structured data display

#### Custom Components

**dashboard-header.tsx**
```typescript
<DashboardHeader />
```
- Displays logo and app name
- Shows current user name
- Dropdown menu with logout button
- Uses Supabase client to get user

**stats-cards.tsx**
```typescript
<StatsCards stats={statsData} />
```
- Displays application count by status
- Color-coded cards matching status colors
- Grid layout responsive to screen size

**applications-table.tsx**
```typescript
<ApplicationsTable applications={data} />
```
- Main table of all applications
- Search bar (filters by name, email, position)
- Status filter dropdown
- Sortable columns (name, position, date, status)
- Click row to view details
- Responsive: cards on mobile, table on desktop

**application-detail.tsx**
```typescript
<ApplicationDetail application={data} />
```
- Full candidate information display
- Editable form fields
- Status change dropdown
- Delete button with confirmation
- Resume link (if provided)
- Internal notes section

---

### `/lib` - Utility Libraries

**mongodb.ts**
```typescript
import { connectToDatabase } from '@/lib/mongodb'
const { db } = await connectToDatabase()
const users = db.collection('users')
```
- MongoDB connection singleton
- Prevents multiple connections
- Connection pooling
- Returns `{ db, client }` objects

**auth.ts**
```typescript
// Password hashing
await hashPassword(password)
await verifyPassword(password, hash)

// JWT operations
await signToken({ userId })
await verifyToken(token)
```
- Password hashing with bcrypt (10 rounds)
- Password verification
- JWT signing and verification
- Token expiration handling

**models/user.ts**
```typescript
interface User {
  _id: ObjectId
  email: string
  password: string
  name: string
  company?: string
  role?: string
  createdAt: Date
  updatedAt: Date
}
```
- TypeScript interface for User
- Type definitions for user operations

**models/application.ts**
```typescript
interface Application {
  _id: ObjectId
  recruiterId: ObjectId
  candidateName: string
  email: string
  phone?: string
  position: string
  experienceLevel: ExperienceLevel
  status: ApplicationStatus
  resumeUrl?: string
  coverLetter?: string
  skills?: string[]
  appliedDate: Date
  notes?: string
  createdAt: Date
  updatedAt: Date
}
```
- TypeScript interface for Application
- Type definitions for application operations
- Status and experience level enums

**utils.ts**
- General utility functions
- `cn()` - Classname merger (for Tailwind)
- Date formatters
- String helpers

---

### `/hooks` - Custom React Hooks

**use-mobile.tsx**
```typescript
const isMobile = useMobile()
```
- Detects if screen width is below mobile breakpoint
- Returns boolean
- Updates on window resize

**use-toast.ts**
```typescript
const { toast } = useToast()
toast({ title: "Success", description: "Application saved" })
```
- Toast notification system
- Success, error, warning variants
- Auto-dismiss timing

---

### `/docs` - Documentation

**PROJECT_STRUCTURE.md** (This file)
- Detailed breakdown of file structure
- Explanation of each directory and file
- Code examples and API documentation

**TECH_STACK.md**
- List of all technologies used
- Links to official documentation
- Explanation of why each tech was chosen

**API_REFERENCE.md**
- Complete API endpoint documentation
- Request/response examples
- Authentication requirements
- Error responses

---

### Root Configuration Files

**proxy.ts** (Middleware)
```typescript
export default async function middleware(request: NextRequest)
```
- Runs before every request
- Checks JWT token in cookie
- Protects `/dashboard` routes
- Redirects unauthenticated users to login

**next.config.mjs**
```javascript
const nextConfig = {
  // Next.js configuration options
}
```
- Next.js framework configuration
- Environment variable handling
- Build optimizations

**tsconfig.json**
```json
{
  "compilerOptions": {
    "strict": true,
    "paths": { "@/*": ["./*"] }
  }
}
```
- TypeScript compiler options
- Path aliases (`@/lib/mongodb`)
- Strict type checking enabled

**package.json**
```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start"
  },
  "dependencies": { ... }
}
```
- Project dependencies
- npm scripts
- Package metadata

**tailwind.config.ts**
```typescript
export default {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: { extend: { colors: { ... } } }
}
```
- Tailwind CSS configuration
- Custom color palette
- Theme extensions
- Content paths for purging

**.env.local** (Git ignored)
```env
MONGODB_URI=mongodb+srv://...
JWT_SECRET=your-secret-key
NEXT_PUBLIC_APP_URL=http://localhost:3000
```
- Environment variables for local development
- Database connection string
- JWT secret key
- Public environment variables

---

## Data Flow

### Authentication Flow
```
1. User enters email/password
2. POST /api/auth/login
3. API verifies credentials
4. API generates JWT token
5. API sets HTTP-only cookie
6. API returns user object
7. Browser stores cookie automatically
8. Future requests include cookie
9. Middleware validates cookie
10. User accesses protected routes
```

### Application Management Flow
```
1. User lands on /dashboard
2. Server Component fetches data
3. GET /api/applications (with cookie)
4. API validates JWT from cookie
5. API queries MongoDB (filtered by user ID)
6. API returns applications
7. Server Component renders with data
8. Client receives fully rendered HTML
9. React hydrates interactive components
10. User can search/filter client-side
```

### Create Application Flow
```
1. User fills form at /dashboard/applications/new
2. Form submits with POST request
3. POST /api/applications (with cookie)
4. API validates JWT
5. API validates form data
6. API inserts into MongoDB
7. API returns created application
8. User redirected to dashboard
9. New application appears in table
```

---

## File Naming Conventions

### Next.js Special Files
- `page.tsx` - Page component (route endpoint)
- `layout.tsx` - Layout wrapper for nested routes
- `route.ts` - API route handler
- `loading.tsx` - Loading UI (not used in this project)
- `error.tsx` - Error UI (not used in this project)

### Component Files
- PascalCase for components: `DashboardHeader.tsx`
- Kebab-case for files: `dashboard-header.tsx`
- `.tsx` for components with JSX
- `.ts` for utilities without JSX

### Naming Patterns
- Pages: `[feature]/page.tsx` (e.g., `dashboard/page.tsx`)
- Components: `[feature]-[type].tsx` (e.g., `applications-table.tsx`)
- Hooks: `use-[name].ts` (e.g., `use-mobile.ts`)
- Utils: `[category].ts` (e.g., `auth.ts`, `mongodb.ts`)
- Types: `[model].ts` (e.g., `user.ts`, `application.ts`)

---

## Import Aliases

The project uses TypeScript path aliases for cleaner imports:

```typescript
// Instead of this:
import { connectToDatabase } from '../../../lib/mongodb'

// Use this:
import { connectToDatabase } from '@/lib/mongodb'
```

**Configured in `tsconfig.json`:**
```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./*"]
    }
  }
}
```

**Common Imports:**
```typescript
import { Button } from '@/components/ui/button'
import { connectToDatabase } from '@/lib/mongodb'
import { signToken } from '@/lib/auth'
import { Application } from '@/lib/models/application'
```

---

## Development Workflow

### Adding a New Feature

1. **Create API Route** (if needed)
   - Add `app/api/[feature]/route.ts`
   - Implement GET/POST/PATCH/DELETE handlers
   - Add authentication checks
   - Add MongoDB queries

2. **Create Page** (if needed)
   - Add `app/[feature]/page.tsx`
   - Decide: Server Component or Client Component?
   - Fetch data (server) or use API calls (client)
   - Add to navigation if needed

3. **Create Components**
   - Add reusable components to `components/`
   - Use shadcn/ui components as base
   - Keep components small and focused

4. **Add Types**
   - Define TypeScript interfaces in `lib/models/`
   - Export types for use throughout app

5. **Test**
   - Test in development mode (`npm run dev`)
   - Test authentication flows
   - Test error states
   - Test responsive design

6. **Deploy**
   - Push to GitHub
   - Vercel auto-deploys
   - Test production build

---

## Best Practices

### Component Organization
- One component per file
- Export component as default
- Export types/interfaces as named exports
- Keep components under 300 lines

### API Route Organization
- One route handler per file
- Validate input data
- Handle errors with try/catch
- Return consistent JSON structure
- Use HTTP status codes correctly

### Database Operations
- Always filter by user ID for security
- Use indexes for frequently queried fields
- Handle connection errors gracefully
- Use transactions for multi-step operations (if needed)

### Type Safety
- Define interfaces for all data structures
- Use `unknown` instead of `any`
- Enable strict mode in tsconfig.json
- Type API request/response objects

---

This structure provides a clear separation of concerns, making the codebase maintainable and scalable as the application grows.
