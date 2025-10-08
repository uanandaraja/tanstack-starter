import { createServerFn } from "@tanstack/react-start";
import { eq } from "drizzle-orm";
import { db } from "../../../db";
import { user } from "../../../db/schema";

export const getUserById = createServerFn({ method: "GET" })
	.inputValidator((data: string) => data)
	.handler(async ({ data }) => {
		const result = await db.query.user.findFirst({
			where: eq(user.id, data),
		});
		return result;
	});
