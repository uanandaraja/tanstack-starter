import { createFileRoute } from "@tanstack/react-router";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const Route = createFileRoute("/dashboard/")({
	component: DashboardOverview,
});

function DashboardOverview() {
	const { user } = Route.useRouteContext();

	return (
		<Card>
			<CardHeader>
				<CardTitle>Your Profile</CardTitle>
			</CardHeader>
			<CardContent className="space-y-2">
				<p>
					<strong>Name:</strong> {user.name}
				</p>
				<p>
					<strong>Email:</strong> {user.email}
				</p>
			</CardContent>
		</Card>
	);
}
