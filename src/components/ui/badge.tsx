import * as React from "react"
import { cn } from "@/lib/utils" // adjust if needed

// ✅ Define allowed variants
const badgeVariants = {
  default: "bg-slate-600 text-white",
  secondary: "bg-slate-700 text-slate-300 hover:bg-slate-600 text-xs",
  // Add more variants as needed
}

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: keyof typeof badgeVariants
}

const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
  ({ className, variant = "default", ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn("inline-flex items-center px-3 py-1 rounded-full text-sm font-medium", badgeVariants[variant], className)}
        {...props}
      />
    )
  }
)

Badge.displayName = "Badge"

export { Badge }
