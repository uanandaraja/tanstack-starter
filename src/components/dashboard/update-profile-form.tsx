import { useForm } from "@tanstack/react-form";
import { toast } from "sonner";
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
import { useUpdateUser } from "@/lib/trpc";

const nameSchema = z
	.string()
	.min(2, "Name must be at least 2 characters")
	.max(50, "Name must be less than 50 characters")
	.regex(/^[a-zA-Z\s]+$/, "Name can only contain letters and spaces");

export function UpdateProfileForm() {
	const updateMutation = useUpdateUser();

	const form = useForm({
		defaultValues: {
			name: "",
		},
		onSubmit: async ({ value }) => {
			await updateMutation.mutateAsync({ name: value.name });
			form.reset();
			toast.success("Profile updated successfully", { duration: 2000 });
		},
	});

	return (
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
	);
}
