"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"
import { MapPin, Search, AlertTriangle, TrendingUp, Users, Scissors } from "lucide-react"

interface CountyData {
  name: string
  population: number
  districts: string[]
  splitScore: number
  competitiveDistricts: number
  majorityParty: "R" | "D" | "Swing"
  hispanicPercent: number
  blackPercent: number
  urbanRural: "Urban" | "Suburban" | "Rural" | "Mixed"
  gerrymanderRisk: "High" | "Medium" | "Low"
  packingCracking: "Packed" | "Cracked" | "Neither" | "Both"
}

const countyData: CountyData[] = [
  {
    name: "Harris",
    population: 4731145,
    districts: ["TX-02", "TX-07", "TX-08", "TX-09", "TX-10", "TX-18", "TX-22", "TX-29", "TX-36", "TX-38"],
    splitScore: 10,
    competitiveDistricts: 1,
    majorityParty: "D",
    hispanicPercent: 44.8,
    blackPercent: 20.7,
    urbanRural: "Urban",
    gerrymanderRisk: "High",
    packingCracking: "Both",
  },
  {
    name: "Dallas",
    population: 2613539,
    districts: ["TX-03", "TX-05", "TX-24", "TX-26", "TX-30", "TX-32", "TX-33"],
    splitScore: 7,
    competitiveDistricts: 0,
    majorityParty: "D",
    hispanicPercent: 40.2,
    blackPercent: 22.9,
    urbanRural: "Urban",
    gerrymanderRisk: "High",
    packingCracking: "Both",
  },
  {
    name: "Tarrant",
    population: 2110640,
    districts: ["TX-06", "TX-12", "TX-24", "TX-25", "TX-26", "TX-33"],
    splitScore: 6,
    competitiveDistricts: 0,
    majorityParty: "Swing",
    hispanicPercent: 29.1,
    blackPercent: 15.6,
    urbanRural: "Suburban",
    gerrymanderRisk: "High",
    packingCracking: "Cracked",
  },
  {
    name: "Bexar",
    population: 2009324,
    districts: ["TX-20", "TX-21", "TX-23", "TX-28", "TX-35"],
    splitScore: 5,
    competitiveDistricts: 0,
    majorityParty: "D",
    hispanicPercent: 60.2,
    blackPercent: 7.1,
    urbanRural: "Urban",
    gerrymanderRisk: "High",
    packingCracking: "Cracked",
  },
  {
    name: "Travis",
    population: 1290188,
    districts: ["TX-10", "TX-17", "TX-21", "TX-25", "TX-35", "TX-37"],
    splitScore: 6,
    competitiveDistricts: 0,
    majorityParty: "D",
    hispanicPercent: 34.5,
    blackPercent: 7.8,
    urbanRural: "Urban",
    gerrymanderRisk: "High",
    packingCracking: "Cracked",
  },
  {
    name: "Collin",
    population: 1064465,
    districts: ["TX-03", "TX-04", "TX-26"],
    splitScore: 3,
    competitiveDistricts: 0,
    majorityParty: "R",
    hispanicPercent: 16.3,
    blackPercent: 8.4,
    urbanRural: "Suburban",
    gerrymanderRisk: "Medium",
    packingCracking: "Neither",
  },
  {
    name: "Hidalgo",
    population: 870781,
    districts: ["TX-15", "TX-28", "TX-34"],
    splitScore: 3,
    competitiveDistricts: 1,
    majorityParty: "D",
    hispanicPercent: 92.0,
    blackPercent: 0.4,
    urbanRural: "Mixed",
    gerrymanderRisk: "Medium",
    packingCracking: "Packed",
  },
  {
    name: "Fort Bend",
    population: 822779,
    districts: ["TX-07", "TX-22"],
    splitScore: 2,
    competitiveDistricts: 1,
    majorityParty: "D",
    hispanicPercent: 25.1,
    blackPercent: 20.3,
    urbanRural: "Suburban",
    gerrymanderRisk: "Medium",
    packingCracking: "Neither",
  },
  {
    name: "El Paso",
    population: 865657,
    districts: ["TX-16", "TX-23"],
    splitScore: 2,
    competitiveDistricts: 0,
    majorityParty: "D",
    hispanicPercent: 82.2,
    blackPercent: 3.4,
    urbanRural: "Urban",
    gerrymanderRisk: "Medium",
    packingCracking: "Packed",
  },
  {
    name: "Williamson",
    population: 609017,
    districts: ["TX-10", "TX-17", "TX-31"],
    splitScore: 3,
    competitiveDistricts: 0,
    majorityParty: "R",
    hispanicPercent: 21.4,
    blackPercent: 7.9,
    urbanRural: "Suburban",
    gerrymanderRisk: "Medium",
    packingCracking: "Cracked",
  },
]

export default function CountyAnalysis() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterRisk, setFilterRisk] = useState<string>("all")
  const [filterType, setFilterType] = useState<string>("all")
  const [selectedCounty, setSelectedCounty] = useState<CountyData | null>(null)

  const filteredCounties = countyData.filter((county) => {
    const matchesSearch = county.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesRisk = filterRisk === "all" || county.gerrymanderRisk === filterRisk
    const matchesType = filterType === "all" || county.packingCracking === filterType
    return matchesSearch && matchesRisk && matchesType
  })

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "High":
        return "destructive"
      case "Medium":
        return "default"
      case "Low":
        return "secondary"
      default:
        return "secondary"
    }
  }

  const getPackingCrackingColor = (type: string) => {
    switch (type) {
      case "Packed":
        return "bg-red-100 text-red-800 border-red-300"
      case "Cracked":
        return "bg-orange-100 text-orange-800 border-orange-300"
      case "Both":
        return "bg-purple-100 text-purple-800 border-purple-300"
      case "Neither":
        return "bg-green-100 text-green-800 border-green-300"
      default:
        return "bg-gray-100 text-gray-800 border-gray-300"
    }
  }

  const totalSplitCounties = countyData.filter((c) => c.splitScore > 2).length
  const highRiskCounties = countyData.filter((c) => c.gerrymanderRisk === "High").length
  const avgSplitScore = (countyData.reduce((sum, c) => sum + c.splitScore, 0) / countyData.length).toFixed(1)

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Counties Analyzed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-600">{countyData.length}</div>
            <p className="text-sm text-gray-600">Major Texas counties</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Highly Split Counties</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-orange-600">{totalSplitCounties}</div>
            <p className="text-sm text-gray-600">Split into 3+ districts</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">High Risk Counties</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-red-600">{highRiskCounties}</div>
            <p className="text-sm text-gray-600">High gerrymandering risk</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Avg Split Score</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-purple-600">{avgSplitScore}</div>
            <p className="text-sm text-gray-600">Districts per county</p>
          </CardContent>
        </Card>
      </div>

      {/* Alert about county splitting */}
      <Alert className="border-red-200 bg-red-50">
        <Scissors className="h-4 w-4 text-red-600" />
        <AlertDescription className="text-red-800">
          <strong>2025 Redistricting Impact:</strong> The new maps signed in August 2025 further fragment urban
          counties. Harris County now split across 10 districts. Democratic-held seats in Dallas, Travis, and Harris
          counties have been redrawn to include more Republican-leaning voters. Latino Democrats fear
          underrepresentation due to these changes.
        </AlertDescription>
      </Alert>

      {/* Filters and Search */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="w-5 h-5" />
            County-Level Gerrymandering Analysis
          </CardTitle>
          <CardDescription>
            Examine how congressional districts split Texas counties and impact representation
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search counties..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={filterRisk} onValueChange={setFilterRisk}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Filter by risk" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Risk Levels</SelectItem>
                <SelectItem value="High">High Risk</SelectItem>
                <SelectItem value="Medium">Medium Risk</SelectItem>
                <SelectItem value="Low">Low Risk</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="Packed">Packed</SelectItem>
                <SelectItem value="Cracked">Cracked</SelectItem>
                <SelectItem value="Both">Both</SelectItem>
                <SelectItem value="Neither">Neither</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* County Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredCounties.map((county) => (
              <Card
                key={county.name}
                className={`cursor-pointer transition-all hover:shadow-md ${
                  selectedCounty?.name === county.name ? "ring-2 ring-blue-500" : ""
                }`}
                onClick={() => setSelectedCounty(county)}
              >
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-lg">{county.name} County</CardTitle>
                    <Badge variant={getRiskColor(county.gerrymanderRisk)}>{county.gerrymanderRisk} Risk</Badge>
                  </div>
                  <CardDescription>{county.population.toLocaleString()} residents</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Districts:</span>
                    <Badge variant="outline" className="font-mono">
                      {county.splitScore} districts
                    </Badge>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Pattern:</span>
                    <Badge className={`text-xs ${getPackingCrackingColor(county.packingCracking)}`}>
                      {county.packingCracking}
                    </Badge>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Competitive:</span>
                    <span className="text-sm font-mono">
                      {county.competitiveDistricts}/{county.splitScore}
                    </span>
                  </div>

                  <div className="text-xs text-gray-600">
                    {county.hispanicPercent.toFixed(1)}% Hispanic, {county.blackPercent.toFixed(1)}% Black
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Selected County Details */}
      {selectedCounty && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              {selectedCounty.name} County Detailed Analysis
            </CardTitle>
            <CardDescription>
              Population: {selectedCounty.population.toLocaleString()} | {selectedCounty.urbanRural} area
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* District Breakdown */}
              <div>
                <h4 className="font-semibold mb-3 flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  Congressional Districts
                </h4>
                <div className="space-y-2">
                  {selectedCounty.districts.map((district) => (
                    <div key={district} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                      <span className="font-medium">{district}</span>
                      <Badge variant="outline" className="text-xs">
                        Partial
                      </Badge>
                    </div>
                  ))}
                </div>
                <div className="mt-3 text-sm text-gray-600">
                  <strong>Split Score:</strong> {selectedCounty.splitScore}/10 (higher = more fragmented)
                </div>
              </div>

              {/* Demographics */}
              <div>
                <h4 className="font-semibold mb-3">Demographics</h4>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm">Hispanic</span>
                      <span className="text-sm font-mono">{selectedCounty.hispanicPercent.toFixed(1)}%</span>
                    </div>
                    <Progress value={selectedCounty.hispanicPercent} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm">Black</span>
                      <span className="text-sm font-mono">{selectedCounty.blackPercent.toFixed(1)}%</span>
                    </div>
                    <Progress value={selectedCounty.blackPercent} className="h-2" />
                  </div>
                  <div className="text-sm text-gray-600">
                    <strong>Classification:</strong> {selectedCounty.urbanRural}
                  </div>
                </div>
              </div>

              {/* Gerrymandering Analysis */}
              <div>
                <h4 className="font-semibold mb-3 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4" />
                  Gerrymandering Risk
                </h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Risk Level:</span>
                    <Badge variant={getRiskColor(selectedCounty.gerrymanderRisk)}>
                      {selectedCounty.gerrymanderRisk}
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Pattern:</span>
                    <Badge className={`text-xs ${getPackingCrackingColor(selectedCounty.packingCracking)}`}>
                      {selectedCounty.packingCracking}
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Competitive Districts:</span>
                    <span className="text-sm font-mono">
                      {selectedCounty.competitiveDistricts} of {selectedCounty.splitScore}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Pattern Explanation */}
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <h4 className="font-semibold text-blue-800 mb-2">{selectedCounty.packingCracking} Pattern Explanation</h4>
              <p className="text-sm text-blue-700">
                {selectedCounty.packingCracking === "Packed" &&
                  "This county's voters are concentrated into fewer districts than their population would suggest, potentially limiting their overall representation."}
                {selectedCounty.packingCracking === "Cracked" &&
                  "This county is split across many districts, potentially diluting the voting power of its communities."}
                {selectedCounty.packingCracking === "Both" &&
                  "This county shows signs of both packing (some areas concentrated) and cracking (other areas split), suggesting complex gerrymandering."}
                {selectedCounty.packingCracking === "Neither" &&
                  "This county's district boundaries appear relatively fair and don't show obvious signs of gerrymandering."}
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Methodology */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            Analysis Methodology
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-3">Metrics Explained</h4>
              <ul className="text-sm space-y-2 text-gray-700">
                <li>
                  <strong>Split Score:</strong> Number of congressional districts that intersect with the county
                </li>
                <li>
                  <strong>Packing:</strong> Concentrating similar voters into fewer districts
                </li>
                <li>
                  <strong>Cracking:</strong> Splitting communities across multiple districts
                </li>
                <li>
                  <strong>Risk Level:</strong> Based on split score, demographics, and voting patterns
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Key Findings</h4>
              <ul className="text-sm space-y-2 text-gray-700">
                <li>• Harris County now split into 10 districts (increased from 9)</li>
                <li>• Travis County targets Reps. Doggett and Casar</li>
                <li>• Dallas-area districts redrawn to target Reps. Veasey and Johnson</li>
                <li>• Urban Democratic voters increasingly packed and cracked</li>
                <li>• Minority-majority districts diluted with Republican-leaning voters</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
