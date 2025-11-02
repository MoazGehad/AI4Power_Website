import { Card } from "@/components/ui/card";
import { CheckCircle, AlertCircle, Clock } from "lucide-react";

export default function JiraStatus() {
  const toolStats = [
    { name: "Powerflow", resolved: 45, pending: 8, inProgress: 12 },
    { name: "Test Genie", resolved: 38, pending: 5, inProgress: 9 },
    { name: "Analytics Suite", resolved: 32, pending: 10, inProgress: 7 },
    { name: "Integration Hub", resolved: 28, pending: 6, inProgress: 5 },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-bayoux to-blue-900 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Jira Tickets & Status</h1>
          <p className="text-lg text-gray-200">
            Track project progress and ticket status across all tools
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-16">
        {/* Summary Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <Card className="p-6 border-l-4 border-chartreuse">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-gray-600">
                  Total Resolved
                </p>
                <p className="text-3xl font-bold text-blue-bayoux mt-2">143</p>
              </div>
              <CheckCircle className="w-10 h-10 text-chartreuse" />
            </div>
          </Card>

          <Card className="p-6 border-l-4 border-yellow-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-gray-600">
                  In Progress
                </p>
                <p className="text-3xl font-bold text-blue-bayoux mt-2">33</p>
              </div>
              <Clock className="w-10 h-10 text-yellow-500" />
            </div>
          </Card>

          <Card className="p-6 border-l-4 border-red-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-gray-600">
                  Pending
                </p>
                <p className="text-3xl font-bold text-blue-bayoux mt-2">29</p>
              </div>
              <AlertCircle className="w-10 h-10 text-red-500" />
            </div>
          </Card>
        </div>

        {/* Embedded Dashboard */}
        <Card className="p-8 mb-12">
          <h2 className="text-2xl font-bold text-blue-bayoux mb-6">
            Live Jira Tickets Dashboard
          </h2>
          <div className="bg-gray-100 rounded-lg h-96 flex items-center justify-center">
            <div className="text-center">
              <div className="text-6xl mb-4">📋</div>
              <p className="text-gray-600 font-semibold">
                Google Sheet Embed
              </p>
              <p className="text-sm text-gray-500 mt-2">
                Live Jira ticket status will be displayed here
              </p>
            </div>
          </div>
          <p className="text-xs text-gray-500 mt-4">
            Placeholder for embedded Google Sheet showing real-time Jira ticket
            status, assignees, and due dates
          </p>
        </Card>

        {/* Tickets per Tool */}
        <Card className="p-8">
          <h2 className="text-2xl font-bold text-blue-bayoux mb-6">
            Tickets Summary by Tool
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">
                    Tool
                  </th>
                  <th className="text-center py-3 px-4 font-semibold text-gray-700">
                    Resolved
                  </th>
                  <th className="text-center py-3 px-4 font-semibold text-gray-700">
                    In Progress
                  </th>
                  <th className="text-center py-3 px-4 font-semibold text-gray-700">
                    Pending
                  </th>
                  <th className="text-center py-3 px-4 font-semibold text-gray-700">
                    Total
                  </th>
                </tr>
              </thead>
              <tbody>
                {toolStats.map((tool, idx) => (
                  <tr
                    key={idx}
                    className="border-b border-gray-100 hover:bg-gray-50"
                  >
                    <td className="py-4 px-4 font-semibold text-gray-900">
                      {tool.name}
                    </td>
                    <td className="py-4 px-4 text-center">
                      <span className="inline-flex items-center justify-center w-8 h-8 bg-green-100 text-green-700 rounded-full font-semibold">
                        {tool.resolved}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-center">
                      <span className="inline-flex items-center justify-center w-8 h-8 bg-yellow-100 text-yellow-700 rounded-full font-semibold">
                        {tool.inProgress}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-center">
                      <span className="inline-flex items-center justify-center w-8 h-8 bg-red-100 text-red-700 rounded-full font-semibold">
                        {tool.pending}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-center font-semibold text-blue-bayoux">
                      {tool.resolved + tool.inProgress + tool.pending}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}
