import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Users, Download, MessageSquare } from "lucide-react";

const trainingSessions = [
  {
    id: 1,
    title: "Prompt Engineering 101",
    instructor: "Dr. Sarah Chen",
    date: "2024-11-15",
    time: "10:00 AM",
    duration: "2 hours",
    attendees: 45,
    description: "Learn the fundamentals of effective prompt engineering",
    materials: ["slides.pdf", "examples.zip", "cheatsheet.pdf"],
  },
  {
    id: 2,
    title: "AI Workflow Design",
    instructor: "Marcus Johnson",
    date: "2024-11-22",
    time: "2:00 PM",
    duration: "3 hours",
    attendees: 32,
    description: "Master the design of complex AI workflows",
    materials: ["workflow-guide.pdf", "templates.zip"],
  },
  {
    id: 3,
    title: "Advanced Test Case Generation",
    instructor: "Lisa Rodriguez",
    date: "2024-11-29",
    time: "10:00 AM",
    duration: "2.5 hours",
    attendees: 28,
    description: "Deep dive into Test Genie capabilities and best practices",
    materials: ["advanced-guide.pdf", "case-studies.zip"],
  },
  {
    id: 4,
    title: "Automation Best Practices",
    instructor: "Ahmed Hassan",
    date: "2024-12-06",
    time: "3:00 PM",
    duration: "2 hours",
    attendees: 38,
    description: "Learn industry best practices for automation",
    materials: ["best-practices.pdf", "checklist.xlsx"],
  },
];

export default function Training() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-bayoux to-blue-900 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Training & Learning</h1>
          <p className="text-lg text-gray-200">
            Develop your skills with expert-led training sessions
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-16">
        {/* Upcoming Sessions */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-blue-bayoux mb-8">
            Upcoming Training Sessions
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {trainingSessions.map((session) => (
              <Card key={session.id} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-blue-bayoux">
                      {session.title}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">
                      by {session.instructor}
                    </p>
                  </div>
                </div>

                <p className="text-gray-700 mb-4 text-sm">
                  {session.description}
                </p>

                <div className="space-y-2 mb-6 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-chartreuse" />
                    <span>
                      {session.date} at {session.time}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-gray-600">⏱️</span>
                    <span>{session.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-blue-bayoux" />
                    <span>{session.attendees} attendees</span>
                  </div>
                </div>

                {/* Materials */}
                <div className="mb-6">
                  <p className="text-sm font-semibold text-gray-700 mb-3">
                    Materials:
                  </p>
                  <div className="space-y-2">
                    {session.materials.map((material, idx) => (
                      <button
                        key={idx}
                        className="flex items-center gap-2 text-sm text-chartreuse hover:text-lime-500 w-full"
                      >
                        <Download className="w-4 h-4" />
                        {material}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button className="flex-1 bg-chartreuse text-blue-bayoux hover:bg-lime-500 font-semibold">
                    Register
                  </Button>
                  <Button variant="outline" className="flex-1">
                    Details
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Feedback Form */}
        <Card className="p-8 bg-gray-50">
          <h2 className="text-2xl font-bold text-blue-bayoux mb-6 flex items-center gap-2">
            <MessageSquare className="w-6 h-6" />
            Training Feedback
          </h2>
          <form className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Which training session did you attend?
              </label>
              <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-chartreuse focus:border-transparent">
                <option>Select a session...</option>
                {trainingSessions.map((session) => (
                  <option key={session.id} value={session.id}>
                    {session.title} - {session.date}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                How would you rate this training?
              </label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((rating) => (
                  <button
                    key={rating}
                    type="button"
                    className="w-10 h-10 rounded-full border-2 border-gray-300 hover:border-chartreuse hover:bg-chartreuse hover:text-blue-bayoux transition-all"
                  >
                    {rating}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Your feedback
              </label>
              <textarea
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-chartreuse focus:border-transparent"
                placeholder="Share your thoughts about the training..."
              />
            </div>

            <Button className="w-full bg-chartreuse text-blue-bayoux hover:bg-lime-500 font-semibold">
              Submit Feedback
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
}
