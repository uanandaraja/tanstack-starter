import { createFileRoute } from "@tanstack/react-router";
import { Item, ItemContent, ItemHeader, ItemTitle } from "@/components/ui/item";
import { useCurrentUser } from "@/lib/trpc";

export const Route = createFileRoute("/dashboard/")({
	component: DashboardOverview,
});

function DashboardOverview() {
	const { data: user } = useCurrentUser();

	return (
		<Item variant="outline">
			<ItemHeader>
				<ItemTitle>Your Profile</ItemTitle>
			</ItemHeader>
			<ItemContent className="space-y-2">
				<p>
					<strong>Name:</strong> {user?.name}
				</p>
				<p>
					<strong>Email:</strong> {user?.email}
				</p>
			</ItemContent>
		</Item>
	);
}
