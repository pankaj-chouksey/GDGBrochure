import { cn } from "@/lib/utils";

interface BrandMarkProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

/**
 * Placeholder geometric mark inspired by developer brackets.
 * Replace with the official chapter logo asset placed in /public/logos/ when ready.
 */
export function BrandMark({ className, size = "md" }: BrandMarkProps) {
  const dimensions =
    size === "sm" ? "h-8 w-10" : size === "lg" ? "h-12 w-16" : "h-9 w-12";

  return (
    <svg
      viewBox="0 0 64 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn(dimensions, "shrink-0", className)}
    >
      {/* Left bracket: Red & Blue */}
      <path
        d="M24 8L10 20"
        stroke="#EA4335"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path
        d="M10 20L24 32"
        stroke="#4285F4"
        strokeWidth="7"
        strokeLinecap="round"
      />
      {/* Right bracket: Green & Yellow */}
      <path
        d="M40 8L54 20"
        stroke="#34A853"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path
        d="M54 20L40 32"
        stroke="#FBBC05"
        strokeWidth="7"
        strokeLinecap="round"
      />
    </svg>
  );
}
