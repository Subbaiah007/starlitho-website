import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-semibold transition-colors cursor-pointer disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c6922c]",
  {
    variants: {
      variant: {
        default: "bg-[#111318] text-white hover:bg-[#232730] shadow-xs",
        accent:
          "bg-[#c6922c] text-[#0d0f13] hover:bg-[#b07f20] font-bold shadow-xs",
        secondary:
          "bg-[#f3efe6] text-[#111318] hover:bg-[#e8e1d2] border border-[#dfd7c5]",
        outline:
          "border border-[#d6cfc0] bg-white text-[#111318] hover:bg-[#faf8f3]",
        ghost: "text-[#111318] hover:bg-[#f3efe6]",
        destructive: "bg-[#b91c1c] text-white hover:bg-[#991b1b]",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 px-3 text-xs",
        lg: "h-12 px-6 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export function Button({ className, variant, size, type = "button", ...props }) {
  return (
    <button
      type={type}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}
