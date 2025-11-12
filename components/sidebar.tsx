"use client"

import {
  Home,
  Package,
  Truck,
  MapPin,
  Calendar,
  Triangle,
  DollarSign,
  FileText,
  ChevronRight,
  Menu,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useLocale } from "@/hooks/use-locale"

interface SidebarProps {
  isOpen: boolean
  onToggle: () => void
}

export function Sidebar({ isOpen, onToggle }: SidebarProps) {
  const { locale } = useLocale()

  const menuItems = [
    { icon: Home, label: "Dashboard", active: false },
    { icon: Package, label: locale === "es" ? "Activos" : "Assets", active: false },
    { icon: Truck, label: locale === "es" ? "Mantenimiento" : "Maintenance", active: false },
    { icon: MapPin, label: locale === "es" ? "Ubicaciones" : "Locations", active: false },
    { icon: Calendar, label: locale === "es" ? "Calendario" : "Calendar", active: false },
    { icon: Triangle, label: locale === "es" ? "Alertas" : "Alerts", active: false },
    { icon: DollarSign, label: locale === "es" ? "Finanzas" : "Finance", active: false },
    { icon: FileText, label: locale === "es" ? "Catálogos" : "Catalogs", active: true },
  ]

  return (
    <>
      <button
        onClick={onToggle}
        className="fixed top-4 left-4 z-50 lg:hidden w-10 h-10 bg-gradient-to-br from-[#A31212] to-[#D60000] text-white rounded-lg flex items-center justify-center shadow-lg"
      >
        {isOpen ? <ChevronRight className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Overlay for mobile */}
      {isOpen && <div className="fixed inset-0 bg-black/50 z-30 lg:hidden" onClick={onToggle} />}

      <aside
        className={cn(
          "fixed lg:sticky top-0 left-0 h-screen bg-gradient-to-b from-[#A31212] to-[#D60000] transition-all duration-300 z-40",
          isOpen ? "w-16 translate-x-0" : "w-16 -translate-x-full lg:translate-x-0",
        )}
      >
        <div className="flex flex-col items-center py-6 sm:py-8 space-y-4 sm:space-y-6 overflow-y-auto h-full">
          {menuItems.map((item, index) => (
            <button
              key={index}
              className={cn(
                "w-10 h-10 sm:w-12 sm:h-12 rounded-lg flex items-center justify-center transition-colors",
                item.active ? "bg-white/20 shadow-lg" : "hover:bg-white/10",
              )}
              title={item.label}
            >
              <item.icon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </button>
          ))}
        </div>
      </aside>
    </>
  )
}
