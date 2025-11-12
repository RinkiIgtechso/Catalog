"use client"

import { AlertCircle } from "lucide-react"
import { useLocale } from "@/hooks/use-locale"
import { t } from "@/lib/i18n"

export function AlertsSidebar() {
  const { locale } = useLocale()

  const alerts = [
    {
      id: "CAT001",
      catalog: locale === "es" ? "Códigos ATA" : "ATA Codes",
      description:
        locale === "es"
          ? "Pendiente sincronización con módulo de mantenimiento"
          : "Pending sync with maintenance module",
      priority: "critical",
      time: "2h",
    },
    {
      id: "CAT002",
      catalog: locale === "es" ? "Centros de Costo" : "Cost Centers",
      description: locale === "es" ? "Falta asignar responsable" : "Missing responsible assignment",
      priority: "urgent",
      time: "4h",
    },
    {
      id: "CAT003",
      catalog: locale === "es" ? "Proveedores" : "Providers",
      description: t("alerts.incomplete", locale) + " (3 " + t("catalog.records", locale) + ")",
      priority: "medium",
      time: "1d",
    },
    {
      id: "CAT004",
      catalog: locale === "es" ? "Precios y Servicios" : "Prices & Services",
      description: t("alerts.outdated", locale),
      priority: "medium",
      time: "2d",
    },
  ]

  const priorityStyles = {
    critical: "bg-[#D60000] text-white",
    urgent: "bg-[#FF5A5A] text-white",
    medium: "bg-gray-400 text-white",
  }

  return (
    <div className="bg-white rounded-xl shadow-sm">
      <div className="p-4 sm:p-6 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5 text-[#D60000]" />
          <h2 className="text-base sm:text-lg font-semibold text-[#222]">
            {t("alerts.title", locale)} ({alerts.length})
          </h2>
        </div>
      </div>

      <div className="divide-y divide-gray-100">
        {alerts.map((alert) => (
          <div key={alert.id} className="p-3 sm:p-4 hover:bg-gray-50 transition-colors">
            <div className="flex items-start justify-between gap-2 sm:gap-3 mb-2">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-mono font-semibold text-[#222]">{alert.id}</span>
                <span className="px-2 py-0.5 rounded-full text-xs font-medium border border-gray-200 text-[#555]">
                  {alert.catalog}
                </span>
              </div>
              <span
                className={`px-2 sm:px-2.5 py-0.5 rounded-full text-xs font-medium whitespace-nowrap ${
                  priorityStyles[alert.priority as keyof typeof priorityStyles]
                }`}
              >
                {alert.priority === "critical"
                  ? t("alerts.critical", locale)
                  : alert.priority === "urgent"
                    ? t("alerts.urgent", locale)
                    : t("alerts.medium", locale)}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#555] mb-2">{alert.description}</p>
            <p className="text-xs text-[#888]">{alert.time}</p>
          </div>
        ))}
      </div>

      <div className="p-3 sm:p-4 border-t border-gray-200 bg-gray-50">
        <p className="text-xs text-[#888] text-center">
          {t("alerts.total", locale)} {alerts.length} {t("alerts.of", locale)} 4
        </p>
      </div>
    </div>
  )
}
