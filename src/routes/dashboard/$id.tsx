import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useId, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Item } from "@/components/ui/item";
import { Label } from "@/components/ui/label";
import { useCurrentUser, useUpdateUser } from "@/lib/trpc";

export const Route = createFileRoute("/dashboard/$id")({
	component: UserProfile,
});

function UserProfile() {
	const { id } = Route.useParams();
	const { data: user } = useCurrentUser();
	const router = useRouter();
	const updateMutation = useUpdateUser();
	const [name, setName] = useState("");
	const nameInputId = useId();

	const handleUpdate = (e: React.FormEvent) => {
		e.preventDefault();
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
		return null;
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
					<Item variant="outline">
						<form onSubmit={handleUpdate} className="space-y-3 p-4">
							<div className="space-y-2">
								<Label htmlFor={nameInputId}>New Name</Label>
								<Input
									id={nameInputId}
									type="text"
									value={name}
									onChange={(e) => setName(e.target.value)}
									placeholder="Enter new name"
								/>
							</div>
							<Button type="submit" disabled={updateMutation.isPending}>
								{updateMutation.isPending ? "Updating..." : "Update"}
							</Button>
						</form>
					</Item>
				</CardContent>
			</Card>
		</div>
	);
}
