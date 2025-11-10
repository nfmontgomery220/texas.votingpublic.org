"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { MapPin, Users, TrendingUp, AlertTriangle } from "lucide-react"
import DistrictMap from "./components/district-map"
import DemographicAnalysis from "./components/demographic-analysis"
import VotingPatterns from "./components/voting-patterns"
import GerrymanderingMetrics from "./components/gerrymandering-metrics"
import ActionCenter from "./components/action-center"
import CountyAnalysis from "./components/county-analysis"
import DataValidation from "./components/data-validation"

export default function TexasGerrymanderingAnalysis() {
  const [selectedDistrict, setSelectedDistrict] = useState<number | null>(null)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-red-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Texas Gerrymandering Analysis</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Examining congressional district boundaries, demographic patterns, and potential gerrymandering indicators
            in Texas
          </p>
          <div className="flex justify-center gap-4 mt-4">
            <Badge variant="outline" className="text-blue-600 border-blue-600">
              <MapPin className="w-4 h-4 mr-1" />
              38 Congressional Districts
            </Badge>
            <Badge variant="outline" className="text-green-600 border-green-600">
              <Users className="w-4 h-4 mr-1" />
              30M+ Residents
            </Badge>
            <Badge variant="outline" className="text-orange-600 border-orange-600">
              <TrendingUp className="w-4 h-4 mr-1" />
              Aug 2025 Redistricting
            </Badge>
          </div>
        </div>

        <Alert className="mb-8 border-red-200 bg-red-50">
          <AlertTriangle className="h-4 w-4 text-red-600" />
          <AlertDescription className="text-red-800">
            <strong>Breaking: New Maps Signed Into Law (Aug 29, 2025):</strong> Governor Abbott signed controversial new
            congressional maps designed to flip 5 Democratic seats to Republican in 2026. The mid-decade redistricting
            was prompted by President Trump. Civil rights groups have filed lawsuits alleging racial discrimination and
            vote dilution. Legal challenges are ongoing with hearings scheduled for October 2025.
          </AlertDescription>
        </Alert>

        {/* Main Analysis Tabs */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-7">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="validation">Validation</TabsTrigger>
            <TabsTrigger value="districts">District Map</TabsTrigger>
            <TabsTrigger value="counties">Counties</TabsTrigger>
            <TabsTrigger value="demographics">Demographics</TabsTrigger>
            <TabsTrigger value="voting">Voting Patterns</TabsTrigger>
            <TabsTrigger value="action">Take Action</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">Total Districts</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-blue-600">38</div>
                  <p className="text-sm text-gray-600">+2 from redistricting</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">Competitive Districts</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-green-600">3</div>
                  <p className="text-sm text-gray-600">Margin ≤ 5%</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">Majority-Minority</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-purple-600">12</div>
                  <p className="text-sm text-gray-600">Hispanic/Black majority</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">Efficiency Gap</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-red-600">8.2%</div>
                  <p className="text-sm text-gray-600">Above 7% threshold</p>
                </CardContent>
              </Card>
            </div>

            <GerrymanderingMetrics />
          </TabsContent>

          <TabsContent value="validation">
            <DataValidation />
          </TabsContent>

          <TabsContent value="districts">
            <DistrictMap selectedDistrict={selectedDistrict} onDistrictSelect={setSelectedDistrict} />
          </TabsContent>

          <TabsContent value="counties">
            <CountyAnalysis />
          </TabsContent>

          <TabsContent value="demographics">
            <DemographicAnalysis selectedDistrict={selectedDistrict} />
          </TabsContent>

          <TabsContent value="voting">
            <VotingPatterns selectedDistrict={selectedDistrict} />
          </TabsContent>

          <TabsContent value="action">
            <ActionCenter />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
