"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts"
import { lossData } from "@/lib/ml-data"

function CustomTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean
  payload?: Array<{ value: number; name: string; color: string }>
  label?: string
}) {
  if (!active || !payload) return null

  return (
    <div className="rounded-lg border border-border/50 bg-popover px-3 py-2 shadow-xl">
      <p className="mb-1.5 text-xs font-medium text-muted-foreground">
        {"Epoch "}{label}
      </p>
      {payload.map((entry, index) => (
        <div key={index} className="flex items-center gap-2">
          <div
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: entry.color }}
          />
          <span className="text-xs text-muted-foreground">
            {entry.name === "trainLoss" ? "Entrenamiento" : "Validacion"}:
          </span>
          <span className="font-mono text-xs font-semibold text-foreground">
            {entry.value.toFixed(4)}
          </span>
        </div>
      ))}
    </div>
  )
}

export function LossChart() {
  return (
    <Card className="border-border/50 bg-card">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-base font-semibold text-foreground">
              Curva de Perdida (Loss)
            </CardTitle>
            <CardDescription className="text-sm text-muted-foreground">
              Entrenamiento vs validacion a lo largo de 25 epocas
            </CardDescription>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <div className="h-2 w-2 rounded-full bg-[hsl(217,91%,60%)]" />
              <span className="text-xs text-muted-foreground">Entrenamiento</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="h-2 w-2 rounded-full bg-[hsl(152,69%,41%)]" />
              <span className="text-xs text-muted-foreground">Validacion</span>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-2">
        <div className="h-[320px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={lossData}
              margin={{ top: 8, right: 8, left: -8, bottom: 0 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="hsl(var(--border))"
                opacity={0.5}
              />
              <XAxis
                dataKey="epoch"
                tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
                tickLine={false}
                axisLine={{ stroke: "hsl(var(--border))" }}
                label={{
                  value: "Epoca",
                  position: "insideBottomRight",
                  offset: -4,
                  fontSize: 11,
                  fill: "hsl(var(--muted-foreground))",
                }}
              />
              <YAxis
                tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
                tickLine={false}
                axisLine={{ stroke: "hsl(var(--border))" }}
                label={{
                  value: "Loss",
                  angle: -90,
                  position: "insideLeft",
                  offset: 16,
                  fontSize: 11,
                  fill: "hsl(var(--muted-foreground))",
                }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend content={() => null} />
              <Line
                type="monotone"
                dataKey="trainLoss"
                stroke="hsl(217, 91%, 60%)"
                strokeWidth={2.5}
                dot={false}
                activeDot={{
                  r: 5,
                  fill: "hsl(217, 91%, 60%)",
                  stroke: "hsl(var(--card))",
                  strokeWidth: 2,
                }}
              />
              <Line
                type="monotone"
                dataKey="valLoss"
                stroke="hsl(152, 69%, 41%)"
                strokeWidth={2.5}
                dot={false}
                strokeDasharray="6 3"
                activeDot={{
                  r: 5,
                  fill: "hsl(152, 69%, 41%)",
                  stroke: "hsl(var(--card))",
                  strokeWidth: 2,
                }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
