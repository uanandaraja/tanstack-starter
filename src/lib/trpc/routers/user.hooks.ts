import { trpc } from "../client";

export function useCurrentUser() {
	return trpc.user.me.useQuery();
}

export function useUpdateUser() {
	const utils = trpc.useUtils();

	return trpc.user.update.useMutation({
		onSuccess: () => {
			utils.user.me.invalidate();
		},
	});
}

