import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useCurrentUser, useUpdateUser } from "@/lib/trpc";

export const Route = createFileRoute("/dashboard")({
	component: RouteComponent,
});

function RouteComponent() {
	const { data: user, isLoading } = useCurrentUser();
	const updateMutation = useUpdateUser();
	const [name, setName] = useState("");

	if (isLoading) {
		return <div className="p-8">Loading...</div>;
	}

	if (!user) {
		return <div className="p-8">Please log in to view this page.</div>;
	}

	const handleUpdate = async () => {
		if (!name.trim()) return;
		updateMutation.mutate({ name });
		setName("");
	};

	return (
		<div className="p-8">
			<h1 className="mb-4 font-bold text-2xl">Dashboard</h1>
			<div className="mb-6 rounded bg-gray-100 p-4">
				<h2 className="mb-2 font-semibold text-lg">Your Profile</h2>
				<p>
					<strong>Name:</strong> {user.name}
				</p>
				<p>
					<strong>Email:</strong> {user.email}
				</p>
			</div>

			<div className="rounded border p-4">
				<h3 className="mb-3 font-semibold text-lg">Update Your Name</h3>
				<div className="flex gap-2">
					<input
						type="text"
						value={name}
						onChange={(e) => setName(e.target.value)}
						placeholder="Enter new name"
						className="flex-1 rounded border px-3 py-2"
					/>
					<button
						type="button"
						onClick={handleUpdate}
						disabled={updateMutation.isPending}
						className="rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600 disabled:opacity-50"
					>
						{updateMutation.isPending ? "Updating..." : "Update"}
					</button>
				</div>
			</div>
		</div>
	);
}
