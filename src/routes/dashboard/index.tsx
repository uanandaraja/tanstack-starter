import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/dashboard/")({
	component: DashboardOverview,
});

function DashboardOverview() {
	const { user } = Route.useRouteContext();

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
