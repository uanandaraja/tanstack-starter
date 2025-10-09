# Agent Development Guidelines

## Initial Checklist

When starting work on this codebase, agents should:

1. **Review README.md** - Understand the architecture, stack, and data fetching patterns
2. **Review package.json** - Check available scripts, dependencies, and package manager (bun)
3. **Review project structure** - Understand the TanStack Start + tRPC architecture

## Code Quality Standards

### DRY Principles

- Extract common tRPC procedures into reusable utilities
- Share database query logic between procedures and server functions
- Reuse React components and hooks across features
- Consolidate similar validation schemas with Zod

### Configuration & Secrets

- Never hardcode URLs, credentials, or configuration values
- Use environment variables for all external service configurations
- Reference `.env.example` for required environment variables
- Keep sensitive data out of client-side code

### Type Organisation

- Define shared interfaces and types in `src/lib/types/` (create if needed)
- Export database schema types from `src/lib/db/schema.ts`
- Create reusable Zod schemas for validation across tRPC procedures
- Use generics for common data structures
- Ensure tRPC input/output types align with database schema

### Feature Development Pattern

Follow the established pattern when adding new features:

```
src/lib/trpc/routers/{feature}/
├── index.ts      # tRPC procedures
├── hooks.ts      # React Query hooks
└── server.ts     # Server functions (for loaders)
```

### Data Fetching Guidelines

- Use tRPC hooks for most client-side data needs
- Use loaders only when SSR or server-only operations are required
- Ensure cache key alignment between server functions and tRPC queries
- Implement proper cache invalidation in mutations

### Development Guidelines

- **DO NOT run development server** (`bun dev`) - let the user handle local development
- **DO NOT run build commands** (`bun build`) - leave production builds to the user
- **ONLY run linter** (`bun run check`) to verify code quality and formatting
- Agents should focus solely on code changes, implementation, and ensuring code passes linting
- Leave server operations, testing, and deployment to the user

### Code Style

- Follow existing patterns for imports, exports, and file organization
- Use TypeScript strictly - avoid `any` types
- Maintain consistent error handling patterns
- Use Biome for linting and formatting (`bun run check`)

### Styling Guidelines

- **DO NOT hardcode Tailwind colors** - Always use colors defined in `src/index.css`
- Reference CSS custom properties from `:root` and `.dark` sections
- Use semantic color tokens like `bg-background`, `text-foreground`, `border-border`, etc.
- For custom colors, define them in `@theme inline` section of `index.css` first
