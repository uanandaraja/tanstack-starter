import { Slot } from "@radix-ui/react-slot";
import * as React from "react";

import { cn } from "@/lib/utils";

const BASE_CLASSES =
	"inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50";

const VARIANT_CLASSES = {
	default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
	destructive:
		"bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
	outline:
		"border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
	secondary:
		"bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
	ghost: "hover:bg-accent hover:text-accent-foreground",
	link: "text-primary underline-offset-4 hover:underline",
} as const;

const SIZE_CLASSES = {
	default: "h-9 px-4 py-2",
	sm: "h-8 px-3 text-xs",
	lg: "h-10 px-8",
	icon: "size-9",
} as const;

type ButtonVariant = keyof typeof VARIANT_CLASSES;
type ButtonSize = keyof typeof SIZE_CLASSES;

export interface ButtonProps
	extends React.ButtonHTMLAttributes<HTMLButtonElement> {
	variant?: ButtonVariant;
	size?: ButtonSize;
	asChild?: boolean;
}

interface ButtonVariantsOptions {
	className?: string;
	variant?: ButtonVariant;
	size?: ButtonSize;
}

export function buttonVariants({
	className,
	variant = "default",
	size = "default",
}: ButtonVariantsOptions = {}): string {
	return cn(
		BASE_CLASSES,
		VARIANT_CLASSES[variant],
		SIZE_CLASSES[size],
		className,
	);
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
	(
		{
			variant = "default",
			size = "default",
			asChild = false,
			className,
			type,
			...rest
		},
		forwardedRef,
	) => {
		const Component = asChild ? Slot : "button";
		const classNames = buttonVariants({ variant, size, className });
		if (asChild) {
			return <Component className={classNames} ref={forwardedRef} {...rest} />;
		}
		return (
			<Component
				className={classNames}
				type={type ?? "button"}
				ref={forwardedRef}
				{...rest}
			/>
		);
	},
);

Button.displayName = "Button";

export type { ButtonVariant, ButtonSize };
