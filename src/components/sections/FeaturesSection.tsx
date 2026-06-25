import { WalletCards, Calculator, ShieldCheck } from "lucide-react"
import { motion } from "motion/react"

const features = [
  {
    icon: WalletCards,
    title: "Capacidad real de pago",
    description:
      "Analiza ingresos, gastos, deudas y liquidez para definir un presupuesto automotriz seguro y personalizado.",
    gradient: "from-blue-600 to-blue-700",
    bgLight: "bg-blue-50",
    textLight: "text-blue-600",
  },
  {
    icon: Calculator,
    title: "Simulación inteligente",
    description:
      "Compara pie, plazo, tasa y cuota mensual para entender el impacto real del financiamiento en tus finanzas.",
    gradient: "from-indigo-600 to-indigo-700",
    bgLight: "bg-indigo-50",
    textLight: "text-indigo-600",
  },
  {
    icon: ShieldCheck,
    title: "Riesgo financiero",
    description:
      "Clasifica cada alternativa como saludable, precaución o no recomendable según tu realidad económica.",
    gradient: "from-emerald-600 to-emerald-700",
    bgLight: "bg-emerald-50",
    textLight: "text-emerald-600",
  },
]

const ease = [0.25, 0.1, 0.25, 1] as const

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease },
  },
}

export function FeaturesSection() {
  return (
    <section id="beneficios" className="relative z-10 mx-auto max-w-7xl px-6 pb-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="mb-12 text-center"
      >
        <span className="inline-block rounded-full bg-blue-50 px-4 py-1.5 text-xs font-bold tracking-[0.2em] uppercase text-blue-700 ring-1 ring-blue-200/50">
          Beneficios
        </span>
        <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
          Decisiones financieras más{" "}
          <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            inteligentes
          </span>
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-slate-500 leading-7">
          Herramientas diseñadas para que tomes el control de tu compra automotriz
          con total transparencia.
        </p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="grid gap-5 md:grid-cols-3"
      >
        {features.map((feature) => {
          const Icon = feature.icon

          return (
            <motion.article
              key={feature.title}
              variants={cardVariants}
              className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white/60 p-7 shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-xl hover:shadow-slate-900/5"
            >
              <div className={`mb-6 flex h-12 w-12 items-center justify-center rounded-xl ${feature.bgLight} transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg`}>
                <Icon size={22} className={feature.textLight} />
              </div>

              <h3 className="text-lg font-extrabold tracking-tight text-slate-900">
                {feature.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-500">
                {feature.description}
              </p>

              <div className={`mt-6 h-1 w-12 rounded-full bg-gradient-to-r ${feature.gradient} opacity-0 transition-all duration-300 group-hover:w-full group-hover:opacity-100`} />
            </motion.article>
          )
        })}
      </motion.div>
    </section>
  )
}
