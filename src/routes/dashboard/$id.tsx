import { createFileRoute, redirect, useRouter } from "@tanstack/react-router";
import { useId, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { useUpdateUser } from "@/lib/trpc";

export const Route = createFileRoute("/dashboard/$id")({
	component: UserProfile,
});

function UserProfile() {
	const { id } = Route.useParams();
	const { user } = Route.useRouteContext();
	const router = useRouter();
	const updateMutation = useUpdateUser();
	const [name, setName] = useState("");
	const nameInputId = useId();

	const handleUpdate = () => {
		if (!name.trim()) return;
		updateMutation.mutate(
			{ name },
			{
				onSuccess: () => {
					router.invalidate({
						filter: (match) => match.routeId === "/dashboard",
					});
					setName("");
				},
			},
		);
	};

	if (!user) {
		throw redirect({ to: "/auth" });
	}

	return (
		<div className="space-y-6">
			<Card>
				<CardHeader>
					<CardTitle>User Profile (ID: {id})</CardTitle>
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

			<Card>
				<CardHeader>
					<CardTitle>Update Your Name</CardTitle>
				</CardHeader>
				<CardContent>
					<div className="space-y-4">
						<div className="space-y-2">
							<Label htmlFor={nameInputId}>New Name</Label>
							<input
								id={nameInputId}
								type="text"
								value={name}
								onChange={(e) => setName(e.target.value)}
								placeholder="Enter new name"
								className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:font-medium file:text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
							/>
						</div>
						<Button
							type="button"
							onClick={handleUpdate}
							disabled={updateMutation.isPending}
						>
							{updateMutation.isPending ? "Updating..." : "Update"}
						</Button>
					</div>
				</CardContent>
			</Card>
		</div>
	);
}
