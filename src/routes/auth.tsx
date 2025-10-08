import { createFileRoute } from "@tanstack/react-router";
import { Auth } from "@/components/auth";

export const Route = createFileRoute("/auth")({
	component: AuthPage,
});

function AuthPage() {
	return <Auth />;
}
