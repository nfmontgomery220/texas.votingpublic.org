"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MapPin } from "lucide-react"

interface DistrictMapProps {
  selectedDistrict: number | null
  onDistrictSelect: (district: number | null) => void
}

// Sample district data - in a real app, this would come from an API
const districtData = [
  { id: 1, name: "TX-01", party: "R", margin: 32.1, population: 766000, hispanic: 15.2, black: 18.4, shape: "compact" },
  {
    id: 2,
    name: "TX-02",
    party: "R",
    margin: 8.3,
    population: 768000,
    hispanic: 22.1,
    black: 12.8,
    shape: "irregular",
  },
  { id: 7, name: "TX-07", party: "D", margin: 4.2, population: 771000, hispanic: 35.8, black: 8.9, shape: "compact" },
  {
    id: 15,
    name: "TX-15",
    party: "R",
    margin: 2.8,
    population: 765000,
    hispanic: 84.2,
    black: 2.1,
    shape: "irregular",
  },
  {
    id: 22,
    name: "TX-22",
    party: "R",
    margin: 1.5,
    population: 769000,
    hispanic: 28.4,
    black: 11.2,
    shape: "irregular",
  },
  {
    id: 28,
    name: "TX-28",
    party: "D",
    margin: 12.4,
    population: 767000,
    hispanic: 78.9,
    black: 3.2,
    shape: "serpentine",
  },
  { id: 32, name: "TX-32", party: "D", margin: 6.1, population: 770000, hispanic: 42.3, black: 15.7, shape: "compact" },
  {
    id: 34,
    name: "TX-34",
    party: "D",
    margin: 18.2,
    population: 764000,
    hispanic: 85.1,
    black: 2.8,
    shape: "irregular",
  },
  {
    id: 35,
    name: "TX-35",
    party: "D",
    margin: 22.1,
    population: 768000,
    hispanic: 72.4,
    black: 8.9,
    shape: "serpentine",
  },
  { id: 38, name: "TX-38", party: "R", margin: 14.7, population: 766000, hispanic: 31.2, black: 7.4, shape: "compact" },
]

export default function DistrictMap({ selectedDistrict, onDistrictSelect }: DistrictMapProps) {
  const [hoveredDistrict, setHoveredDistrict] = useState<number | null>(null)

  const getShapeColor = (shape: string) => {
    switch (shape) {
      case "compact":
        return "bg-green-100 border-green-300"
      case "irregular":
        return "bg-yellow-100 border-yellow-300"
      case "serpentine":
        return "bg-red-100 border-red-300"
      default:
        return "bg-gray-100 border-gray-300"
    }
  }

  const getPartyColor = (party: string) => {
    return party === "R" ? "text-red-600" : "text-blue-600"
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="w-5 h-5" />
            Texas Congressional Districts
          </CardTitle>
          <CardDescription>
            Interactive map showing district boundaries, demographics, and competitiveness
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* Simplified map representation */}
          <div className="bg-gray-50 rounded-lg p-6 mb-6">
            <div className="text-center text-gray-500 mb-4">
              <MapPin className="w-12 h-12 mx-auto mb-2" />
              <p>Interactive District Map</p>
              <p className="text-sm">Click on districts below to explore details</p>
            </div>

            {/* Map legend */}
            <div className="flex justify-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-green-200 border border-green-300 rounded"></div>
                <span>Compact</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-yellow-200 border border-yellow-300 rounded"></div>
                <span>Irregular</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-red-200 border border-red-300 rounded"></div>
                <span>Serpentine</span>
              </div>
            </div>
          </div>

          {/* District grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
            {districtData.map((district) => (
              <Button
                key={district.id}
                variant={selectedDistrict === district.id ? "default" : "outline"}
                className={`h-auto p-3 ${getShapeColor(district.shape)} hover:scale-105 transition-transform`}
                onClick={() => onDistrictSelect(district.id)}
                onMouseEnter={() => setHoveredDistrict(district.id)}
                onMouseLeave={() => setHoveredDistrict(null)}
              >
                <div className="text-center">
                  <div className={`font-bold ${getPartyColor(district.party)}`}>{district.name}</div>
                  <div className="text-xs text-gray-600">
                    {district.party} +{district.margin.toFixed(1)}%
                  </div>
                </div>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Selected district details */}
      {selectedDistrict && (
        <Card>
          <CardHeader>
            <CardTitle>District {districtData.find((d) => d.id === selectedDistrict)?.name} Details</CardTitle>
          </CardHeader>
          <CardContent>
            {(() => {
              const district = districtData.find((d) => d.id === selectedDistrict)
              if (!district) return null

              return (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <h4 className="font-semibold mb-2">Political</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>Party:</span>
                        <Badge variant={district.party === "R" ? "destructive" : "default"}>
                          {district.party === "R" ? "Republican" : "Democrat"}
                        </Badge>
                      </div>
                      <div className="flex justify-between">
                        <span>Margin:</span>
                        <span className="font-mono">{district.margin.toFixed(1)}%</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2">Demographics</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>Population:</span>
                        <span className="font-mono">{district.population.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Hispanic:</span>
                        <span className="font-mono">{district.hispanic.toFixed(1)}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Black:</span>
                        <span className="font-mono">{district.black.toFixed(1)}%</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2">Geometry</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>Shape:</span>
                        <Badge
                          variant="outline"
                          className={
                            district.shape === "compact"
                              ? "border-green-500 text-green-700"
                              : district.shape === "irregular"
                                ? "border-yellow-500 text-yellow-700"
                                : "border-red-500 text-red-700"
                          }
                        >
                          {district.shape}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })()}
          </CardContent>
        </Card>
      )}
    </div>
  )
}
