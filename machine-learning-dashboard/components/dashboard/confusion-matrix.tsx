"use client"

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"

const matrixData = [
  { actual: "Gato", predicted: { Gato: 142, Perro: 8, Ave: 2 } },
  { actual: "Perro", predicted: { Gato: 5, Perro: 148, Ave: 3 } },
  { actual: "Ave", predicted: { Gato: 3, Perro: 4, Ave: 135 } },
]

const labels = ["Gato", "Perro", "Ave"]

function getOpacity(value: number, isDiagonal: boolean) {
  if (isDiagonal) {
    return Math.max(0.3, value / 160)
  }
  return Math.min(0.8, value / 20)
}

export function ConfusionMatrix() {
  return (
    <Card className="h-full border-border/50 bg-card">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold text-foreground">
          Matriz de Confusion
        </CardTitle>
        <CardDescription className="text-sm text-muted-foreground">
          Distribucion de predicciones por clase
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center">
          <div className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Predicho
          </div>
          <div className="flex items-start gap-2">
            <div className="flex -rotate-90 items-center pt-16">
              <span className="whitespace-nowrap text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Real
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex gap-1 pl-14">
                {labels.map((label) => (
                  <div
                    key={label}
                    className="flex w-16 items-center justify-center text-xs font-medium text-muted-foreground"
                  >
                    {label}
                  </div>
                ))}
              </div>
              {matrixData.map((row) => (
                <div key={row.actual} className="flex items-center gap-1">
                  <div className="w-12 text-right text-xs font-medium text-muted-foreground">
                    {row.actual}
                  </div>
                  {labels.map((predicted) => {
                    const value =
                      row.predicted[predicted as keyof typeof row.predicted]
                    const isDiagonal = row.actual === predicted
                    return (
                      <div
                        key={predicted}
                        className="flex h-16 w-16 flex-col items-center justify-center rounded-lg transition-colors"
                        style={{
                          backgroundColor: isDiagonal
                            ? `hsla(217, 91%, 60%, ${getOpacity(value, true)})`
                            : `hsla(0, 72%, 51%, ${getOpacity(value, false)})`,
                        }}
                      >
                        <span className="font-mono text-base font-bold text-foreground">
                          {value}
                        </span>
                      </div>
                    )
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
