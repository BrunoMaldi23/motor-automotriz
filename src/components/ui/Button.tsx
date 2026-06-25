import { type ComponentPropsWithoutRef, forwardRef } from "react"
import { motion } from "motion/react"
import type { LucideIcon } from "lucide-react"
import { cn } from "../../lib/utils"

const variants = {
  primary:
    "bg-blue-600 text-white shadow-lg shadow-blue-600/20 hover:shadow-blue-600/30 hover:bg-blue-700",
  secondary:
    "border border-slate-200 bg-white/80 text-slate-700 shadow-sm backdrop-blur hover:bg-white hover:border-slate-300",
  ghost:
    "text-slate-600 hover:text-slate-950 hover:bg-slate-100",
  gradient:
    "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-600/20 hover:shadow-blue-600/30",
} as const

const sizes = {
  sm: "px-4 py-2 text-sm gap-1.5 rounded-xl",
  md: "px-5 py-3 text-sm gap-2 rounded-2xl",
  lg: "px-6 py-4 text-base gap-2.5 rounded-2xl",
} as const

type ButtonProps = Omit<ComponentPropsWithoutRef<typeof motion.button>, "children"> & {
  variant?: keyof typeof variants
  size?: keyof typeof sizes
  iconLeft?: LucideIcon
  iconRight?: LucideIcon
  children?: React.ReactNode
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      iconLeft: IconLeft,
      iconRight: IconRight,
      className,
      children,
      ...props
    },
    ref,
  ) => (
    <motion.button
      ref={ref}
      whileHover={{ scale: 1.02, y: -1 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        "group inline-flex items-center justify-center font-bold transition-colors duration-200",
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    >
      {IconLeft && <IconLeft size={size === "sm" ? 15 : size === "lg" ? 19 : 17} />}
      {children}
      {IconRight && (
        <IconRight
          size={size === "sm" ? 15 : size === "lg" ? 19 : 17}
          className="transition-transform duration-200 group-hover:translate-x-0.5"
        />
      )}
    </motion.button>
  ),
)

Button.displayName = "Button"
