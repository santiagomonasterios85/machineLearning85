"use client"

import { MetricCard } from "@/components/dashboard/metric-card"
import { metrics } from "@/lib/ml-data"
import { Target, Crosshair, Radar } from "lucide-react"

export function MetricsSection() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      <MetricCard
        title="Accuracy"
        value={metrics.accuracy}
        change={1.2}
        color="hsl(217, 91%, 60%)"
        icon={<Target className="h-4 w-4" />}
      />
      <MetricCard
        title="Precision"
        value={metrics.precision}
        change={0.8}
        color="hsl(152, 69%, 41%)"
        icon={<Crosshair className="h-4 w-4" />}
      />
      <MetricCard
        title="Recall"
        value={metrics.recall}
        change={-0.3}
        color="hsl(38, 92%, 50%)"
        icon={<Radar className="h-4 w-4" />}
      />
    </div>
  )
}
