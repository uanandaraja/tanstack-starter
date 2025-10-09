import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface UserInfoCardProps {
	id: string;
	name: string;
	email: string;
}

export function UserInfoCard({ id, name, email }: UserInfoCardProps) {
	return (
		<Card>
			<CardHeader>
				<CardTitle>User Profile (ID: {id})</CardTitle>
			</CardHeader>
			<CardContent className="space-y-2">
				<div className="grid gap-1">
					<span className="font-medium text-sm">Name</span>
					<span className="text-muted-foreground">{name}</span>
				</div>
				<div className="grid gap-1">
					<span className="font-medium text-sm">Email</span>
					<span className="text-muted-foreground">{email}</span>
				</div>
			</CardContent>
		</Card>
	);
}
