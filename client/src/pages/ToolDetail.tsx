import { useRoute } from "wouter";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Download, MessageSquare, Users } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const toolsData: Record<
  string,
  {
    name: string;
    description: string;
    icon: string;
    fullDescription: string;
    useCases: string[];
    keyUsers: { name: string; role: string }[];
    faq: { question: string; answer: string }[];
  }
> = {
  powerflow: {
    name: "Powerflow",
    description: "Custom workflows & blocks creation tool",
    icon: "⚡",
    fullDescription:
      "Powerflow is a powerful automation tool that enables teams to create custom workflows and reusable blocks without coding. Design complex automation logic with an intuitive visual interface.",
    useCases: [
      "Automate repetitive testing tasks",
      "Create custom workflow blocks",
      "Integrate with existing systems",
      "Build scalable automation pipelines",
    ],
    keyUsers: [
      { name: "Ahmed S.", role: "Test Automation Engineer" },
      { name: "Sarah M.", role: "QA Lead" },
      { name: "Marcus J.", role: "DevOps Engineer" },
    ],
    faq: [
      {
        question: "How do I create a custom workflow?",
        answer:
          "Start by selecting a template or creating from scratch. Use the visual editor to drag and drop blocks, configure parameters, and connect them to create your workflow.",
      },
      {
        question: "Can I reuse blocks across projects?",
        answer:
          "Yes! Blocks can be saved to your library and reused across any project. This promotes consistency and reduces development time.",
      },
      {
        question: "What integrations are supported?",
        answer:
          "Powerflow supports integrations with Jira, GitHub, Azure DevOps, Slack, and many more. Check the documentation for the complete list.",
      },
    ],
  },
  "test-genie": {
    name: "Test Genie",
    description: "AI-powered test case generation",
    icon: "🧞",
    fullDescription:
      "Test Genie leverages advanced AI to automatically generate comprehensive test cases from requirements documents. Transform your SRS into ECU integration tests in minutes.",
    useCases: [
      "Generate test cases from requirements",
      "SRS to ECU automation",
      "Reduce manual testing effort",
      "Improve test coverage",
    ],
    keyUsers: [
      { name: "Lisa K.", role: "Test Engineer" },
      { name: "David P.", role: "QA Manager" },
      { name: "Emma R.", role: "Requirements Analyst" },
    ],
    faq: [
      {
        question: "How accurate is the AI-generated test cases?",
        answer:
          "Test Genie achieves 95%+ accuracy in generating relevant test cases. All generated cases are reviewed and can be customized before execution.",
      },
      {
        question: "What file formats are supported?",
        answer:
          "We support PDF, Word, Excel, and plain text requirements documents. The AI analyzes the content and generates appropriate test cases.",
      },
      {
        question: "Can I customize generated test cases?",
        answer:
          "Absolutely! All generated test cases can be edited, combined, or deleted. You have full control over the final test suite.",
      },
    ],
  },
};

export default function ToolDetail() {
  const [match, params] = useRoute("/tools/:toolId");
  const toolId = params?.toolId as string;
  const tool = toolsData[toolId];

  if (!tool) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Tool Not Found
          </h1>
          <Link href="/tools">
            <a>
              <Button className="bg-chartreuse text-blue-bayoux hover:bg-lime-500">
                Back to Tools
              </Button>
            </a>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="py-20 bg-gradient-to-r from-blue-300 to-blue-700 text-white">
        <div className="container mx-auto px-4">
          <Link href="/tools">
            <a className="inline-flex items-center gap-2 text-white hover:text-chartreuse mb-6">
              <ArrowLeft className="w-4 h-4" />
              Back to Tools
            </a>
          </Link>
          <div className="flex items-center gap-4">
            <div className="text-6xl">{tool.icon}</div>
            <div>
              <h1 className="text-4xl font-bold">{tool.name}</h1>
              <p className="text-gray-100 mt-4">{tool.fullDescription}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="md:col-span-2 space-y-8">
            {/* Use Cases */}
            <Card className="p-8">
              <h2 className="text-2xl font-bold text-blue-bayoux mb-4">
                Use Cases
              </h2>
              <ul className="space-y-3">
                {tool.useCases.map((useCase, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="text-chartreuse font-bold mt-1">✓</span>
                    <span className="text-gray-700">{useCase}</span>
                  </li>
                ))}
              </ul>
            </Card>

            {/* Tutorial Video Placeholder */}
            <Card className="p-8">
              <h2 className="text-2xl font-bold text-blue-bayoux mb-4">
                Tutorial Video
              </h2>
              <div className="bg-gray-200 rounded-lg h-96 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">🎥</div>
                  <p className="text-gray-600 font-semibold">
                    Tutorial video coming soon
                  </p>
                </div>
              </div>
            </Card>

            {/* FAQ */}
            <Card className="p-8">
              <h2 className="text-2xl font-bold text-blue-bayoux mb-6">
                Frequently Asked Questions
              </h2>
              <Accordion type="single" collapsible className="w-full">
                {tool.faq.map((item, idx) => (
                  <AccordionItem key={idx} value={`item-${idx}`}>
                    <AccordionTrigger className="text-left font-semibold text-gray-900 hover:text-chartreuse">
                      {item.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-700">
                      {item.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Download Section */}
            <Card className="p-6">
              <h3 className="font-bold text-lg text-blue-bayoux mb-4">
                Get Started
              </h3>
              <Button className="w-full bg-chartreuse text-blue-bayoux hover:bg-lime-500 font-semibold mb-3">
                <Download className="w-4 h-4 mr-2" />
                Download Package
              </Button>
              <Button variant="outline" className="w-full">
                View Documentation
              </Button>
            </Card>

            {/* Key Users */}
            <Card className="p-6">
              <h3 className="font-bold text-lg text-blue-bayoux mb-4 flex items-center gap-2">
                <Users className="w-5 h-5" />
                Key Users
              </h3>
              <div className="space-y-4">
                {tool.keyUsers.map((user, idx) => (
                  <div key={idx} className="border-l-2 border-chartreuse pl-4">
                    <p className="font-semibold text-gray-900">{user.name}</p>
                    <p className="text-sm text-gray-600">{user.role}</p>
                  </div>
                ))}
              </div>
            </Card>

            {/* Reviews */}
            <Card className="p-6">
              <h3 className="font-bold text-lg text-blue-bayoux mb-4 flex items-center gap-2">
                <MessageSquare className="w-5 h-5" />
                Reviews
              </h3>
              <div className="space-y-4">
                <div className="bg-gray-50 rounded p-4">
                  <div className="flex gap-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="text-yellow-400">
                        ★
                      </span>
                    ))}
                  </div>
                  <p className="text-sm text-gray-700">
                    "Excellent tool that saved us hours of manual testing!"
                  </p>
                  <p className="text-xs text-gray-500 mt-2">- Ahmed S.</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
