type ClassValue =
	| string
	| number
	| boolean
	| null
	| undefined
	| ClassValue[]
	| { [key: string]: boolean | null | undefined };

function flatten(values: ClassValue[]): (string | number)[] {
	const result: (string | number)[] = [];
	for (const value of values) {
		if (!value) {
			continue;
		}
		if (typeof value === "string" || typeof value === "number") {
			result.push(value);
		} else if (Array.isArray(value)) {
			result.push(...flatten(value));
		} else {
			for (const key of Object.keys(value)) {
				if (value[key]) {
					result.push(key);
				}
			}
		}
	}
	return result;
}

export function cn(...inputs: ClassValue[]): string {
	return flatten(inputs)
		.map((item) => item.toString())
		.join(" ");
}
