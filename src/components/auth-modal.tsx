"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { authClient } from "@/lib/auth-client";

interface AuthModalProps {
	open: boolean;
	onOpenChange: (open: boolean) => void;
}

export function AuthModal({ open, onOpenChange }: AuthModalProps) {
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
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent className="sm:max-w-md">
				<DialogHeader>
					<DialogTitle className="text-center text-2xl">
						Selamat datang, Mimin!
					</DialogTitle>
				</DialogHeader>
				<div className="flex flex-col gap-4 py-4">
					<Button
						onClick={handleGoogleSignIn}
						disabled={isLoading}
						className="flex h-12 w-full items-center justify-center gap-3 border border-stroke bg-white text-foreground hover:bg-gray-50"
						variant="outline"
					>
						<svg
							width="20"
							height="20"
							viewBox="0 0 20 20"
							fill="none"
							xmlns="http://www.w3.org/2000/svg"
							role="img"
							aria-label="Google logo"
						>
							<title>Google</title>
							<path
								d="M19.8055 10.2292C19.8055 9.55156 19.7501 8.86719 19.6325 8.19531H10.2002V12.0492H15.6014C15.3773 13.2911 14.6571 14.3898 13.6106 15.0875V17.5867H16.8251C18.7179 15.8449 19.8055 13.2711 19.8055 10.2292Z"
								fill="#4285F4"
							/>
							<path
								d="M10.2002 20.0008C12.9508 20.0008 15.2708 19.1039 16.8285 17.5867L13.614 15.0875C12.7239 15.6972 11.5719 16.0428 10.2036 16.0428C7.54447 16.0428 5.28545 14.2811 4.50524 11.9167H1.18359V14.4925C2.78164 17.6753 6.34175 20.0008 10.2002 20.0008Z"
								fill="#34A853"
							/>
							<path
								d="M4.50188 11.9167C4.05079 10.6747 4.05079 9.32922 4.50188 8.08719V5.51141H1.18694C-0.196821 8.24031 -0.196821 11.7636 1.18694 14.4925L4.50188 11.9167Z"
								fill="#FBBC04"
							/>
							<path
								d="M10.2002 3.95781C11.6488 3.93594 13.0469 4.47187 14.1001 5.45781L16.9328 2.625C15.1825 0.990937 12.7306 0.08125 10.2002 0.104375C6.34175 0.104375 2.78164 2.42969 1.18359 5.51141L4.49852 8.08719C5.27545 5.71906 7.53775 3.95781 10.2002 3.95781Z"
								fill="#EA4335"
							/>
						</svg>
						{isLoading ? "Memuat..." : "Lanjutkan dengan Google"}
					</Button>
				</div>
			</DialogContent>
		</Dialog>
	);
}
