"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Users, TrendingDown, TrendingUp } from "lucide-react"

interface DemographicAnalysisProps {
  selectedDistrict: number | null
}

export default function DemographicAnalysis({ selectedDistrict }: DemographicAnalysisProps) {
  const statewideDemographics = {
    white: 39.7,
    hispanic: 39.3,
    black: 11.8,
    asian: 5.2,
    other: 4.0,
  }

  const representationData = [
    { group: "Hispanic", population: 39.3, districts: 31.6, gap: -7.7 },
    { group: "Black", population: 11.8, districts: 10.5, gap: -1.3 },
    { group: "White", population: 39.7, districts: 52.6, gap: 12.9 },
    { group: "Asian", population: 5.2, districts: 2.6, gap: -2.6 },
  ]

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5" />
            Demographic Representation Analysis
          </CardTitle>
          <CardDescription>Comparing population demographics to district representation</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div>
              <h4 className="font-semibold mb-4">Statewide Demographics vs. District Representation</h4>
              <div className="space-y-4">
                {representationData.map((item, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{item.group}</span>
                      <div className="flex items-center gap-2">
                        {item.gap > 0 ? (
                          <TrendingUp className="w-4 h-4 text-green-600" />
                        ) : (
                          <TrendingDown className="w-4 h-4 text-red-600" />
                        )}
                        <Badge variant={Math.abs(item.gap) > 5 ? "destructive" : "secondary"}>
                          {item.gap > 0 ? "+" : ""}
                          {item.gap.toFixed(1)}%
                        </Badge>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <div className="flex justify-between mb-1">
                          <span>Population</span>
                          <span>{item.population.toFixed(1)}%</span>
                        </div>
                        <Progress value={item.population} className="h-2" />
                      </div>
                      <div>
                        <div className="flex justify-between mb-1">
                          <span>Districts</span>
                          <span>{item.districts.toFixed(1)}%</span>
                        </div>
                        <Progress value={item.districts} className="h-2" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <h4 className="font-semibold text-yellow-800 mb-2">Representation Gaps</h4>
              <ul className="text-sm text-yellow-700 space-y-1">
                <li>• Hispanic voters are underrepresented by 7.7 percentage points</li>
                <li>• White voters are overrepresented by 12.9 percentage points</li>
                <li>• This suggests potential dilution of minority voting power</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Majority-Minority Districts</CardTitle>
          <CardDescription>Districts where racial/ethnic minorities comprise a majority</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-3">Hispanic-Majority Districts</h4>
              <div className="space-y-2">
                {["TX-15", "TX-16", "TX-20", "TX-23", "TX-28", "TX-29", "TX-34", "TX-35"].map((district) => (
                  <div key={district} className="flex justify-between items-center p-2 bg-blue-50 rounded">
                    <span className="font-medium">{district}</span>
                    <Badge variant="outline">Hispanic Majority</Badge>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-3">Black-Majority Districts</h4>
              <div className="space-y-2">
                {["TX-09", "TX-18", "TX-30"].map((district) => (
                  <div key={district} className="flex justify-between items-center p-2 bg-green-50 rounded">
                    <span className="font-medium">{district}</span>
                    <Badge variant="outline">Black Majority</Badge>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
