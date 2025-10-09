import {
	createFileRoute,
	Link,
	Outlet,
	redirect,
	useLocation,
	useRouter,
} from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { signOut } from "@/lib/auth-client";

export const Route = createFileRoute("/dashboard")({
	beforeLoad: async ({ context }) => {
		const session = context.session;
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
	const location = useLocation();

	// Determine active tab based on current route
	const activeTab = location.pathname === "/dashboard" ? "overview" : "profile";

	const handleSignOut = async () => {
		await signOut();
		router.navigate({ to: "/" });
	};

	return (
		<div className="w-full px-4 py-8 sm:px-6 lg:px-8">
			<div className="mx-auto max-w-4xl">
				<div className="mb-6 flex items-center justify-between">
					<h1 className="font-bold text-2xl">Dashboard</h1>
					<Button variant="destructive" onClick={handleSignOut}>
						Sign Out
					</Button>
				</div>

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
