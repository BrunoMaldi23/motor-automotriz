import { ChartNoAxesCombined } from "lucide-react"
import { motion } from "motion/react"
import { Button } from "../ui/Button"

export function CTASection() {
  return (
    <section className="relative z-10 border-t border-slate-200/60 bg-white/50 px-6 py-16">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(37,99,235,0.04),transparent_50%),radial-gradient(ellipse_at_bottom_left,rgba(99,102,241,0.04),transparent_50%)]" />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left"
      >
        <div>
          <span className="text-xs font-bold tracking-[0.25em] uppercase text-blue-600">
            Próximo paso
          </span>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-900">
            Construiremos el diagnóstico
            <br />
            financiero paso a paso.
          </h2>
        </div>
        <Button variant="gradient" size="lg" iconRight={ChartNoAxesCombined}>
          Comenzar ahora
        </Button>
      </motion.div>
    </section>
  )
}
