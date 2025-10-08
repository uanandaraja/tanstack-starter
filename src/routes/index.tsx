import { createFileRoute } from "@tanstack/react-router";
import { Landing } from "@/components/landing";

export const Route = createFileRoute("/")({
	component: LandingPage,
	validateSearch: (search: Record<string, unknown>) => {
		return {
			error: (search.error as string) || undefined,
		};
	},
});

function LandingPage() {
	return <Landing />;
}
