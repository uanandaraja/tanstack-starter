import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { reactStartCookies } from "better-auth/react-start";
import { db } from "./db";

export const auth = betterAuth({
	database: drizzleAdapter(db, {
		provider: "pg",
	}),
	baseURL:
		process.env.BETTER_AUTH_URL ||
		(() => {
			throw new Error("BETTER_AUTH_URL environment variable is required");
		})(),
	trustedOrigins: ["http://localhost:3001", "https://admin.ruangringkas.com"],
	socialProviders: {
		google: {
			clientId: process.env.GOOGLE_CLIENT_ID || "",
			clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
		},
	},
	plugins: [reactStartCookies()],
});
