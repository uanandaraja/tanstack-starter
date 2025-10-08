import { createFileRoute, Link, Outlet } from "@tanstack/react-router";
import { useCurrentUser } from "@/lib/trpc";

export const Route = createFileRoute("/dashboard")({
	component: DashboardLayout,
});

function DashboardLayout() {
	const { data: user } = useCurrentUser();

	return (
		<div className="p-8">
			<h1 className="mb-6 font-bold text-2xl">Dashboard</h1>

			<div className="mb-6 flex gap-4">
				<Link
					to="/dashboard"
					className="rounded bg-gray-200 px-4 py-2 hover:bg-gray-300"
					activeProps={{
						className: "font-bold text-black",
					}}
					inactiveProps={{
						className: "text-gray-600",
					}}
					activeOptions={{ exact: true }}
				>
					Overview
				</Link>
				{user && (
					<Link
						to="/dashboard/$id"
						params={{ id: user.id }}
						className="rounded bg-gray-200 px-4 py-2 hover:bg-gray-300"
						activeProps={{
							className: "font-bold text-black",
						}}
						inactiveProps={{
							className: "text-gray-600",
						}}
					>
						User Profile
					</Link>
				)}
			</div>

			<Outlet />
		</div>
	);
}
