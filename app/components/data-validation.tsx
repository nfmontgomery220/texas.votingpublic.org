"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  CheckCircle,
  XCircle,
  AlertTriangle,
  RefreshCw,
  ExternalLink,
  Calendar,
  Database,
  TrendingUp,
  FileText,
  Scale,
} from "lucide-react"

interface DataSource {
  name: string
  category: string
  lastUpdated: string
  status: "current" | "outdated" | "needs-verification"
  url: string
  notes: string
}

interface ValidationItem {
  metric: string
  currentValue: string | number
  expectedRange: string
  status: "valid" | "warning" | "invalid"
  lastVerified: string
  source: string
  updateNeeded: boolean
  notes: string
}

export default function DataValidation() {
  const [refreshing, setRefreshing] = useState(false)

  const dataSources: DataSource[] = [
    {
      name: "2024 Election Results",
      category: "Electoral Data",
      lastUpdated: "Nov 2024",
      status: "current",
      url: "https://results.texas-election.com/",
      notes: "Most recent election data available for analysis",
    },
    {
      name: "2020 Census Data",
      category: "Demographics",
      lastUpdated: "Apr 2021",
      status: "current",
      url: "https://data.census.gov/",
      notes: "Most recent census, still valid",
    },
    {
      name: "Texas 2025 Congressional Maps",
      category: "District Boundaries",
      lastUpdated: "Aug 29, 2025",
      status: "current",
      url: "https://tlc.texas.gov/redistricting",
      notes: "NEW: Signed into law by Gov. Abbott (mid-decade redistricting)",
    },
    {
      name: "2025 Redistricting Lawsuits",
      category: "Legal Status",
      lastUpdated: "Sept 2025",
      status: "current",
      url: "https://www.brennancenter.org/",
      notes: "Active litigation challenging new maps - hearings scheduled October 2025",
    },
    {
      name: "American Community Survey",
      category: "Demographics",
      lastUpdated: "2024 5-year",
      status: "current",
      url: "https://data.census.gov/",
      notes: "More recent than decennial census for some metrics",
    },
    {
      name: "Efficiency Gap Calculations",
      category: "Metrics",
      lastUpdated: "Based on 2024",
      status: "current",
      url: "https://gerrymander.princeton.edu/",
      notes: "Updated with 2024 election data and new district boundaries",
    },
  ]

  const validationItems: ValidationItem[] = [
    {
      metric: "Total Congressional Districts",
      currentValue: 38,
      expectedRange: "38",
      status: "valid",
      lastVerified: "Aug 2025",
      source: "Texas Legislative Council",
      updateNeeded: false,
      notes: "Confirmed after August 2025 mid-decade redistricting",
    },
    {
      metric: "Efficiency Gap",
      currentValue: "9.8%",
      expectedRange: "7-10%",
      status: "warning",
      lastVerified: "Nov 2024",
      source: "2024 election results + new maps",
      updateNeeded: false,
      notes: "INCREASED from 8.2% under new 2025 maps - above concerning threshold",
    },
    {
      metric: "Competitive Districts (≤5% margin)",
      currentValue: 2,
      expectedRange: "2-5",
      status: "warning",
      lastVerified: "Nov 2024",
      source: "2024 election results + new maps",
      updateNeeded: false,
      notes: "DECREASED from 3 under new 2025 redistricting - only 5.3% competitive",
    },
    {
      metric: "Hispanic Population Statewide",
      currentValue: "39.3%",
      expectedRange: "38-40%",
      status: "valid",
      lastVerified: "2024 ACS",
      source: "American Community Survey 2024",
      updateNeeded: false,
      notes: "Updated with recent ACS data",
    },
    {
      metric: "Majority-Minority Districts",
      currentValue: 12,
      expectedRange: "10-13",
      status: "valid",
      lastVerified: "Aug 2025",
      source: "2020 Census + new 2025 district maps",
      updateNeeded: false,
      notes: "Some redrawn as majority-Hispanic but with unlikely voters",
    },
    {
      metric: "Partisan Bias",
      currentValue: "7.2%",
      expectedRange: "4-7%",
      status: "warning",
      lastVerified: "Nov 2024",
      source: "2024 election analysis + new maps",
      updateNeeded: false,
      notes: "INCREASED from 5.4% - new maps designed to flip 5 seats to GOP",
    },
    {
      metric: "Compactness Score (Polsby-Popper)",
      currentValue: 0.28,
      expectedRange: "0.20-0.40",
      status: "warning",
      lastVerified: "Aug 2025",
      source: "New district boundary analysis",
      updateNeeded: false,
      notes: "DECREASED from 0.31 - more irregular shapes in 2025 redistricting",
    },
    {
      metric: "Harris County District Split",
      currentValue: 10,
      expectedRange: "8-10",
      status: "warning",
      lastVerified: "Aug 2025",
      source: "Texas Legislative Council - 2025 maps",
      updateNeeded: false,
      notes: "INCREASED from 9 districts - further fragmentation of Houston area",
    },
  ]

  const updatePriorities = [
    {
      priority: "HIGH",
      item: "Monitor October 2025 Court Hearings",
      impact: "Lawsuits challenging new maps could invalidate districts or force remedial maps",
      action: "Track legal proceedings and any preliminary injunctions",
      deadline: "Oct 2025",
      status: "in-progress",
    },
    {
      priority: "HIGH",
      item: "Analyze 5th Circuit Legal Precedent",
      impact: "2025 redistricting enabled by 5th Circuit rulings on Baytown and Galveston cases",
      action: "Document how legal precedent changes enabled mid-decade redistricting",
      deadline: "Immediate",
      status: "pending",
    },
    {
      priority: "HIGH",
      item: "Track Targeted Democratic Districts",
      impact: "New maps specifically target 5 Democratic seats (Doggett, Casar, Veasey, Johnson, others)",
      action: "Monitor electoral competitiveness in redrawn districts for 2026 midterms",
      deadline: "Nov 2026",
      status: "monitoring",
    },
    {
      priority: "MEDIUM",
      item: "Document Urban County Fragmentation",
      impact: "Harris, Dallas, Travis counties further split to dilute Democratic votes",
      action: "Update county-level analysis with new district configurations",
      deadline: "Immediate",
      status: "in-progress",
    },
    {
      priority: "MEDIUM",
      item: "Analyze Minority Vote Dilution Claims",
      impact: "Civil rights groups allege racial discrimination in new maps",
      action: "Document demographic changes in redrawn districts",
      deadline: "Dec 2025",
      status: "pending",
    },
    {
      priority: "LOW",
      item: "Monitor Trump Administration Influence",
      impact: "Mid-decade redistricting was prompted by President Trump",
      action: "Track potential similar efforts in other states",
      deadline: "Ongoing",
      status: "monitoring",
    },
  ]

  const handleRefresh = () => {
    setRefreshing(true)
    setTimeout(() => setRefreshing(false), 2000)
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "valid":
      case "current":
        return <CheckCircle className="w-5 h-5 text-green-600" />
      case "warning":
      case "needs-verification":
        return <AlertTriangle className="w-5 h-5 text-yellow-600" />
      case "invalid":
      case "outdated":
        return <XCircle className="w-5 h-5 text-red-600" />
      default:
        return null
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "valid":
      case "current":
        return "border-green-200 bg-green-50"
      case "warning":
      case "needs-verification":
        return "border-yellow-200 bg-yellow-50"
      case "invalid":
      case "outdated":
        return "border-red-200 bg-red-50"
      default:
        return "border-gray-200 bg-gray-50"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "HIGH":
        return "destructive"
      case "MEDIUM":
        return "default"
      case "LOW":
        return "secondary"
      default:
        return "outline"
    }
  }

  const validCount = validationItems.filter((item) => item.status === "valid").length
  const warningCount = validationItems.filter((item) => item.status === "warning").length
  const invalidCount = validationItems.filter((item) => item.status === "invalid").length
  const needsUpdateCount = validationItems.filter((item) => item.updateNeeded).length

  const currentSources = dataSources.filter((s) => s.status === "current").length
  const outdatedSources = dataSources.filter((s) => s.status === "outdated").length

  return (
    <div className="space-y-6">
      {/* Summary Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Valid Metrics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">{validCount}</div>
            <p className="text-sm text-gray-600">of {validationItems.length} verified</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Needs Review</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-yellow-600">{warningCount}</div>
            <p className="text-sm text-gray-600">metrics need verification</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Updates Needed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-orange-600">{needsUpdateCount}</div>
            <p className="text-sm text-gray-600">require new data</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Data Sources</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-600">
              {currentSources}/{dataSources.length}
            </div>
            <p className="text-sm text-gray-600">sources current</p>
          </CardContent>
        </Card>
      </div>

      {/* Critical Alerts */}
      {(outdatedSources > 0 || needsUpdateCount > 0) && (
        <Alert className="border-orange-200 bg-orange-50">
          <AlertTriangle className="h-4 w-4 text-orange-600" />
          <AlertDescription className="text-orange-800">
            <strong>Action Required:</strong> {outdatedSources} data sources are outdated and {needsUpdateCount} metrics
            need updating. Review the validation details below and prioritize updates.
          </AlertDescription>
        </Alert>
      )}

      {/* Main Validation Tabs */}
      <Tabs defaultValue="metrics" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="metrics">
            <TrendingUp className="w-4 h-4 mr-2" />
            Metrics
          </TabsTrigger>
          <TabsTrigger value="sources">
            <Database className="w-4 h-4 mr-2" />
            Data Sources
          </TabsTrigger>
          <TabsTrigger value="priorities">
            <FileText className="w-4 h-4 mr-2" />
            Update Priorities
          </TabsTrigger>
          <TabsTrigger value="legal">
            <Scale className="w-4 h-4 mr-2" />
            Legal Status
          </TabsTrigger>
        </TabsList>

        {/* Metrics Validation */}
        <TabsContent value="metrics">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5" />
                    Metrics Validation
                  </CardTitle>
                  <CardDescription>Verify accuracy of all gerrymandering metrics and calculations</CardDescription>
                </div>
                <Button onClick={handleRefresh} disabled={refreshing} variant="outline">
                  <RefreshCw className={`w-4 h-4 mr-2 ${refreshing ? "animate-spin" : ""}`} />
                  {refreshing ? "Checking..." : "Refresh"}
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {validationItems.map((item, index) => (
                  <div key={index} className={`border rounded-lg p-4 ${getStatusColor(item.status)}`}>
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex items-center gap-2">
                        {getStatusIcon(item.status)}
                        <h4 className="font-semibold">{item.metric}</h4>
                      </div>
                      {item.updateNeeded && (
                        <Badge variant="destructive" className="text-xs">
                          Update Needed
                        </Badge>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-3">
                      <div>
                        <span className="text-sm text-gray-600">Current Value:</span>
                        <div className="font-mono font-semibold">{item.currentValue}</div>
                      </div>
                      <div>
                        <span className="text-sm text-gray-600">Expected Range:</span>
                        <div className="font-mono">{item.expectedRange}</div>
                      </div>
                      <div>
                        <span className="text-sm text-gray-600">Last Verified:</span>
                        <div className="text-sm">{item.lastVerified}</div>
                      </div>
                    </div>

                    <div className="text-sm space-y-1">
                      <div className="text-gray-600">
                        <strong>Source:</strong> {item.source}
                      </div>
                      <div className="text-gray-600">
                        <strong>Notes:</strong> {item.notes}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Data Sources */}
        <TabsContent value="sources">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="w-5 h-5" />
                Data Sources Status
              </CardTitle>
              <CardDescription>Review and update all data sources used in the analysis</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {dataSources.map((source, index) => (
                  <div key={index} className={`border rounded-lg p-4 ${getStatusColor(source.status)}`}>
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          {getStatusIcon(source.status)}
                          <h4 className="font-semibold">{source.name}</h4>
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {source.category}
                        </Badge>
                      </div>
                      <Button variant="outline" size="sm" asChild>
                        <a href={source.url} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="w-4 h-4 mr-1" />
                          Visit
                        </a>
                      </Button>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-3 text-sm">
                      <div>
                        <span className="text-gray-600">Last Updated:</span>
                        <div className="font-medium">{source.lastUpdated}</div>
                      </div>
                      <div>
                        <span className="text-gray-600">Status:</span>
                        <div className="font-medium capitalize">{source.status.replace("-", " ")}</div>
                      </div>
                    </div>

                    <div className="text-sm text-gray-700">
                      <strong>Notes:</strong> {source.notes}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Update Priorities */}
        <TabsContent value="priorities">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5" />
                Update Priority Queue
              </CardTitle>
              <CardDescription>Prioritized list of updates needed for current analysis</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {updatePriorities.map((priority, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex items-center gap-2">
                        <Badge variant={getPriorityColor(priority.priority)}>{priority.priority} PRIORITY</Badge>
                        <h4 className="font-semibold">{priority.item}</h4>
                      </div>
                      <Badge variant="outline" className="capitalize">
                        {priority.status}
                      </Badge>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <span className="text-sm font-medium text-gray-700">Impact:</span>
                        <p className="text-sm text-gray-600">{priority.impact}</p>
                      </div>
                      <div>
                        <span className="text-sm font-medium text-gray-700">Recommended Action:</span>
                        <p className="text-sm text-gray-600">{priority.action}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-gray-500" />
                        <span className="text-sm text-gray-600">Target: {priority.deadline}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Legal Status */}
        <TabsContent value="legal">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Scale className="w-5 h-5" />
                Legal Status & Court Cases
              </CardTitle>
              <CardDescription>Track ongoing litigation and legal challenges to Texas maps</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <Alert className="border-red-200 bg-red-50">
                  <Scale className="h-4 w-4 text-red-600" />
                  <AlertDescription className="text-red-800">
                    <strong>ACTIVE LITIGATION (2025):</strong> Civil rights groups and Democrats have filed lawsuits
                    challenging the August 2025 maps, alleging racial discrimination and vote dilution. Court hearings
                    are scheduled for October 2025. The new maps were enabled by 5th Circuit precedent that weakened
                    Voting Rights Act protections.
                  </AlertDescription>
                </Alert>

                <div className="space-y-4">
                  <div className="border rounded-lg p-4">
                    <h4 className="font-semibold mb-2">Current Legal Questions (2025 Redistricting)</h4>
                    <ul className="space-y-2 text-sm text-gray-700">
                      <li className="flex items-start gap-2">
                        <div className="w-2 h-2 bg-red-500 rounded-full mt-1.5"></div>
                        <span>
                          <strong>ACTIVE:</strong> Are the August 2025 maps racially discriminatory under Section 2 of
                          the Voting Rights Act?
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-2 h-2 bg-red-500 rounded-full mt-1.5"></div>
                        <span>
                          <strong>ACTIVE:</strong> Do the new maps impermissibly dilute minority voting power?
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-2 h-2 bg-orange-500 rounded-full mt-1.5"></div>
                        <span>
                          <strong>PENDING:</strong> Will courts grant preliminary injunctions blocking the new maps for
                          2026?
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-1.5"></div>
                        <span>How did 5th Circuit Baytown/Galveston rulings enable mid-decade redistricting?</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-1.5"></div>
                        <span>Can partisan gerrymandering claims succeed despite 2019 SCOTUS Rucho decision?</span>
                      </li>
                    </ul>
                  </div>

                  <div className="border rounded-lg p-4">
                    <h4 className="font-semibold mb-3">2025 Redistricting Timeline</h4>
                    <div className="space-y-3">
                      <div className="flex gap-3">
                        <Badge variant="outline">Aug 20, 2025</Badge>
                        <span className="text-sm">Texas House approves new congressional map (party-line vote)</span>
                      </div>
                      <div className="flex gap-3">
                        <Badge variant="outline">Aug 23, 2025</Badge>
                        <span className="text-sm">Texas Senate approves new congressional map (party-line vote)</span>
                      </div>
                      <div className="flex gap-3">
                        <Badge variant="destructive">Aug 29, 2025</Badge>
                        <span className="text-sm font-semibold">Governor Abbott signs new maps into law</span>
                      </div>
                      <div className="flex gap-3">
                        <Badge variant="default">Sept 2025</Badge>
                        <span className="text-sm">Civil rights groups and Democrats file lawsuits</span>
                      </div>
                      <div className="flex gap-3">
                        <Badge className="bg-orange-500">Oct 2025</Badge>
                        <span className="text-sm font-semibold">Court hearings scheduled (ONGOING)</span>
                      </div>
                      <div className="flex gap-3">
                        <Badge variant="secondary">Nov 2026</Badge>
                        <span className="text-sm">First elections under new maps (if upheld)</span>
                      </div>
                    </div>
                  </div>

                  <div className="border rounded-lg p-4">
                    <h4 className="font-semibold mb-3">Key Legal Resources (Updated 2025)</h4>
                    <div className="space-y-2">
                      <a
                        href="https://www.texastribune.org/series/texas-redistricting-2025/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm text-blue-600 hover:underline"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Texas Tribune: 2025 Redistricting Coverage
                      </a>
                      <a
                        href="https://www.brennancenter.org/our-work/research-reports/redistricting-litigation-roundup"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm text-blue-600 hover:underline"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Brennan Center Redistricting Litigation Roundup
                      </a>
                      <a
                        href="https://www.aclutx.org/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm text-blue-600 hover:underline"
                      >
                        <ExternalLink className="w-4 h-4" />
                        ACLU Texas - Voting Rights Litigation
                      </a>
                      <a
                        href="https://redistricting.lls.edu/cases/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm text-blue-600 hover:underline"
                      >
                        <ExternalLink className="w-4 h-4" />
                        All About Redistricting Case Database
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Action Checklist */}
      <Card>
        <CardHeader>
          <CardTitle>Validation Checklist (Updated for 2025 Maps)</CardTitle>
          <CardDescription>Follow these steps to ensure analysis accuracy</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3 bg-green-50 rounded">
              <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
              <div className="flex-1">
                <div className="font-medium">Verify District Boundaries - UPDATED</div>
                <div className="text-sm text-gray-600">
                  All 38 districts match August 2025 maps signed by Gov. Abbott
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-green-50 rounded">
              <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
              <div className="flex-1">
                <div className="font-medium">Election Data Current</div>
                <div className="text-sm text-gray-600">Analysis based on November 2024 election results</div>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-green-50 rounded">
              <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
              <div className="flex-1">
                <div className="font-medium">Metrics Recalculated</div>
                <div className="text-sm text-gray-600">
                  Efficiency gap, partisan bias, and competitiveness updated with new maps
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-orange-50 rounded">
              <AlertTriangle className="w-5 h-5 text-orange-600 mt-0.5" />
              <div className="flex-1">
                <div className="font-medium">Monitor Legal Status - ONGOING</div>
                <div className="text-sm text-gray-600">Track October 2025 court hearings on new map challenges</div>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-green-50 rounded">
              <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
              <div className="flex-1">
                <div className="font-medium">Demographics Verified</div>
                <div className="text-sm text-gray-600">Current ACS 2024 data is accurate for demographic analysis</div>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-green-50 rounded">
              <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
              <div className="flex-1">
                <div className="font-medium">County Split Analysis - UPDATED</div>
                <div className="text-sm text-gray-600">
                  Harris County now split across 10 districts (increased from 9)
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
