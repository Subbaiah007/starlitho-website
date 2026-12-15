import { cn } from "@/lib/utils";

export function Input({ className, type = "text", ...props }) {
  return (
    <input
      type={type}
      className={cn(
        "flex h-10 w-full rounded-md border border-[#d5cfc4] bg-white px-3 py-2 text-sm text-[#141923] placeholder:text-[#6c7482] focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#0f3d66] disabled:cursor-not-allowed disabled:bg-[#f1ede5] disabled:opacity-60",
        className
      )}
      {...props}
    />
  );
}
