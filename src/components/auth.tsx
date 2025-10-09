"use client";

import { useState } from "react";
import { Button } from "@/components/ui";
import { GoogleIcon } from "@/components/icons";
import { authClient } from "@/lib/auth-client";

export function Auth() {
	const [isLoading, setIsLoading] = useState(false);

	const handleGoogleSignIn = async () => {
		try {
			setIsLoading(true);
			await authClient.signIn.social({
				provider: "google",
				callbackURL: "/dashboard",
			});
		} catch (error) {
			console.error("Sign in error:", error);
		} finally {
			setIsLoading(false);
		}
	};

	return (
		<main className="flex min-h-screen items-center justify-center bg-background p-8">
			<div className="w-full max-w-md">
				<div className="border border-stroke bg-secondary p-12 text-center">
					<h1 className="mb-8 font-semibold text-2xl text-foreground">
						Selamat datang, Mimin!
					</h1>
					<div className="flex flex-col gap-4 py-4">
						<Button
							type="button"
							onClick={handleGoogleSignIn}
							disabled={isLoading}
							variant="outline"
							size="lg"
							className="h-12 w-full gap-3 bg-white px-4 text-foreground hover:bg-gray-50 hover:text-foreground"
						>
							<GoogleIcon />
							{isLoading ? "Memuat..." : "Lanjutkan dengan Google"}
						</Button>
					</div>
				</div>
			</div>
		</main>
	);
}
