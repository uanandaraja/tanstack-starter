import { useRouter } from "@tanstack/react-router";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { signOut } from "@/lib/auth-client";
import { useCurrentUser } from "@/lib/trpc";

export function DashboardHeader() {
	const router = useRouter();
	const { data: user, isLoading } = useCurrentUser();

	const handleSignOut = async () => {
		await signOut();
		router.navigate({ to: "/" });
	};

	const getInitials = (name?: string) => {
		if (!name) return "?";
		return name
			.split(" ")
			.map((n) => n[0])
			.join("")
			.toUpperCase()
			.slice(0, 2);
	};

	return (
		<div className="mb-6 flex items-center justify-between">
			<div className="flex items-center gap-4">
				<Avatar className="size-10">
					{user?.image && <AvatarImage src={user.image} alt={user.name} />}
					<AvatarFallback>{getInitials(user?.name)}</AvatarFallback>
				</Avatar>
				<div>
					<h1 className="font-bold text-2xl">Dashboard</h1>
					{!isLoading && user && (
						<p className="text-muted-foreground text-sm">{user.email}</p>
					)}
				</div>
			</div>
			<Button variant="destructive" onClick={handleSignOut}>
				Sign Out
			</Button>
		</div>
	);
}
