"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { BarChart, Bar, Cell, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Vote } from "lucide-react"

interface VotingPatternsProps {
  selectedDistrict: number | null
}

export default function VotingPatterns({ selectedDistrict }: VotingPatternsProps) {
  const competitivenessData = [
    { range: "Safe R (>15%)", count: 25, color: "#dc2626" },
    { range: "Likely R (5-15%)", count: 5, color: "#f87171" },
    { range: "Competitive (≤5%)", count: 3, color: "#a855f7" },
    { range: "Likely D (5-15%)", count: 2, color: "#60a5fa" },
    { range: "Safe D (>15%)", count: 3, color: "#2563eb" },
  ]

  const turnoutData = [
    { district: "TX-07", turnout: 68.2, competitive: true },
    { district: "TX-22", turnout: 65.8, competitive: true },
    { district: "TX-15", turnout: 52.1, competitive: true },
    { district: "TX-01", turnout: 71.3, competitive: false },
    { district: "TX-05", turnout: 69.7, competitive: false },
    { district: "TX-18", turnout: 48.9, competitive: false },
    { district: "TX-30", turnout: 51.2, competitive: false },
  ]

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Vote className="w-5 h-5" />
            District Competitiveness
          </CardTitle>
          <CardDescription>Analysis of how competitive Texas congressional districts are</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <ChartContainer
              config={{
                count: {
                  label: "Districts",
                  color: "hsl(var(--chart-1))",
                },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={competitivenessData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="range" angle={-45} textAnchor="end" height={80} fontSize={12} />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                    {competitivenessData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>

            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {competitivenessData.map((item, index) => (
                <div key={index} className="text-center">
                  <div className="w-full h-4 rounded mb-2" style={{ backgroundColor: item.color }}></div>
                  <div className="text-2xl font-bold">{item.count}</div>
                  <div className="text-xs text-gray-600">{item.range}</div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Voter Turnout Analysis</CardTitle>
          <CardDescription>Comparing turnout rates between competitive and safe districts</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-3 text-purple-700">Competitive Districts</h4>
                {turnoutData
                  .filter((d) => d.competitive)
                  .map((district, index) => (
                    <div key={index} className="space-y-2 mb-4">
                      <div className="flex justify-between">
                        <span className="font-medium">{district.district}</span>
                        <span className="font-mono">{district.turnout}%</span>
                      </div>
                      <Progress value={district.turnout} className="h-2" />
                    </div>
                  ))}
                <div className="text-sm text-gray-600 mt-2">
                  Average:{" "}
                  {(turnoutData.filter((d) => d.competitive).reduce((sum, d) => sum + d.turnout, 0) / 3).toFixed(1)}%
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-3 text-gray-700">Safe Districts (Sample)</h4>
                {turnoutData
                  .filter((d) => !d.competitive)
                  .map((district, index) => (
                    <div key={index} className="space-y-2 mb-4">
                      <div className="flex justify-between">
                        <span className="font-medium">{district.district}</span>
                        <span className="font-mono">{district.turnout}%</span>
                      </div>
                      <Progress value={district.turnout} className="h-2" />
                    </div>
                  ))}
                <div className="text-sm text-gray-600 mt-2">
                  Average:{" "}
                  {(turnoutData.filter((d) => !d.competitive).reduce((sum, d) => sum + d.turnout, 0) / 4).toFixed(1)}%
                </div>
              </div>
            </div>

            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <h4 className="font-semibold text-blue-800 mb-2">Key Observations</h4>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>• Only 3 out of 38 districts (7.9%) are truly competitive</li>
                <li>• Competitive districts show varied turnout patterns</li>
                <li>• Safe districts may have lower engagement due to predictable outcomes</li>
                <li>• Gerrymandering reduces electoral competition statewide</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
