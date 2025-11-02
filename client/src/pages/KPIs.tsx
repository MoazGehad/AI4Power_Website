import { Card } from "@/components/ui/card";
import { TrendingUp } from "lucide-react";

export default function KPIs() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-bayoux to-blue-900 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">KPIs & Analytics</h1>
          <p className="text-lg text-gray-200">
            Monitor team performance and AI efficiency metrics
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-16">
        {/* Key Metrics */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <Card className="p-6 bg-gradient-to-br from-chartreuse to-lime-500 text-blue-bayoux">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold opacity-80">
                  Tools Developed
                </p>
                <p className="text-3xl font-bold mt-2">12</p>
              </div>
              <TrendingUp className="w-10 h-10 opacity-50" />
            </div>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-blue-bayoux to-blue-900 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold opacity-80">
                  Teams Supported
                </p>
                <p className="text-3xl font-bold mt-2">24</p>
              </div>
              <TrendingUp className="w-10 h-10 opacity-50" />
            </div>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-gray-700 to-gray-900 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold opacity-80">
                  Automation Hours Saved
                </p>
                <p className="text-3xl font-bold mt-2">1,240</p>
              </div>
              <TrendingUp className="w-10 h-10 opacity-50" />
            </div>
          </Card>
        </div>

        {/* Dashboards Section */}
        <div className="space-y-8">
          {/* KPIs per Agent Dashboard */}
          <Card className="p-8">
            <h2 className="text-2xl font-bold text-blue-bayoux mb-6">
              KPIs per Agent / Month
            </h2>
            <div className="bg-gray-100 rounded-lg h-96 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">📊</div>
                <p className="text-gray-600 font-semibold">
                  Google Dashboard Embed
                </p>
                <p className="text-sm text-gray-500 mt-2">
                  Team performance analytics will be displayed here
                </p>
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-4">
              Placeholder for embedded Google Sheets/Dashboard showing KPI metrics
              per agent and monthly trends
            </p>
          </Card>

          {/* Department-level Metrics */}
          <Card className="p-8">
            <h2 className="text-2xl font-bold text-blue-bayoux mb-6">
              Department-level AI Efficiency Metrics
            </h2>
            <div className="bg-gray-100 rounded-lg h-96 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">📈</div>
                <p className="text-gray-600 font-semibold">
                  Google Dashboard Embed
                </p>
                <p className="text-sm text-gray-500 mt-2">
                  Overall efficiency metrics will be displayed here
                </p>
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-4">
              Placeholder for embedded Google Dashboard showing department-level
              AI efficiency, tool usage, and growth trends
            </p>
          </Card>

          {/* Usage Growth Trends */}
          <Card className="p-8">
            <h2 className="text-2xl font-bold text-blue-bayoux mb-6">
              Usage Growth Trends
            </h2>
            <div className="bg-gray-100 rounded-lg h-96 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">📉</div>
                <p className="text-gray-600 font-semibold">
                  Interactive Chart
                </p>
                <p className="text-sm text-gray-500 mt-2">
                  Growth trends visualization will be displayed here
                </p>
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-4">
              Interactive chart showing usage growth trends over time
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}
