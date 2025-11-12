"use client"

import { Search, Bell, Globe, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useLocale } from "@/hooks/use-locale"
import { t } from "@/lib/i18n"

export function Header() {
  const { locale, setLocale } = useLocale()

  const currentDate = new Date().toLocaleDateString(locale === "es" ? "es-ES" : "en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  return (
    <header className="bg-white border-b border-gray-200 px-4 sm:px-6 lg:px-8 py-4">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-[#222]">{t("header.welcome", locale)}</h1>
          <p className="text-xs sm:text-sm text-[#555] mt-1">{t("header.subtitle", locale)}</p>
          <p className="text-xs text-[#888] mt-1 capitalize">{currentDate}</p>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
          <button className="px-3 sm:px-4 py-2 bg-white border border-gray-200 rounded-lg text-xs sm:text-sm text-[#555] hover:bg-gray-50 flex items-center gap-2">
            {t("header.catalogModule", locale)}
            <ChevronDown className="w-4 h-4" />
          </button>

          <button
            onClick={() => setLocale(locale === "es" ? "en" : "es")}
            className="px-3 sm:px-4 py-2 bg-white border border-gray-200 rounded-lg text-xs sm:text-sm text-[#555] hover:bg-gray-50 flex items-center gap-2"
          >
            <Globe className="w-4 h-4" />
            {locale.toUpperCase()}
          </button>

          <Button variant="ghost" size="icon" className="rounded-lg h-9 w-9 sm:h-10 sm:w-10">
            <Search className="w-4 h-4 sm:w-5 sm:h-5 text-[#555]" />
          </Button>

          <Button variant="ghost" size="icon" className="rounded-lg relative h-9 w-9 sm:h-10 sm:w-10">
            <Bell className="w-4 h-4 sm:w-5 sm:h-5 text-[#555]" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-[#D60000] rounded-full"></span>
          </Button>

          <div className="flex items-center gap-2 px-2 sm:px-3 py-2 bg-[#FFE5E5] rounded-lg">
            <div className="text-right hidden sm:block">
              <div className="text-xs font-semibold text-[#222]">Turbofin Admin</div>
              <div className="text-xs text-[#555]">
                {locale === "es" ? "Administrador de la organización" : "Organization Administrator"}
              </div>
            </div>
            <div className="w-8 h-8 bg-gradient-to-br from-[#A31212] to-[#D60000] rounded-full flex items-center justify-center text-white text-xs font-semibold">
              T
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
