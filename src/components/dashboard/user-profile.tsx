import { useRouter } from "@tanstack/react-router";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from "@/components/ui/popover";
import { signOut } from "@/lib/auth-client";
import { useCurrentUser } from "@/lib/trpc";

export function UserProfile() {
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

	if (isLoading) {
		return (
			<div className="flex items-center gap-3">
				<div className="size-10 animate-pulse rounded-full bg-muted" />
				<div className="space-y-1">
					<div className="h-4 w-24 animate-pulse rounded bg-muted" />
					<div className="h-3 w-32 animate-pulse rounded bg-muted" />
				</div>
			</div>
		);
	}

	return (
		<Popover>
			<PopoverTrigger asChild>
				<Button
					variant="ghost"
					className="flex h-auto items-center justify-start gap-3 p-2 hover:bg-accent"
				>
					<Avatar className="size-10">
						{user?.image && <AvatarImage src={user.image} alt={user.name} />}
						<AvatarFallback>{getInitials(user?.name)}</AvatarFallback>
					</Avatar>
					<div className="text-left">
						<p className="font-medium">{user?.name || "User"}</p>
						<p className="text-muted-foreground text-sm">{user?.email}</p>
					</div>
				</Button>
			</PopoverTrigger>
			<PopoverContent className="w-56 p-2" align="end">
				<div className="space-y-2">
					<div className="px-2 py-1.5 text-muted-foreground text-sm">
						Signed in as {user?.email}
					</div>
					<Button
						variant="destructive"
						onClick={handleSignOut}
						className="w-full justify-start"
					>
						Sign Out
					</Button>
				</div>
			</PopoverContent>
		</Popover>
	);
}
