import type { QueryClient } from "@tanstack/react-query";
import { httpBatchLink } from "@trpc/client";
import type { ReactNode } from "react";
import { trpc } from "./client";

function getBaseUrl() {
	if (typeof window !== "undefined") return "";
	return `http://localhost:${process.env.PORT ?? 3001}`;
}

export function createTRPCClient(_queryClient: QueryClient) {
	return trpc.createClient({
		links: [
			httpBatchLink({
				url: `${getBaseUrl()}/api/trpc`,
				headers() {
					return {
						"x-trpc-source": "react",
					};
				},
			}),
		],
	});
}

interface TRPCProviderProps {
	children: ReactNode;
	queryClient: QueryClient;
	trpcClient: ReturnType<typeof createTRPCClient>;
}

export function TRPCProvider({
	children,
	queryClient,
	trpcClient,
}: TRPCProviderProps) {
	return (
		<trpc.Provider client={trpcClient} queryClient={queryClient}>
			{children}
		</trpc.Provider>
	);
}
