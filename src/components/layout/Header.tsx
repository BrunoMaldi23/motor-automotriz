import { Car, LogIn } from "lucide-react"
import { Button } from "../ui/Button"

const navLinks = [
  { label: "Beneficios", href: "#beneficios" },
  { label: "Dashboard", href: "#dashboard" },
  { label: "Seguridad", href: "#seguridad" },
]

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/60 bg-white/70 backdrop-blur-xl supports-[backdrop-filter]:bg-white/60">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-600/20">
            <Car size={18} />
          </div>
          <div>
            <span className="text-sm font-extrabold tracking-tight text-slate-900">
              AutoFinance AI
            </span>
            <span className="ml-2 text-[11px] font-medium text-slate-400">
              Motor financiero
            </span>
          </div>
        </div>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative text-sm font-semibold text-slate-500 transition-colors hover:text-slate-900 after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:rounded-full after:bg-blue-600 after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <Button variant="secondary" size="sm" iconLeft={LogIn}>
          Entrar
        </Button>
      </div>
    </header>
  )
}
