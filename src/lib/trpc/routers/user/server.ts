import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { eq } from "drizzle-orm";
import { auth } from "../../../auth";
import { db } from "../../../db";
import { user } from "../../../db/schema";

export const getSession = createServerFn({ method: "GET" }).handler(
	async () => {
		const request = getRequest();
		const session = await auth.api.getSession({
			headers: request.headers,
		});
		return session;
	},
);

export const getCurrentUser = createServerFn({ method: "GET" }).handler(
	async () => {
		const request = getRequest();
		const session = await auth.api.getSession({
			headers: request.headers,
		});

		if (!session?.user) {
			return null;
		}

		const currentUser = await db.query.user.findFirst({
			where: eq(user.id, session.user.id),
		});

		return currentUser;
	},
);

export const getUserById = createServerFn({ method: "GET" })
	.inputValidator((data: string) => data)
	.handler(async ({ data }) => {
		const result = await db.query.user.findFirst({
			where: eq(user.id, data),
		});
		return result;
	});
