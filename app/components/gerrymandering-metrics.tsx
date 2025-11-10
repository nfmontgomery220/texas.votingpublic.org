"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { TrendingUp, AlertTriangle, CheckCircle, XCircle } from "lucide-react"

export default function GerrymanderingMetrics() {
  const metrics = [
    {
      name: "Efficiency Gap",
      value: 9.8,
      threshold: 7.0,
      description: "Measures wasted votes between parties",
      status: "poor",
      explanation: "Significantly above the 7% threshold - increased from 8.2% with new maps",
    },
    {
      name: "Partisan Bias",
      value: 7.2,
      threshold: 2.0,
      description: "Expected seat advantage for one party",
      status: "poor",
      explanation: "Republicans expected to win 7.2% more seats than vote share suggests (up from 5.4%)",
    },
    {
      name: "Competitiveness",
      value: 5.3,
      threshold: 20.0,
      description: "Percentage of competitive districts (≤5% margin)",
      status: "poor",
      explanation: "Only 5.3% of districts are competitive - decreased from 7.9% under new maps",
    },
    {
      name: "Compactness Score",
      value: 0.28,
      threshold: 0.4,
      description: "Average district compactness (Polsby-Popper)",
      status: "poor",
      explanation: "Decreased compactness indicates more irregular shapes in new redistricting",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "good":
        return "text-green-600"
      case "concerning":
        return "text-yellow-600"
      case "poor":
        return "text-red-600"
      default:
        return "text-gray-600"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "good":
        return <CheckCircle className="w-4 h-4 text-green-600" />
      case "concerning":
        return <AlertTriangle className="w-4 h-4 text-yellow-600" />
      case "poor":
        return <XCircle className="w-4 h-4 text-red-600" />
      default:
        return null
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TrendingUp className="w-5 h-5" />
          Gerrymandering Metrics
        </CardTitle>
        <CardDescription>Statistical measures commonly used to detect partisan gerrymandering</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <Alert className="border-blue-200 bg-blue-50">
          <AlertTriangle className="h-4 w-4 text-blue-600" />
          <AlertDescription className="text-blue-800">
            These metrics are based on 2022 election results and current district boundaries. Multiple indicators
            suggest potential gerrymandering concerns in Texas.
          </AlertDescription>
        </Alert>

        <div className="grid gap-6">
          {metrics.map((metric, index) => (
            <div key={index} className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {getStatusIcon(metric.status)}
                  <h4 className="font-semibold">{metric.name}</h4>
                </div>
                <div className="text-right">
                  <div className={`text-lg font-bold ${getStatusColor(metric.status)}`}>
                    {typeof metric.value === "number"
                      ? metric.value < 1
                        ? metric.value.toFixed(2)
                        : metric.value.toFixed(1)
                      : metric.value}
                    {metric.name !== "Compactness Score" && "%"}
                  </div>
                  <div className="text-sm text-gray-500">
                    Threshold: {metric.threshold}
                    {metric.name !== "Compactness Score" && "%"}
                  </div>
                </div>
              </div>

              <Progress
                value={
                  metric.name === "Compactness Score"
                    ? metric.value * 100
                    : Math.min((metric.value / metric.threshold) * 50, 100)
                }
                className="h-2"
              />

              <div className="text-sm text-gray-600">
                <p className="mb-1">{metric.description}</p>
                <p className="italic">{metric.explanation}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <h4 className="font-semibold mb-2">Key Findings (August 2025 Maps)</h4>
          <ul className="text-sm space-y-1 text-gray-700">
            <li>• Mid-decade redistricting designed to flip 5 Democratic seats to Republican</li>
            <li>• Efficiency gap increased significantly, now at 9.8%</li>
            <li>• Competitive districts decreased to only 2 out of 38</li>
            <li>• Lawsuits filed alleging racial discrimination and vote dilution</li>
            <li>• Urban Democratic voters packed into fewer districts</li>
            <li>• Trump-voting areas added to previously Democratic districts</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  )
}
