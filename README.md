# TanStack Start + tRPC Starter

A modern full-stack React starter with end-to-end type safety.

## Stack

- **TanStack Start** - Full-stack React framework with SSR
- **TanStack Router** - Type-safe file-based routing
- **tRPC** - End-to-end typesafe APIs
- **React Query** - Data fetching & caching (via tRPC)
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
│   ├── db/           # Database setup & schema
│   └── trpc/         # tRPC setup
│       ├── context.ts              # Request context (session, user)
│       ├── init.ts                 # tRPC procedures (public, protected)
│       ├── client.ts               # tRPC React client
│       ├── react.tsx               # tRPC provider
│       └── routers/
│           ├── _app.ts             # Main router
│           ├── user.ts             # User procedures
│           └── user.hooks.ts       # User hooks
├── routes/           # File-based routes
│   ├── __root.tsx    # Root layout
│   ├── index.tsx     # Home page
│   ├── dashboard.tsx # Dashboard
│   └── api/          # API routes
│       ├── auth/     # Auth endpoints
│       └── trpc.$.ts # tRPC handler
└── router.tsx        # Router config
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

## Adding tRPC Procedures

### 1. Create a router

```ts
// src/lib/trpc/routers/posts.ts
import { router, publicProcedure, protectedProcedure } from "../init";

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

### 2. Add to app router

```ts
// src/lib/trpc/routers/_app.ts
import { postsRouter } from "./posts";

export const appRouter = router({
  user: userRouter,
  posts: postsRouter,  // Add here
});
```

### 3. Create hooks (optional)

```ts
// src/lib/trpc/routers/posts.hooks.ts
import { trpc } from "../client";

export function usePosts() {
  return trpc.posts.list.useQuery();
}

export function useCreatePost() {
  const utils = trpc.useUtils();
  return trpc.posts.create.useMutation({
    onSuccess: () => utils.posts.list.invalidate(),
  });
}
```

### 4. Export hooks

```ts
// src/lib/trpc/index.ts
export * from "./routers/posts.hooks";
```

### 5. Use in components

```tsx
import { usePosts, useCreatePost } from "@/lib/trpc";

function Posts() {
  const { data: posts } = usePosts();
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

