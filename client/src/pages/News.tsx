import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, MessageCircle, Share2, Lightbulb } from "lucide-react";

const newsItems = [
  {
    id: 1,
    type: "release",
    title: "Powerflow v2.0 Released",
    description:
      "Major update with improved UI, new block types, and enhanced performance",
    date: "2024-11-10",
    author: "Product Team",
    likes: 24,
    comments: 8,
  },
  {
    id: 2,
    type: "success",
    title: "Test Genie Saves 500+ Hours",
    description:
      "Success story: How our QA team reduced manual testing time by 60% using Test Genie",
    date: "2024-11-08",
    author: "QA Department",
    likes: 45,
    comments: 12,
  },
  {
    id: 3,
    type: "update",
    title: "New Integration: Slack Notifications",
    description:
      "Get real-time alerts for workflow completions and test results directly in Slack",
    date: "2024-11-05",
    author: "Engineering Team",
    likes: 18,
    comments: 5,
  },
  {
    id: 4,
    type: "article",
    title: "Best Practices for AI Automation",
    description:
      "Learn how to design efficient automation workflows that scale with your team",
    date: "2024-11-01",
    author: "Knowledge Base",
    likes: 32,
    comments: 9,
  },
];

const getTypeColor = (type: string) => {
  switch (type) {
    case "release":
      return "bg-chartreuse text-blue-bayoux";
    case "success":
      return "bg-green-500 text-white";
    case "update":
      return "bg-blue-bayoux text-white";
    case "article":
      return "bg-purple-500 text-white";
    default:
      return "bg-gray-500 text-white";
  }
};

const getTypeLabel = (type: string) => {
  switch (type) {
    case "release":
      return "Release";
    case "success":
      return "Success Story";
    case "update":
      return "Update";
    case "article":
      return "Article";
    default:
      return "News";
  }
};

export default function News() {
  const [showIdeaForm, setShowIdeaForm] = useState(false);
  const [ideas, setIdeas] = useState<
    { id: number; title: string; description: string; votes: number }[]
  >([]);

  const handleSubmitIdea = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newIdea = {
      id: ideas.length + 1,
      title: formData.get("title") as string,
      description: formData.get("description") as string,
      votes: 1,
    };
    setIdeas([newIdea, ...ideas]);
    (e.target as HTMLFormElement).reset();
    setShowIdeaForm(false);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-bayoux to-blue-900 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">News & Updates</h1>
          <p className="text-lg text-gray-200">
            Stay informed about releases, updates, and success stories
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Feed */}
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-2xl font-bold text-blue-bayoux mb-6">
              Latest News Feed
            </h2>

            {newsItems.map((item) => (
              <Card key={item.id} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4 mb-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${getTypeColor(
                      item.type
                    )}`}
                  >
                    {getTypeLabel(item.type)}
                  </span>
                  <span className="text-xs text-gray-500">{item.date}</span>
                </div>

                <h3 className="text-xl font-bold text-blue-bayoux mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-700 mb-4">{item.description}</p>

                <div className="flex items-center justify-between text-sm text-gray-600 pt-4 border-t border-gray-200">
                  <span>by {item.author}</span>
                  <div className="flex gap-4">
                    <button className="flex items-center gap-1 hover:text-chartreuse transition-colors">
                      <Heart className="w-4 h-4" />
                      {item.likes}
                    </button>
                    <button className="flex items-center gap-1 hover:text-chartreuse transition-colors">
                      <MessageCircle className="w-4 h-4" />
                      {item.comments}
                    </button>
                    <button className="flex items-center gap-1 hover:text-chartreuse transition-colors">
                      <Share2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Ideas Section */}
            <Card className="p-6 bg-gradient-to-br from-chartreuse to-lime-500 text-blue-bayoux">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <Lightbulb className="w-5 h-5" />
                Ideas & Improvements
              </h3>
              <p className="text-sm mb-4 opacity-90">
                Have an idea to improve our tools? Share it with the team!
              </p>
              <Button
                onClick={() => setShowIdeaForm(!showIdeaForm)}
                className="w-full bg-blue-bayoux text-chartreuse hover:bg-opacity-90 font-semibold"
              >
                {showIdeaForm ? "Cancel" : "Submit Idea"}
              </Button>

              {showIdeaForm && (
                <form onSubmit={handleSubmitIdea} className="mt-4 space-y-3">
                  <input
                    type="text"
                    name="title"
                    placeholder="Idea title"
                    className="w-full px-3 py-2 bg-white bg-opacity-80 text-blue-bayoux rounded placeholder-gray-500 text-sm"
                    required
                  />
                  <textarea
                    name="description"
                    placeholder="Describe your idea"
                    rows={3}
                    className="w-full px-3 py-2 bg-white bg-opacity-80 text-blue-bayoux rounded placeholder-gray-500 text-sm"
                    required
                  />
                  <Button
                    type="submit"
                    className="w-full bg-blue-bayoux text-chartreuse hover:bg-opacity-90 font-semibold"
                  >
                    Submit
                  </Button>
                </form>
              )}
            </Card>

            {/* Submitted Ideas */}
            {ideas.length > 0 && (
              <Card className="p-6">
                <h3 className="text-lg font-bold text-blue-bayoux mb-4">
                  Recent Ideas
                </h3>
                <div className="space-y-4">
                  {ideas.map((idea) => (
                    <div
                      key={idea.id}
                      className="p-4 bg-gray-50 rounded-lg border border-gray-200"
                    >
                      <h4 className="font-semibold text-gray-900 mb-1">
                        {idea.title}
                      </h4>
                      <p className="text-sm text-gray-600 mb-3">
                        {idea.description}
                      </p>
                      <button className="flex items-center gap-1 text-sm text-chartreuse hover:text-lime-500">
                        <Heart className="w-4 h-4" />
                        {idea.votes} votes
                      </button>
                    </div>
                  ))}
                </div>
              </Card>
            )}

            {/* Quick Links */}
            <Card className="p-6">
              <h3 className="text-lg font-bold text-blue-bayoux mb-4">
                Quick Links
              </h3>
              <div className="space-y-2">
                <a
                  href="#"
                  className="block text-sm text-chartreuse hover:text-lime-500 font-semibold"
                >
                  → View All Releases
                </a>
                <a
                  href="#"
                  className="block text-sm text-chartreuse hover:text-lime-500 font-semibold"
                >
                  → Success Stories
                </a>
                <a
                  href="#"
                  className="block text-sm text-chartreuse hover:text-lime-500 font-semibold"
                >
                  → Roadmap
                </a>
                <a
                  href="#"
                  className="block text-sm text-chartreuse hover:text-lime-500 font-semibold"
                >
                  → Subscribe to Updates
                </a>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
