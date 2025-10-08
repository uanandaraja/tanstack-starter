import { createFileRoute } from "@tanstack/react-router";
import { useCurrentUser } from "@/lib/trpc";

export const Route = createFileRoute("/dashboard/")({
	component: DashboardOverview,
});

function DashboardOverview() {
	const { data: user, isLoading } = useCurrentUser();

	if (isLoading) {
		return <div>Loading...</div>;
	}

	if (!user) {
		return <div>Please log in to view this page.</div>;
	}

	return (
		<div className="rounded bg-gray-100 p-4">
			<h2 className="mb-2 font-semibold text-lg">Your Profile</h2>
			<p>
				<strong>Name:</strong> {user.name}
			</p>
			<p>
				<strong>Email:</strong> {user.email}
			</p>
		</div>
	);
}
