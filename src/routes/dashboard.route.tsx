import {
	createFileRoute,
	Link,
	Outlet,
	redirect,
	useRouter,
} from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { Button } from "@/components/ui/button";
import { auth } from "@/lib/auth";
import { signOut } from "@/lib/auth-client";

const getSessionFn = createServerFn({ method: "GET" }).handler(async () => {
	const request = getRequest();
	const session = await auth.api.getSession({
		headers: request.headers,
	});
	return session;
});

export const Route = createFileRoute("/dashboard")({
	beforeLoad: async () => {
		const session = await getSessionFn();
		if (!session) {
			throw redirect({ to: "/" });
		}
		return { user: session.user };
	},
	component: DashboardLayout,
});

function DashboardLayout() {
	const { user } = Route.useRouteContext();
	const router = useRouter();

	const handleSignOut = async () => {
		await signOut();
		router.navigate({ to: "/" });
	};

	return (
		<div className="p-8">
			<div className="mb-6 flex items-center justify-between">
				<h1 className="font-bold text-2xl">Dashboard</h1>
				<Button variant="destructive" onClick={handleSignOut}>
					Sign Out
				</Button>
			</div>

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
