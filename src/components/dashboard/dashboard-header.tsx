import { UserProfile } from "./user-profile";

export function DashboardHeader() {
	return (
		<div className="mb-6 flex items-center justify-between">
			<div>
				<h1 className="font-bold text-2xl">Dashboard</h1>
			</div>
			<UserProfile />
		</div>
	);
}
