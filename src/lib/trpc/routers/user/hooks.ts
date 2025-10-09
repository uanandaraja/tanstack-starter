import { trpc } from "../../client";
import { userKeys } from "./keys";

export function useCurrentUser() {
	return trpc.user.me.useQuery();
}

export function useUpdateUser() {
	const utils = trpc.useUtils();

	return trpc.user.update.useMutation({
		onSuccess: () => {
			utils.user.invalidate();
		},
	});
}

// Export query keys for use in loaders
export { userKeys };
