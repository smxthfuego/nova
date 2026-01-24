
// Simple utility for class names without external dependencies
// This replaces clsx and tailwind-merge to avoid missing dependency errors
export function cn(...inputs: (string | undefined | null | false)[]) {
    return inputs.filter(Boolean).join(" ");
}
