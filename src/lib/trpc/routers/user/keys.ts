/**
 * Centralized query keys for user-related queries
 * Ensures consistency between tRPC procedures, server functions, and loaders
 */
export const userKeys = {
	all: [["user"]] as const,
	me: [["user", "me"]] as const,
	byId: (id: string) => [["user", "getById"], { input: id }] as const,
};
