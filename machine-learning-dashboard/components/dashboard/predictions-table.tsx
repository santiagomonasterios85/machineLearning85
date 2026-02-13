"use client"

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { predictions } from "@/lib/ml-data"
import { CheckCircle2, XCircle, FileImage } from "lucide-react"

export function PredictionsTable() {
  const correctCount = predictions.filter((p) => p.correct).length
  const totalCount = predictions.length

  return (
    <Card className="border-border/50 bg-card">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-base font-semibold text-foreground">
              Predicciones Recientes
            </CardTitle>
            <CardDescription className="text-sm text-muted-foreground">
              Ultimas {totalCount} predicciones del modelo
            </CardDescription>
          </div>
          <Badge variant="secondary" className="font-mono text-xs">
            {correctCount}/{totalCount} correctas
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="px-0 pb-0">
        <div className="overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="border-border/50 hover:bg-transparent">
                <TableHead className="pl-6 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Entrada
                </TableHead>
                <TableHead className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Real
                </TableHead>
                <TableHead className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Predicho
                </TableHead>
                <TableHead className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Confianza
                </TableHead>
                <TableHead className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Estado
                </TableHead>
                <TableHead className="pr-6 text-right text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Timestamp
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {predictions.map((prediction) => (
                <TableRow
                  key={prediction.id}
                  className="border-border/50 transition-colors"
                >
                  <TableCell className="pl-6">
                    <div className="flex items-center gap-2">
                      <div className="flex h-7 w-7 items-center justify-center rounded-md bg-secondary">
                        <FileImage className="h-3.5 w-3.5 text-muted-foreground" />
                      </div>
                      <span className="font-mono text-xs text-foreground">
                        {prediction.input}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm font-medium text-foreground">
                      {prediction.actual}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm font-medium text-foreground">
                      {prediction.predicted}
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-16 overflow-hidden rounded-full bg-secondary">
                        <div
                          className={`h-full rounded-full transition-all ${
                            prediction.confidence >= 0.9
                              ? "bg-success"
                              : prediction.confidence >= 0.7
                                ? "bg-warning"
                                : "bg-destructive"
                          }`}
                          style={{ width: `${prediction.confidence * 100}%` }}
                        />
                      </div>
                      <span className="font-mono text-xs text-muted-foreground">
                        {(prediction.confidence * 100).toFixed(0)}%
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    {prediction.correct ? (
                      <Badge className="border-0 bg-success/15 text-success hover:bg-success/15">
                        <CheckCircle2 className="mr-1 h-3 w-3" />
                        Correcto
                      </Badge>
                    ) : (
                      <Badge className="border-0 bg-destructive/15 text-destructive hover:bg-destructive/15">
                        <XCircle className="mr-1 h-3 w-3" />
                        Incorrecto
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell className="pr-6 text-right">
                    <span className="font-mono text-xs text-muted-foreground">
                      {prediction.timestamp}
                    </span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
