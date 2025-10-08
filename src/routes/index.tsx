import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Landing } from "@/components/landing";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";

export const Route = createFileRoute("/")({
	component: LandingPage,
	validateSearch: (search: Record<string, unknown>) => {
		return {
			error: (search.error as string) || undefined,
		};
	},
});

function LandingPage() {
	const { error } = Route.useSearch();
	const navigate = useNavigate();
	const [open, setOpen] = useState(false);

	useEffect(() => {
		if (error === "non-admin") {
			setOpen(true);
		}
	}, [error]);

	const handleClose = () => {
		setOpen(false);
		navigate({ to: "/", search: { error: undefined } });
	};

	return (
		<>
			<Landing />
			<Dialog open={open} onOpenChange={handleClose}>
				<DialogContent>
					<DialogHeader>
						<DialogTitle>Kamu bukan Mimin!</DialogTitle>
						<DialogDescription>Hubungi pihak terkait</DialogDescription>
					</DialogHeader>
				</DialogContent>
			</Dialog>
		</>
	);
}
