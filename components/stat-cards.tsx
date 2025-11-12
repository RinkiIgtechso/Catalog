"use client"

import { useLocale } from "@/hooks/use-locale"
import { t } from "@/lib/i18n"

export function StatCards() {
  const { locale } = useLocale()

  const stats = [
    {
      title: t("stats.configured", locale),
      value: "9",
      gradient: "from-[#A31212] to-[#8B0000]",
    },
    {
      title: t("stats.pending", locale),
      value: "2",
      gradient: "from-[#C41818] to-[#A31212]",
    },
    {
      title: t("stats.lastSync", locale),
      value: "10:30 AM",
      subtitle: t("stats.today", locale),
      gradient: "from-[#D60000] to-[#C41818]",
    },
    {
      title: t("stats.alerts", locale),
      value: "4",
      gradient: "from-[#FF5A5A] via-[#FF8888] to-[#FFB3B3]",
    },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
      {stats.map((stat, index) => (
        <div key={index} className={`bg-gradient-to-br ${stat.gradient} rounded-xl p-4 sm:p-6 text-white shadow-lg`}>
          <h3 className="text-xs sm:text-sm font-medium opacity-90 mb-2">{stat.title}</h3>
          <div className="text-2xl sm:text-3xl lg:text-4xl font-bold">{stat.value}</div>
          {stat.subtitle && <p className="text-xs opacity-80 mt-1">{stat.subtitle}</p>}
        </div>
      ))}
    </div>
  )
}
