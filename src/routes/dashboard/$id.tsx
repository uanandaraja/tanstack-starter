import { useForm } from "@tanstack/react-form";
import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
	Field,
	FieldContent,
	FieldDescription,
	FieldError,
	FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useCurrentUser, useUpdateUser } from "@/lib/trpc";

export const Route = createFileRoute("/dashboard/$id")({
	component: UserProfile,
});

const nameSchema = z
	.string()
	.min(2, "Name must be at least 2 characters")
	.max(50, "Name must be less than 50 characters")
	.regex(/^[a-zA-Z\s]+$/, "Name can only contain letters and spaces");

function UserProfile() {
	const { id } = Route.useParams();
	const { data: user } = useCurrentUser();
	const updateMutation = useUpdateUser();

	const form = useForm({
		defaultValues: {
			name: "",
		},
		onSubmit: async ({ value }) => {
			await updateMutation.mutateAsync({ name: value.name });
			form.reset();
		},
	});

	if (!user) {
		return null;
	}

	return (
		<div className="mx-auto max-w-3xl space-y-6">
			<Card>
				<CardHeader>
					<CardTitle>User Profile (ID: {id})</CardTitle>
				</CardHeader>
				<CardContent className="space-y-2">
					<div className="grid gap-1">
						<span className="font-medium text-sm">Name</span>
						<span className="text-muted-foreground">{user.name}</span>
					</div>
					<div className="grid gap-1">
						<span className="font-medium text-sm">Email</span>
						<span className="text-muted-foreground">{user.email}</span>
					</div>
				</CardContent>
			</Card>

			<Card>
				<CardHeader>
					<CardTitle>Update Profile</CardTitle>
				</CardHeader>
				<CardContent>
					<form
						onSubmit={(e) => {
							e.preventDefault();
							e.stopPropagation();
							form.handleSubmit();
						}}
						className="space-y-6"
					>
						<form.Field
							name="name"
							validators={{
								onChange: ({ value }) => {
									const result = nameSchema.safeParse(value);
									if (!result.success) {
										return result.error.issues[0]?.message;
									}
									return undefined;
								},
							}}
						>
							{(field) => (
								<Field data-invalid={field.state.meta.errors.length > 0}>
									<FieldLabel htmlFor={field.name}>Name</FieldLabel>
									<FieldContent>
										<Input
											id={field.name}
											name={field.name}
											value={field.state.value}
											onBlur={field.handleBlur}
											onChange={(e) => field.handleChange(e.target.value)}
											placeholder="Enter your full name"
											aria-invalid={field.state.meta.errors.length > 0}
										/>
										<FieldDescription>
											Your display name (2-50 characters, letters only)
										</FieldDescription>
										<FieldError
											errors={field.state.meta.errors.map((error) => ({
												message: error,
											}))}
										/>
									</FieldContent>
								</Field>
							)}
						</form.Field>

						<form.Subscribe
							selector={(state) => [state.canSubmit, state.isSubmitting]}
						>
							{([canSubmit, isSubmitting]) => (
								<div className="flex items-center gap-3 pt-2">
									<Button
										type="submit"
										disabled={!canSubmit || isSubmitting}
										className="min-w-32"
									>
										{isSubmitting ? "Updating..." : "Update Profile"}
									</Button>
									<Button
										type="button"
										variant="outline"
										onClick={() => form.reset()}
										disabled={isSubmitting}
									>
										Reset
									</Button>
								</div>
							)}
						</form.Subscribe>
					</form>
				</CardContent>
			</Card>
		</div>
	);
}
