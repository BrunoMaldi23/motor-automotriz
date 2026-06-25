import type { LucideIcon } from "lucide-react"
import { cn } from "../../lib/utils"

const variants = {
  default: "bg-slate-100 text-slate-700 border-slate-200",
  primary: "bg-blue-50 text-blue-700 border-blue-200",
  success: "bg-emerald-50 text-emerald-700 border-emerald-200",
  premium: "bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 border-blue-200/50",
} as const

interface BadgeProps {
  variant?: keyof typeof variants
  icon?: LucideIcon
  children: React.ReactNode
  className?: string
}

export function Badge({ variant = "default", icon: Icon, children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold",
        variants[variant],
        className,
      )}
    >
      {Icon && <Icon size={13} />}
      {children}
    </span>
  )
}
