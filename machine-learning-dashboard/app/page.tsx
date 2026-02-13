import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { MetricsSection } from "@/components/dashboard/metrics-section"
import { ModelSummary } from "@/components/dashboard/model-summary"
import { LossChart } from "@/components/dashboard/loss-chart"
import { PredictionsTable } from "@/components/dashboard/predictions-table"
import { ConfusionMatrix } from "@/components/dashboard/confusion-matrix"

export default function Page() {
  return (
    <div className="min-h-screen bg-background">
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6">
          <DashboardHeader />
          <ModelSummary />
          <MetricsSection />
          <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
            <div className="xl:col-span-2">
              <LossChart />
            </div>
            <div>
              <ConfusionMatrix />
            </div>
          </div>
          <PredictionsTable />
        </div>
      </main>
    </div>
  )
}
