import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { trpc, useUpdateUser } from "@/lib/trpc";
import { getUserById } from "@/lib/trpc/routers/user/server";

export const Route = createFileRoute("/dashboard/$id")({
	loader: async ({ params, context }) => {
		await context.queryClient.ensureQueryData({
			queryKey: [["user", "getById"], { input: params.id }],
			queryFn: () => getUserById({ data: params.id }),
		});
	},
	component: UserProfile,
});

function UserProfile() {
	const { id } = Route.useParams();
	const { data: user } = trpc.user.getById.useQuery(id);
	const updateMutation = useUpdateUser();
	const [name, setName] = useState("");

	if (!user) {
		return <div>User not found</div>;
	}

	const handleUpdate = () => {
		if (!name.trim()) return;
		updateMutation.mutate({ name });
		setName("");
	};

	return (
		<div>
			<div className="mb-6 rounded bg-gray-100 p-4">
				<h2 className="mb-2 font-semibold text-lg">User Profile (ID: {id})</h2>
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
