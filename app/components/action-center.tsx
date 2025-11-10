"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { ExternalLink, Users, FileText, Phone, Megaphone, Scale, Vote } from "lucide-react"

export default function ActionCenter() {
  const actionItems = [
    {
      category: "Contact Representatives",
      icon: <Phone className="w-5 h-5" />,
      actions: [
        {
          title: "Contact Your Representative",
          description: "Find and contact your current House representative",
          link: "https://www.house.gov/representatives/find-your-representative",
          priority: "high",
        },
        {
          title: "Contact Senators",
          description: "Reach out to Texas Senators about redistricting reform",
          link: "https://www.senate.gov/senators/senators-contact.htm",
          priority: "high",
        },
      ],
    },
    {
      category: "Legal Action",
      icon: <Scale className="w-5 h-5" />,
      actions: [
        {
          title: "Support 2025 Legal Challenges",
          description: "Civil rights groups are challenging the new maps in court - hearings scheduled October 2025",
          link: "https://www.brennancenter.org/our-work/research-reports/redistricting-litigation-roundup",
          priority: "high",
        },
        {
          title: "ACLU Texas",
          description: "Fighting racial discrimination in the new 2025 redistricting maps",
          link: "https://www.aclutx.org/",
          priority: "high",
        },
        {
          title: "Monitor Legal Progress",
          description: "Track ongoing lawsuits challenging the August 2025 maps",
          link: "https://www.texastribune.org/series/texas-redistricting-2025/",
          priority: "medium",
        },
      ],
    },
    {
      category: "Civic Engagement",
      icon: <Vote className="w-5 h-5" />,
      actions: [
        {
          title: "Register to Vote",
          description: "Ensure you're registered and help others register",
          link: "https://www.votetexas.gov/register-to-vote/",
          priority: "high",
        },
        {
          title: "Volunteer for Fair Maps",
          description: "Join organizations working for redistricting reform",
          link: "https://www.commoncause.org/texas/",
          priority: "medium",
        },
        {
          title: "Attend Town Halls",
          description: "Participate in local political meetings and forums",
          link: "#",
          priority: "medium",
        },
      ],
    },
    {
      category: "Education & Advocacy",
      icon: <Megaphone className="w-5 h-5" />,
      actions: [
        {
          title: "Share Information",
          description: "Educate others about gerrymandering and its impacts",
          link: "#",
          priority: "low",
        },
        {
          title: "Support Reform Organizations",
          description: "Donate to or volunteer with redistricting reform groups",
          link: "https://www.fairmaps.org/",
          priority: "medium",
        },
      ],
    },
  ]

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "destructive"
      case "medium":
        return "default"
      case "low":
        return "secondary"
      default:
        return "secondary"
    }
  }

  return (
    <div className="space-y-6">
      <Alert className="border-green-200 bg-green-50">
        <Users className="h-4 w-4 text-green-600" />
        <AlertDescription className="text-green-800">
          <strong>Your Voice Matters:</strong> Gerrymandering undermines democracy, but citizen action can drive change.
          Every contact with representatives, every vote, and every person you educate makes a difference.
        </AlertDescription>
      </Alert>

      <div className="grid gap-6">
        {actionItems.map((category, categoryIndex) => (
          <Card key={categoryIndex}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                {category.icon}
                {category.category}
              </CardTitle>
              <CardDescription>Take action to address gerrymandering in Texas</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {category.actions.map((action, actionIndex) => (
                  <div
                    key={actionIndex}
                    className="flex items-start justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="font-semibold">{action.title}</h4>
                        <Badge variant={getPriorityColor(action.priority)}>{action.priority} priority</Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-3">{action.description}</p>
                    </div>
                    <Button variant="outline" size="sm" asChild className="ml-4 bg-transparent">
                      <a href={action.link} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4 mr-1" />
                        Take Action
                      </a>
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5" />
            Key Resources
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <h4 className="font-semibold">Research & Data</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a
                    href="https://www.brennancenter.org/"
                    className="text-blue-600 hover:underline flex items-center gap-1"
                  >
                    <ExternalLink className="w-3 h-3" />
                    Brennan Center for Justice
                  </a>
                </li>
                <li>
                  <a
                    href="https://redistrictingdatahub.org/"
                    className="text-blue-600 hover:underline flex items-center gap-1"
                  >
                    <ExternalLink className="w-3 h-3" />
                    Redistricting Data Hub
                  </a>
                </li>
                <li>
                  <a
                    href="https://gerrymander.princeton.edu/"
                    className="text-blue-600 hover:underline flex items-center gap-1"
                  >
                    <ExternalLink className="w-3 h-3" />
                    Princeton Gerrymandering Project
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="font-semibold">Texas-Specific</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a
                    href="https://www.tlc.texas.gov/"
                    className="text-blue-600 hover:underline flex items-center gap-1"
                  >
                    <ExternalLink className="w-3 h-3" />
                    Texas Legislative Council
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.sos.state.tx.us/"
                    className="text-blue-600 hover:underline flex items-center gap-1"
                  >
                    <ExternalLink className="w-3 h-3" />
                    Texas Secretary of State
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.texastribune.org/series/texas-redistricting-2025/"
                    className="text-blue-600 hover:underline flex items-center gap-1"
                  >
                    <ExternalLink className="w-3 h-3" />
                    Texas Tribune Coverage
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
