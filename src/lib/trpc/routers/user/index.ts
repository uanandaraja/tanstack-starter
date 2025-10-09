import { eq } from "drizzle-orm";
import { z } from "zod";
import { db } from "../../../db";
import { user } from "../../../db/schema";
import { protectedProcedure, publicProcedure, router } from "../../init";

export const userRouter = router({
	me: protectedProcedure.query(async ({ ctx }) => {
		const result = await db.query.user.findFirst({
			where: eq(user.id, ctx.user.id),
		});
		return result;
	}),

	getById: publicProcedure
		.input(z.string())
		.query(async ({ input: userId }) => {
			const result = await db.query.user.findFirst({
				where: eq(user.id, userId),
			});
			return result;
		}),

	update: protectedProcedure
		.input(
			z.object({
				name: z.string().min(1).optional(),
				image: z.string().url().optional(),
			}),
		)
		.mutation(async ({ ctx, input }) => {
			const [updatedUser] = await db
				.update(user)
				.set({ ...input, updatedAt: new Date() })
				.where(eq(user.id, ctx.user.id))
				.returning();

			return updatedUser;
		}),
});
