# TanStack Start + tRPC Starter

A modern full-stack React starter with end-to-end type safety.

## Stack

- **TanStack Start** - Full-stack React framework with SSR
- **TanStack Router** - Type-safe file-based routing
- **tRPC** - End-to-end typesafe APIs
- **React Query** - Data fetching & caching (integrated with tRPC)
- **Better Auth** - Authentication
- **Drizzle ORM** - Type-safe database ORM
- **PostgreSQL** - Database
- **Tailwind CSS** - Styling
- **Biome** - Linting & formatting

## Project Structure

```
src/
├── components/        # React components
├── lib/
│   ├── auth.ts       # Better Auth config
│   ├── db/
│   │   ├── index.ts  # Database client
│   │   └── schema.ts # Drizzle schema
│   └── trpc/
│       ├── context.ts    # Request context (session, user)
│       ├── init.ts       # tRPC procedures (public, protected)
│       ├── client.ts     # tRPC React client
│       ├── react.tsx     # tRPC provider
│       ├── index.ts      # Exports
│       └── routers/
│           ├── _app.ts   # Main router
│           └── user/     # User feature
│               ├── index.ts    # tRPC procedures
│               ├── hooks.ts    # React Query hooks
│               ├── keys.ts     # Query keys
│               └── server.ts   # Server functions (for loaders)
├── routes/           # File-based routes (Next.js-style)
│   ├── __root.tsx    # Root layout with QueryClient context
│   ├── index.tsx     # Home page
│   ├── dashboard.route.tsx  # Dashboard layout
│   ├── dashboard/
│   │   ├── index.tsx        # /dashboard (overview)
│   │   └── $id.tsx          # /dashboard/:id (user profile)
│   └── api/          # API routes
│       ├── auth/$.ts        # Auth endpoints (Better Auth)
│       └── trpc.$.ts        # tRPC handler
└── router.tsx        # Router config with QueryClient
```

## Development

```bash
bun install
bun dev                 # Start dev server
bun run check          # Lint & format
```

## Database

```bash
bun run db:generate    # Generate migrations
bun run db:push        # Push schema to DB
bun run db:studio      # Open Drizzle Studio
```

## Architecture Patterns

### Data Fetching Strategy

This starter uses a hybrid approach combining tRPC, React Query, and Server Functions:

**1. Route Loaders (SSR)**
- Use `ensureQueryData` in route loaders
- Prefetches data on server-side rendering
- Populates React Query cache before component renders

**2. tRPC Hooks (Client)**
- Use tRPC hooks in components
- Read from React Query cache (populated by loader)
- Provide loading states, refetch on focus, etc.
- Mutations automatically invalidate cache

**3. Server Functions**
- Used in loaders for server-only operations
- Same data source as tRPC procedures
- Ensures cache key alignment

**⚠️ Critical: Avoiding Hydration Errors**

To prevent hydration mismatches between server and client:

1. **Use the same data source** - tRPC procedures and server functions must return identical data structures
2. **Centralize query keys** - Define query keys in a `keys.ts` file to ensure consistency across loaders and hooks
3. **Match query keys** - Loader `queryKey` must match tRPC's query key format: `[["router", "procedure"]]`
4. **Consistent data access** - All components should use the same tRPC hooks, not mix loader data with hooks
5. **Don't return data from loaders** - Let components read from React Query cache via tRPC hooks

**Example of correct pattern:**

```tsx
// 1. Define query keys in keys.ts
// src/lib/trpc/routers/user/keys.ts
export const userKeys = {
  all: [["user"]] as const,
  me: [["user", "me"]] as const,
  byId: (id: string) => [["user", "getById"], { input: id }] as const,
};

// 2. Route loader - prefetch using centralized keys
// src/routes/dashboard.route.tsx
import { userKeys } from "@/lib/trpc";

export const Route = createFileRoute("/dashboard")({
  loader: async ({ context }) => {
    await context.queryClient.ensureQueryData({
      queryKey: userKeys.me, // Using centralized key
      queryFn: () => getCurrentUser(),
    });
  },
  component: Dashboard,
});

// 3. Component - read from cache
function Dashboard() {
  const { data: user } = useCurrentUser(); // Uses same cache
  return <div>{user?.name}</div>;
}

// 4. tRPC procedure - same data as server function
// src/lib/trpc/routers/user/index.ts
export const userRouter = router({
  me: protectedProcedure.query(async ({ ctx }) => {
    // Must return same structure as getCurrentUser()
    return db.query.user.findFirst({
      where: eq(user.id, ctx.user.id),
    });
  }),
});
```

### Example: Dashboard User Profile

```tsx
// src/routes/dashboard/$id.tsx
import { createFileRoute } from "@tanstack/react-router";
import { trpc, useUpdateUser } from "@/lib/trpc";

export const Route = createFileRoute("/dashboard/$id")({
  component: UserProfile,
});

function UserProfile() {
  const { id } = Route.useParams();
  const { data: user, isLoading } = trpc.user.getById.useQuery(id);
  const updateMutation = useUpdateUser();
  
  if (isLoading) return <div>Loading...</div>;
  if (!user) return <div>User not found</div>;
  
  // Mutation automatically invalidates cache
  const handleUpdate = () => {
    updateMutation.mutate({ name: "New Name" });
  };
  
  return <div>{user.name}</div>;
}
```

**When to use loaders vs tRPC hooks:**

- **Use tRPC hooks directly** (recommended for most cases):
  - Reactive data that changes frequently
  - Components with mutations
  - Client-side interactions
  - No SSR requirements

- **Use loaders** when you need:
  - Server-side rendering for SEO
  - Server-only operations (secrets, direct DB access)
  - Prefetching critical data before navigation

## Adding New Features

### 1. Create feature directory

```
src/lib/trpc/routers/posts/
├── index.ts      # tRPC procedures
├── hooks.ts      # React Query hooks
├── keys.ts       # Query keys
└── server.ts     # Server functions
```

### 2. Define procedures

```ts
// src/lib/trpc/routers/posts/index.ts
import { z } from "zod";
import { router, publicProcedure, protectedProcedure } from "../../init";
import { db } from "../../../db";

export const postsRouter = router({
  list: publicProcedure.query(async () => {
    return db.query.posts.findMany();
  }),
  
  create: protectedProcedure
    .input(z.object({ title: z.string() }))
    .mutation(async ({ ctx, input }) => {
      return db.insert(posts).values({
        title: input.title,
        userId: ctx.user.id,
      });
    }),
});
```

### 3. Define query keys

```ts
// src/lib/trpc/routers/posts/keys.ts
export const postsKeys = {
  all: [["posts"]] as const,
  list: [["posts", "list"]] as const,
  byId: (id: string) => [["posts", "byId"], { input: id }] as const,
};
```

### 4. Create hooks

```ts
// src/lib/trpc/routers/posts/hooks.ts
import { trpc } from "../../client";
import { postsKeys } from "./keys";

export function useCreatePost() {
  const utils = trpc.useUtils();
  
  return trpc.posts.create.useMutation({
    onSuccess: () => {
      utils.posts.invalidate(); // Invalidate all post queries
    },
  });
}

// Export query keys for use in loaders
export { postsKeys };
```

### 5. Create server function (for loaders)

```ts
// src/lib/trpc/routers/posts/server.ts
import { createServerFn } from "@tanstack/react-start";
import { db } from "../../../db";

export const getPosts = createServerFn({ method: "GET" }).handler(async () => {
  return db.query.posts.findMany();
});
```

### 7. Add to app router

```ts
// src/lib/trpc/routers/_app.ts
import { postsRouter } from "./posts";

export const appRouter = router({
  user: userRouter,
  posts: postsRouter,
});
```

### 8. Export hooks and keys

```ts
// src/lib/trpc/index.ts
export * from "./routers/posts/hooks";
export { postsKeys } from "./routers/posts/keys";
```

### 9. Use in route

```tsx
// src/routes/posts/index.tsx
import { createFileRoute } from "@tanstack/react-router";
import { trpc, useCreatePost, postsKeys } from "@/lib/trpc";
import { getPosts } from "@/lib/trpc/routers/posts/server";

export const Route = createFileRoute("/posts/")({
  loader: async ({ context }) => {
    // Prefetch into React Query cache using centralized key
    await context.queryClient.ensureQueryData({
      queryKey: postsKeys.list, // Using centralized key
      queryFn: () => getPosts(),
    });
  },
  component: Posts,
});

function Posts() {
  // Reads from cache populated by loader
  const { data: posts } = trpc.posts.list.useQuery();
  const createPost = useCreatePost();
  
  return (
    <button onClick={() => createPost.mutate({ title: "Hello" })}>
      Create Post
    </button>
  );
}
```

## Procedures

- **`publicProcedure`** - Anyone can call
- **`protectedProcedure`** - Requires authentication

## Auth

Authentication handled by Better Auth. Session context available in all tRPC procedures via `ctx.user` and `ctx.session`.

