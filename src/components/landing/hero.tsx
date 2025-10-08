import { useNavigate } from "@tanstack/react-router";
import { useSession } from "@/lib/auth-client";

export function Hero() {
	const navigate = useNavigate();
	const { data: session } = useSession();

	const handleLoginClick = () => {
		if (session) {
			navigate({ to: "/dashboard" });
		} else {
			navigate({ to: "/auth" });
		}
	};

	return (
		<main className="flex min-h-screen items-center justify-center bg-background p-8">
			<div className="w-full max-w-md">
				<div className="border border-stroke bg-secondary p-12 text-center">
					<h1 className="mb-8 font-semibold text-2xl text-foreground">
						Tanstack Start Starter Pack
					</h1>

					<p className="mb-8 text-foreground text-sm">
						This is my starter pack for Tanstack Start
					</p>
					<ul className="mb-8 text-foreground text-sm">
						<li>TypeScript</li>
						<li>Tanstack Start</li>
						<li>TailwindCSS</li>
						<li>shadcn/ui</li>
						<li>Better-Auth</li>
						<li>Drizzle</li>
						<li>Tanstack Query</li>
					</ul>

					<button
						type="button"
						onClick={handleLoginClick}
						className="h-12 w-full rounded-md bg-primary px-4 py-2 font-semibold text-base text-primary-foreground transition-colors hover:bg-primary/90"
					>
						Login
					</button>
				</div>
			</div>
		</main>
	);
}
