import { createFileRoute } from "@tanstack/react-router";
import { UpdateProfileForm, UserInfoCard } from "@/components/dashboard";
import { useCurrentUser } from "@/lib/trpc";

export const Route = createFileRoute("/dashboard/$id")({
	component: UserProfile,
});

function UserProfile() {
	const { id } = Route.useParams();
	const { data: user } = useCurrentUser();

	if (!user) {
		return null;
	}

	return (
		<div className="space-y-6">
			<UserInfoCard id={id} name={user.name} email={user.email} />
			<UpdateProfileForm />
		</div>
	);
}
