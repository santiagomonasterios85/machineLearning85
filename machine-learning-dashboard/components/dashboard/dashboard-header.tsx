"use client"

import { Badge } from "@/components/ui/badge"
import { ThemeToggle } from "@/components/theme-toggle"
import { modelInfo } from "@/lib/ml-data"
import { Activity, BrainCircuit } from "lucide-react"

export function DashboardHeader() {
  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
          <BrainCircuit className="h-5 w-5" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold tracking-tight text-foreground">
              ML Monitor
            </h1>
            <Badge
              variant="secondary"
              className="font-mono text-[10px] uppercase tracking-wider"
            >
              v{modelInfo.version}
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground">
            {modelInfo.name} — {modelInfo.dataset}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 rounded-lg border border-border/50 bg-card px-3 py-1.5">
          <Activity className="h-3.5 w-3.5 text-success" />
          <span className="text-xs font-medium text-foreground">Modelo Activo</span>
          <div className="h-2 w-2 animate-pulse rounded-full bg-success" />
        </div>
        <ThemeToggle />
      </div>
    </header>
  )
}
