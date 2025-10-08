import { createFileRoute } from "@tanstack/react-router";
import { fetchRequestHandler } from "@trpc/server/adapters/fetch";
import { createContext } from "@/lib/trpc/context";
import { appRouter } from "@/lib/trpc/routers/_app";

export const Route = createFileRoute("/api/trpc/$")({
	server: {
		handlers: {
			GET: ({ request }) => {
				return fetchRequestHandler({
					endpoint: "/api/trpc",
					req: request,
					router: appRouter,
					createContext,
				});
			},
			POST: ({ request }) => {
				return fetchRequestHandler({
					endpoint: "/api/trpc",
					req: request,
					router: appRouter,
					createContext,
				});
			},
		},
	},
});
