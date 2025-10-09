import {
	createFileRoute,
	Link,
	Outlet,
	redirect,
	useLocation,
} from "@tanstack/react-router";
import { DashboardHeader } from "@/components/dashboard";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useCurrentUser, userKeys } from "@/lib/trpc";
import { getCurrentUser } from "@/lib/trpc/routers/user/server";

export const Route = createFileRoute("/dashboard")({
	loader: async ({ context }) => {
		const session = context.session;
		if (!session) {
			throw redirect({ to: "/" });
		}

		await context.queryClient.ensureQueryData({
			queryKey: userKeys.me,
			queryFn: () => getCurrentUser(),
		});
	},
	component: DashboardLayout,
});

function DashboardLayout() {
	const { data: user } = useCurrentUser();
	const location = useLocation();

	const activeTab = location.pathname === "/dashboard" ? "overview" : "profile";

	return (
		<div className="w-full px-4 py-8 sm:px-6 lg:px-8">
			<div className="mx-auto max-w-4xl">
				<DashboardHeader />

				<Tabs value={activeTab} className="mb-6">
					<TabsList>
						<Link to="/dashboard" activeOptions={{ exact: true }}>
							<TabsTrigger value="overview" asChild>
								<span>Overview</span>
							</TabsTrigger>
						</Link>
						{user && (
							<Link to="/dashboard/$id" params={{ id: user.id }}>
								<TabsTrigger value="profile" asChild>
									<span>User Profile</span>
								</TabsTrigger>
							</Link>
						)}
					</TabsList>
				</Tabs>

				<Outlet />
			</div>
		</div>
	);
}
