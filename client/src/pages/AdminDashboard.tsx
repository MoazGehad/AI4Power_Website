import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/_core/hooks/useAuth";
import { useLocation } from "wouter";
import { Plus, Edit2, Trash2, Eye } from "lucide-react";

export default function AdminDashboard() {
  const { user, isAuthenticated } = useAuth();
  const [location, navigate] = useLocation();
  const [activeTab, setActiveTab] = useState("tools");

  // Check if user is admin
  if (!isAuthenticated || user?.role !== "admin") {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Access Denied
          </h1>
          <p className="text-gray-600 mb-6">
            You need admin privileges to access this page.
          </p>
          <Button
            onClick={() => navigate("/")}
            className="bg-chartreuse text-blue-bayoux hover:bg-lime-500"
          >
            Back to Home
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-blue-bayoux text-white py-8 border-b-4 border-chartreuse">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <p className="text-gray-300 mt-2">Manage content and portal settings</p>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-8">
            <TabsTrigger value="tools">Tools</TabsTrigger>
            <TabsTrigger value="kpis">KPIs</TabsTrigger>
            <TabsTrigger value="training">Training</TabsTrigger>
            <TabsTrigger value="news">News</TabsTrigger>
          </TabsList>

          {/* Tools Management */}
          <TabsContent value="tools">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-blue-bayoux">
                  Manage Tools
                </h2>
                <Button className="bg-chartreuse text-blue-bayoux hover:bg-lime-500 font-semibold">
                  <Plus className="w-4 h-4 mr-2" />
                  Add New Tool
                </Button>
              </div>

              <div className="space-y-4">
                {[
                  {
                    id: 1,
                    name: "Powerflow",
                    status: "Published",
                    users: 156,
                  },
                  {
                    id: 2,
                    name: "Test Genie",
                    status: "Published",
                    users: 89,
                  },
                ].map((tool) => (
                  <div
                    key={tool.id}
                    className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200"
                  >
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {tool.name}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {tool.users} active users
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">
                        {tool.status}
                      </span>
                      <Button variant="outline" size="sm">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="outline" size="sm">
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* KPIs Management */}
          <TabsContent value="kpis">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-blue-bayoux">
                  Manage KPIs
                </h2>
                <Button className="bg-chartreuse text-blue-bayoux hover:bg-lime-500 font-semibold">
                  <Plus className="w-4 h-4 mr-2" />
                  Add KPI
                </Button>
              </div>

              <div className="space-y-4">
                {[
                  { id: 1, name: "Tools Developed", value: "12", unit: "tools" },
                  { id: 2, name: "Teams Supported", value: "24", unit: "teams" },
                  {
                    id: 3,
                    name: "Automation Hours Saved",
                    value: "1,240",
                    unit: "hours",
                  },
                ].map((kpi) => (
                  <div
                    key={kpi.id}
                    className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200"
                  >
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {kpi.name}
                      </h3>
                      <p className="text-sm text-gray-600">
                        Current value: {kpi.value} {kpi.unit}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm">
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* Training Management */}
          <TabsContent value="training">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-blue-bayoux">
                  Manage Training Sessions
                </h2>
                <Button className="bg-chartreuse text-blue-bayoux hover:bg-lime-500 font-semibold">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Session
                </Button>
              </div>

              <div className="space-y-4">
                {[
                  {
                    id: 1,
                    title: "Prompt Engineering 101",
                    date: "2024-11-15",
                    attendees: 45,
                  },
                  {
                    id: 2,
                    title: "AI Workflow Design",
                    date: "2024-11-22",
                    attendees: 32,
                  },
                ].map((session) => (
                  <div
                    key={session.id}
                    className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200"
                  >
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {session.title}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {session.date} • {session.attendees} attendees
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm">
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* News Management */}
          <TabsContent value="news">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-blue-bayoux">
                  Manage News & Updates
                </h2>
                <Button className="bg-chartreuse text-blue-bayoux hover:bg-lime-500 font-semibold">
                  <Plus className="w-4 h-4 mr-2" />
                  Add News
                </Button>
              </div>

              <div className="space-y-4">
                {[
                  {
                    id: 1,
                    title: "Powerflow v2.0 Released",
                    type: "release",
                    date: "2024-11-10",
                  },
                  {
                    id: 2,
                    title: "Test Genie Saves 500+ Hours",
                    type: "success",
                    date: "2024-11-08",
                  },
                ].map((news) => (
                  <div
                    key={news.id}
                    className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200"
                  >
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {news.title}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {news.type} • {news.date}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="outline" size="sm">
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
