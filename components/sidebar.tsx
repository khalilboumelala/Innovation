"use client"

import { cn } from "@/lib/utils"
import { Users, TrendingUp, Calendar, BarChart3 } from "lucide-react"

interface SidebarProps {
  activeSection: "resources" | "demand" | "planning" | "results"
  onSectionChange: (section: "resources" | "demand" | "planning" | "results") => void
}

export function Sidebar({ activeSection, onSectionChange }: SidebarProps) {
  const sections = [
    { id: "resources" as const, label: "Ressources", icon: Users },
    { id: "demand" as const, label: "Demande", icon: TrendingUp },
    { id: "planning" as const, label: "Période", icon: Calendar },
    { id: "results" as const, label: "Résultats", icon: BarChart3 },
  ]

  return (
    <aside className="w-64 bg-sidebar border-r border-sidebar-border flex flex-col">
      <div className="p-6 border-b border-sidebar-border">
        <h2 className="text-2xl font-bold text-sidebar-foreground">Planifia</h2>
        <p className="text-sm text-muted-foreground mt-1">Planification IA</p>
      </div>

      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {sections.map((section) => {
            const Icon = section.icon
            return (
              <li key={section.id}>
                <button
                  onClick={() => onSectionChange(section.id)}
                  className={cn(
                    "w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-left",
                    activeSection === section.id
                      ? "bg-sidebar-primary text-sidebar-primary-foreground"
                      : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                  )}
                >
                  <Icon className="h-5 w-5" />
                  <span className="font-medium">{section.label}</span>
                </button>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="p-4 border-t border-sidebar-border">
        <p className="text-xs text-muted-foreground text-center">© 2025 Planifia - Samer Alsamadi</p>
      </div>
    </aside>
  )
}
