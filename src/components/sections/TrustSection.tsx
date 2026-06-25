import { motion } from "motion/react"

const stats = [
  { value: "3", suffix: "pasos", label: "diagnóstico completo" },
  { value: "15+", suffix: "", label: "variables analizadas" },
  { value: "100%", suffix: "", label: "sin sesgo comercial" },
]

export function TrustSection() {
  return (
    <section id="seguridad" className="relative z-10 mx-auto max-w-7xl px-6 pb-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="overflow-hidden rounded-2xl border border-slate-200/70 bg-white/60 shadow-sm backdrop-blur"
      >
        <div className="grid items-center gap-10 p-8 md:grid-cols-[0.9fr_1.1fr] md:p-10">
          <div>
            <span className="inline-block rounded-full bg-slate-100 px-4 py-1.5 text-xs font-bold tracking-[0.2em] uppercase text-slate-700 ring-1 ring-slate-200/50">
              Enfoque responsable
            </span>
            <h2 className="mt-4 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">
              No buscamos que compres{" "}
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                más caro
              </span>
              . <br />
              Buscamos que compras{" "}
              <span className="bg-gradient-to-r from-emerald-500 to-emerald-600 bg-clip-text text-transparent">
                mejor
              </span>
              .
            </h2>
          </div>

          <div className="text-pretty text-base leading-7 text-slate-500">
            <p>
              El sistema evaluará la cuota, el costo total mensual del vehículo,
              tu liquidez restante, tus deudas actuales y el ahorro que
              conservarás después del pie.
            </p>
            <p className="mt-4">
              La recomendación será clara, explicable y prudente — sin presiones
              comerciales ni sesgos de marca.
            </p>
          </div>
        </div>

        <div className="grid divide-y border-t border-slate-200/70 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="px-8 py-6 text-center transition-colors hover:bg-slate-50/50"
            >
              <p className="text-3xl font-black tracking-tight text-slate-900">
                {stat.value}
                {stat.suffix && (
                  <span className="text-blue-600"> {stat.suffix}</span>
                )}
              </p>
              <p className="mt-1 text-sm font-medium text-slate-500">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
