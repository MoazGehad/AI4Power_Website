import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

const toolsData: Record<
  string,
  {
    id: string;
    name: string;
    description: string;
    icon: string;
  }
> = {
  powerflow: {
    id: "powerflow",
    name: "Powerflow",
    description: "Custom workflows & blocks creation tool",
    icon: "⚡",
  },
  "test-genie": {
    id: "test-genie",
    name: "Test Genie",
    description: "AI-powered test case generation",
    icon: "🧞",
  },
};

const tools = Object.values(toolsData);

export default function Tools() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-bayoux to-blue-900 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">AI Tools</h1>
          <p className="text-lg text-gray-200">
            Explore our suite of AI-powered tools designed to enhance productivity
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="space-y-12">
          {tools.map((tool) => (
            <div key={tool.id} className="flex flex-col md:flex-row items-center gap-8 p-8 border rounded-lg hover:shadow-lg transition-shadow">
              {/* Image Placeholder */}
              <div className="w-full md:w-1/3">
                <div className="bg-gray-200 h-64 rounded-lg flex items-center justify-center">
                  <p className="text-gray-500">Screenshot</p>
                </div>
              </div>
              {/* Tool Details */}
              <div className="w-full md:w-2/3">
                <div className="text-5xl mb-4">{tool.icon || "⚙️"}</div>
                <h2 className="text-2xl font-bold mb-3 text-blue-bayoux">
                  {tool.name}
                </h2>
                <p className="text-gray-600 mb-6">{tool.description}</p>
                <Link href={`/tools/${tool.id}`}>
                  <div>
                    <Button className="w-full bg-chartreuse text-blue-bayoux hover:bg-lime-500 font-semibold">
                      Explore <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}