"use client"

import { Card, CardContent } from "@/components/ui/card"
import { modelInfo } from "@/lib/ml-data"
import { Database, Clock, Layers, Hash } from "lucide-react"

const stats = [
  {
    label: "Muestras Totales",
    value: new Intl.NumberFormat("en-US").format(modelInfo.totalSamples),
    icon: <Database className="h-3.5 w-3.5" />,
  },
  {
    label: "Epocas Entrenadas",
    value: modelInfo.epochs.toString(),
    icon: <Layers className="h-3.5 w-3.5" />,
  },
  {
    label: "Ultimo Entrenamiento",
    value: "Hace 16h",
    icon: <Clock className="h-3.5 w-3.5" />,
  },
  {
    label: "F1-Score",
    value: "93.9%",
    icon: <Hash className="h-3.5 w-3.5" />,
  },
]

export function ModelSummary() {
  return (
    <Card className="border-border/50 bg-card">
      <CardContent className="p-0">
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`flex items-center gap-3 px-5 py-4 ${
                index < stats.length - 1 ? "border-r border-border/50" : ""
              }`}
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-secondary text-muted-foreground">
                {stat.icon}
              </div>
              <div>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
                <p className="font-mono text-sm font-semibold text-foreground">
                  {stat.value}
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
