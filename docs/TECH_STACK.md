# Technology Stack Documentation

This document provides detailed information about all technologies used in the RecruitFlow Applicant Tracking System, including official documentation links and explanations of why each technology was chosen.

## Frontend Technologies

### Next.js 16 (App Router)
**Official Docs**: [https://nextjs.org/docs](https://nextjs.org/docs)

**What it is**: Next.js is a React framework that provides server-side rendering, static site generation, API routes, and advanced routing capabilities.

**Why we use it**:
- **App Router**: Modern file-based routing with React Server Components support
- **Server Components**: Reduces JavaScript sent to the client, improving performance
- **API Routes**: Built-in backend API without needing a separate server
- **Automatic Code Splitting**: Only loads the JavaScript needed for each page
- **Optimized Production Builds**: Automatic optimization for performance
- **Middleware Support**: Request interception for authentication checks
- **Vercel Integration**: Seamless deployment with zero configuration

**Key Features Used**:
- Server Components for data fetching (dashboard, application pages)
- Client Components for interactive UI (forms, tables with search)
- API Routes for RESTful backend (`/api/auth/*`, `/api/applications/*`)
- Middleware for protecting dashboard routes
- Dynamic routes for individual application pages (`[id]`)

**Learn More**:
- [App Router Documentation](https://nextjs.org/docs/app)
- [API Routes Guide](https://nextjs.org/docs/app/building-your-application/routing/route-handlers)
- [Server Components Explained](https://nextjs.org/docs/app/building-your-application/rendering/server-components)

---

### TypeScript 5.x
**Official Docs**: [https://www.typescriptlang.org/docs/](https://www.typescriptlang.org/docs/)

**What it is**: TypeScript is a typed superset of JavaScript that compiles to plain JavaScript, adding static type checking.

**Why we use it**:
- **Type Safety**: Catch errors at compile-time rather than runtime
- **Better IDE Support**: Autocomplete, refactoring, and inline documentation
- **Self-Documenting Code**: Types serve as inline documentation
- **Safer Refactoring**: Compiler catches breaking changes across the codebase
- **Interface Definitions**: Clear contracts between components and APIs

**Key Features Used**:
- Interface definitions for User and Application models
- Type-safe API request/response handling
- Generic types for database operations
- Strict mode enabled for maximum type safety
- Type inference for cleaner code

**Learn More**:
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [TypeScript with React](https://www.typescriptlang.org/docs/handbook/react.html)

---

### React 19.2
**Official Docs**: [https://react.dev/](https://react.dev/)

**What it is**: React is a JavaScript library for building user interfaces with component-based architecture.

**Why we use it**:
- **Component Reusability**: Build once, use everywhere
- **Virtual DOM**: Efficient updates and rendering
- **Hooks**: Clean state management and side effects
- **Server Components**: Render on server for better performance
- **Large Ecosystem**: Vast library of third-party components

**Key Features Used**:
- `useState` for managing form state and UI state
- `useEffect` for side effects (data fetching, event listeners)
- `useTransition` for non-blocking state updates
- Server Components for static content
- Client Components for interactive features

**Learn More**:
- [React Hooks Reference](https://react.dev/reference/react)
- [Server Components](https://react.dev/reference/react/use-server)

---

### Tailwind CSS v4
**Official Docs**: [https://tailwindcss.com/docs](https://tailwindcss.com/docs)

**What it is**: Tailwind is a utility-first CSS framework that provides low-level utility classes for building custom designs.

**Why we use it**:
- **Rapid Development**: Build UIs faster with utility classes
- **Consistent Design**: Design system built into the framework
- **Responsive Design**: Mobile-first responsive utilities
- **No CSS File Bloat**: Only includes used styles in production
- **Customization**: Design tokens defined in globals.css
- **No Naming Conflicts**: Utility classes eliminate CSS specificity issues

**Key Features Used**:
- Custom design tokens (colors, spacing, typography)
- Responsive utilities (`md:`, `lg:` breakpoints)
- Flexbox and Grid utilities for layouts
- Hover and focus states for interactions
- Custom color palette for status badges

**Learn More**:
- [Utility-First Fundamentals](https://tailwindcss.com/docs/utility-first)
- [Customizing Colors](https://tailwindcss.com/docs/customizing-colors)
- [Responsive Design](https://tailwindcss.com/docs/responsive-design)

---

### shadcn/ui
**Official Docs**: [https://ui.shadcn.com/](https://ui.shadcn.com/)

**What it is**: A collection of re-usable components built with Radix UI and Tailwind CSS that you copy into your project.

**Why we use it**:
- **Accessibility**: Built on Radix UI primitives with ARIA support
- **Customizable**: Copy into your project and modify as needed
- **No Dependencies**: Not an npm package, you own the code
- **TypeScript Native**: Full TypeScript support out of the box
- **Beautiful Defaults**: Professional design out of the box

**Components Used**:
- `Button`: Primary actions, form submissions
- `Card`: Content containers for stats and application details
- `Input`: Form text inputs
- `Select`: Dropdown selections for status, experience level
- `Badge`: Status indicators with color coding
- `Table`: Applications listing with sorting
- `Textarea`: Multi-line inputs for notes and cover letters
- `DropdownMenu`: User menu in header
- `Label`: Accessible form labels

**Learn More**:
- [Installation Guide](https://ui.shadcn.com/docs/installation)
- [Components Documentation](https://ui.shadcn.com/docs/components/accordion)

---

## Backend Technologies

### MongoDB
**Official Docs**: [https://www.mongodb.com/docs/](https://www.mongodb.com/docs/)

**What it is**: MongoDB is a NoSQL document database that stores data in flexible, JSON-like documents.

**Why we use it**:
- **Flexible Schema**: No rigid table structures, easy to evolve
- **Document Model**: Natural fit for JavaScript/TypeScript objects
- **Scalability**: Horizontal scaling with sharding
- **Rich Query Language**: Powerful queries and aggregations
- **Atlas Cloud**: Free managed database hosting
- **Indexes**: Fast queries on commonly filtered fields

**Key Features Used**:
- Document-based storage for users and applications
- Indexed queries on `recruiterId`, `status`, `appliedDate`
- Aggregation pipeline for statistics
- ObjectId for unique identifiers
- Flexible schema for varying job requirements

**Collections**:
- `users`: Stores recruiter accounts
- `applications`: Stores candidate applications

**Learn More**:
- [MongoDB Manual](https://www.mongodb.com/docs/manual/)
- [MongoDB Atlas Setup](https://www.mongodb.com/docs/atlas/getting-started/)
- [Node.js Driver](https://www.mongodb.com/docs/drivers/node/current/)

---

### Node.js MongoDB Driver
**Official Docs**: [https://mongodb.github.io/node-mongodb-native/](https://mongodb.github.io/node-mongodb-native/)

**What it is**: Official MongoDB driver for Node.js that provides a native interface to MongoDB databases.

**Why we use it**:
- **Native Performance**: Direct connection to MongoDB
- **Promise-Based**: Async/await support for clean code
- **TypeScript Support**: Type definitions included
- **Connection Pooling**: Efficient database connection management
- **Comprehensive API**: Full MongoDB functionality

**Key Features Used**:
- Connection pooling with singleton pattern
- CRUD operations (find, insertOne, updateOne, deleteOne)
- Aggregation pipeline for statistics
- Indexed queries for performance
- Type-safe operations with TypeScript generics

---

### bcryptjs
**Official Docs**: [https://github.com/dcodeIO/bcrypt.js](https://github.com/dcodeIO/bcrypt.js)

**What it is**: A JavaScript implementation of bcrypt password hashing algorithm.

**Why we use it**:
- **Secure Hashing**: Industry-standard password hashing
- **Salt Rounds**: Configurable computational cost (we use 10)
- **Future-Proof**: Adaptive hashing resists brute-force attacks
- **Pure JavaScript**: No native dependencies, works everywhere
- **Synchronous & Async**: Both APIs available

**Key Features Used**:
- Hashing passwords during signup
- Comparing passwords during login
- 10 salt rounds for security/performance balance

**Learn More**:
- [How bcrypt works](https://en.wikipedia.org/wiki/Bcrypt)

---

### jose (JWT Library)
**Official Docs**: [https://github.com/panva/jose](https://github.com/panva/jose)

**What it is**: Universal JavaScript and TypeScript library for JSON Web Tokens (JWT), JSON Web Signature (JWS), and more.

**Why we use it**:
- **Modern API**: Promise-based, works with Edge Runtime
- **Type-Safe**: Full TypeScript support
- **Standards Compliant**: Follows JWT specifications
- **Secure Defaults**: Prevents common JWT vulnerabilities
- **Edge Runtime Compatible**: Works in Vercel Edge Functions

**Key Features Used**:
- JWT signing with HS256 algorithm
- JWT verification for authentication
- 7-day token expiration
- Secure secret key handling

**Learn More**:
- [JWT Introduction](https://jwt.io/introduction)
- [jose Documentation](https://github.com/panva/jose/blob/main/docs/README.md)

---

## Development Tools

### npm / Node.js
**Official Docs**: [https://nodejs.org/docs/](https://nodejs.org/docs/)

**What it is**: Node.js is a JavaScript runtime built on Chrome's V8 engine. npm is the package manager for Node.js.

**Why we use it**:
- **Package Management**: Easy dependency installation and updates
- **Scripts**: Automate development tasks (dev, build, start)
- **Ecosystem**: Access to millions of packages
- **Version Locking**: package-lock.json ensures consistent installs

---

### ESLint
**Official Docs**: [https://eslint.org/docs/](https://eslint.org/docs/)

**What it is**: ESLint is a static code analysis tool for identifying problematic patterns in JavaScript/TypeScript code.

**Why we use it**:
- **Code Quality**: Catch bugs before runtime
- **Consistency**: Enforce coding standards
- **Auto-Fix**: Automatically fix many issues
- **TypeScript Support**: Works with TypeScript

---

## Deployment

### Vercel
**Official Docs**: [https://vercel.com/docs](https://vercel.com/docs)

**What it is**: Vercel is a cloud platform for static sites and serverless functions, built by the creators of Next.js.

**Why we use it**:
- **Zero Config**: Next.js apps deploy with no configuration
- **Global CDN**: Fast loading worldwide
- **Automatic HTTPS**: SSL certificates automatically provisioned
- **Preview Deployments**: Each git push gets a preview URL
- **Environment Variables**: Secure secrets management
- **Edge Functions**: Middleware runs at the edge for low latency

**Features Used**:
- Automatic deployments from GitHub
- Environment variable management
- Production and preview environments
- Analytics and monitoring

**Learn More**:
- [Deploy Next.js on Vercel](https://vercel.com/docs/frameworks/nextjs)
- [Environment Variables](https://vercel.com/docs/projects/environment-variables)

---

## Architecture Patterns

### RESTful API
**What it is**: Representational State Transfer (REST) is an architectural style for designing networked applications.

**Why we use it**:
- **Standard HTTP Methods**: GET, POST, PATCH, DELETE
- **Stateless**: Each request contains all needed information
- **Resource-Based**: URLs represent resources
- **Widely Understood**: Industry standard

**Our API Endpoints**:
```
GET    /api/applications         # List all applications
POST   /api/applications         # Create new application
GET    /api/applications/[id]    # Get single application
PATCH  /api/applications/[id]    # Update application
DELETE /api/applications/[id]    # Delete application
GET    /api/applications/stats   # Get statistics
POST   /api/auth/signup          # Create account
POST   /api/auth/login           # Authenticate user
POST   /api/auth/logout          # End session
GET    /api/auth/me              # Get current user
```

---

### Server Components
**What it is**: React Server Components render on the server and never send JavaScript to the client.

**Why we use it**:
- **Performance**: Reduced JavaScript bundle size
- **Security**: Sensitive logic stays on server
- **Data Fetching**: Directly access databases without API calls
- **SEO**: Fully rendered HTML sent to client

**Where we use it**:
- Dashboard page (fetches stats and applications)
- Application detail page (fetches single application)
- Landing page (static content)

---

### Middleware Pattern
**What it is**: Functions that run before a request is completed, allowing you to modify the response.

**Why we use it**:
- **Authentication**: Check sessions before allowing access
- **Redirects**: Send unauthenticated users to login
- **Request Modification**: Add headers, cookies, etc.
- **Early Exit**: Return responses without hitting routes

**Our middleware**:
- Validates JWT tokens from cookies
- Protects `/dashboard` routes
- Redirects to `/auth/login` if unauthenticated

---

## Summary

This stack was chosen to provide:
- **Type Safety**: TypeScript throughout
- **Performance**: Server Components, Edge Functions, CDN
- **Security**: Bcrypt hashing, JWT tokens, HTTP-only cookies
- **Developer Experience**: Hot reload, type checking, modern tooling
- **Scalability**: MongoDB, serverless architecture
- **Maintainability**: Clean code, component architecture, documentation

All technologies are production-ready, actively maintained, and have strong community support.
