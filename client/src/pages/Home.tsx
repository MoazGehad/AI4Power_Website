import { useEffect, useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, Zap, TrendingUp, Users } from "lucide-react";

const AnimatedCounter = ({ target }: { target: number }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let current = 0;
    const increment = target / 30;
    const interval = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(interval);
      } else {
        setCount(Math.floor(current));
      }
    }, 50);
    return () => clearInterval(interval);
  }, [target]);

  return <span>{count}</span>;
};

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-bayoux via-blue-900 to-blue-950 text-white overflow-hidden py-20 md:py-32">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-chartreuse rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-chartreuse rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Empowering Software Excellence Through{" "}
              <span className="text-chartreuse">AI-Driven Automation</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Welcome to the Valeo Power Division AI4Power portal. Discover our
              cutting-edge tools, track performance metrics, and join our
              community of innovators.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/tools">
                <div>
                  <Button className="w-full sm:w-auto bg-chartreuse text-chartreuse hover:bg-[#4f6b7c] font-bold text-lg px-8 py-6">
                    Explore Tools <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </div>
              </Link>
              <Link href="/news">
                <div>
                  <Button
                    variant="outline"
                    className="w-full sm:w-auto border-chartreuse text-chartreuse hover:bg-chartreuse hover:text-blue-bayoux font-bold text-lg px-8 py-6"
                  >
                    Latest Updates
                  </Button>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Animated KPIs Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-8 bg-white text-center hover:shadow-lg transition-shadow">
              <div className="text-5xl font-bold text-chartreuse mb-4">
                <AnimatedCounter target={12} />
              </div>
              <h3 className="text-xl font-bold text-blue-bayoux mb-2">
                Tools Developed
              </h3>
              <p className="text-gray-600">
                Innovative solutions for automation and testing
              </p>
            </Card>

            <Card className="p-8 bg-white text-center hover:shadow-lg transition-shadow">
              <div className="text-5xl font-bold text-chartreuse mb-4">
                <AnimatedCounter target={24} />
              </div>
              <h3 className="text-xl font-bold text-blue-bayoux mb-2">
                Teams Supported
              </h3>
              <p className="text-gray-600">
                Empowering teams across the Power Division
              </p>
            </Card>

            <Card className="p-8 bg-white text-center hover:shadow-lg transition-shadow">
              <div className="text-5xl font-bold text-chartreuse mb-4">
                <AnimatedCounter target={1240} />
              </div>
              <h3 className="text-xl font-bold text-blue-bayoux mb-2">
                Automation Hours Saved
              </h3>
              <p className="text-gray-600">
                Reducing manual effort and increasing efficiency
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Key Tools Spotlight */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-blue-bayoux mb-4 text-center">
            Featured Tools
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Discover our most powerful AI-driven solutions designed to transform
            your workflow
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Powerflow */}
            <Card className="p-8 hover:shadow-xl transition-all hover:scale-105">
              <div className="flex items-start gap-4 mb-6">
                <div className="text-5xl">⚡</div>
                <div>
                  <h3 className="text-2xl font-bold text-blue-bayoux">
                    Powerflow
                  </h3>
                  <p className="text-sm text-gray-600 mt-1">
                    Custom workflows & blocks creation
                  </p>
                </div>
              </div>
              <p className="text-gray-700 mb-6">
                Create powerful automation workflows with our intuitive visual
                editor. Design complex logic without coding and scale your
                automation pipelines effortlessly.
              </p>
              <ul className="space-y-2 mb-6 text-sm text-gray-600">
                <li className="flex items-center gap-2">
                  <span className="text-chartreuse">✓</span> Visual workflow
                  builder
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-chartreuse">✓</span> Reusable blocks
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-chartreuse">✓</span> Multi-system
                  integration
                </li>
              </ul>
              <Link href="/tools/powerflow">
                <div>
                  <Button className="w-full bg-chartreuse text-blue-bayoux hover:bg-lime-500 font-semibold">
                    Explore Powerflow <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </Link>
            </Card>

            {/* Test Genie */}
            <Card className="p-8 hover:shadow-xl transition-all hover:scale-105">
              <div className="flex items-start gap-4 mb-6">
                <div className="text-5xl">🧞</div>
                <div>
                  <h3 className="text-2xl font-bold text-blue-bayoux">
                    Test Genie
                  </h3>
                  <p className="text-sm text-gray-600 mt-1">
                    AI-powered test case generation
                  </p>
                </div>
              </div>
              <p className="text-gray-700 mb-6">
                Transform your requirements into comprehensive test cases
                automatically. Leverage AI to reduce manual testing effort and
                improve test coverage.
              </p>
              <ul className="space-y-2 mb-6 text-sm text-gray-600">
                <li className="flex items-center gap-2">
                  <span className="text-chartreuse">✓</span> Auto test generation
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-chartreuse">✓</span> SRS-to-ECU
                  automation
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-chartreuse">✓</span> 95%+ accuracy
                </li>
              </ul>
              <Link href="/tools/test-genie">
                <div>
                  <Button className="w-full bg-chartreuse text-blue-bayoux hover:bg-lime-500 font-semibold">
                    Explore Test Genie <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </Link>
            </Card>
          </div>
        </div>
      </section>

      {/* Latest Updates Preview */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-blue-bayoux mb-4 text-center">
            Latest Updates
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Stay informed about new releases and success stories
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {[
              {
                icon: "🚀",
                title: "Powerflow v2.0 Released",
                desc: "Major update with improved UI and new features",
              },
              {
                icon: "🎯",
                title: "Test Genie Saves 500+ Hours",
                desc: "Success story from our QA team",
              },
              {
                icon: "🔗",
                title: "New Slack Integration",
                desc: "Get real-time alerts in your workspace",
              },
            ].map((update, idx) => (
              <Card key={idx} className="p-6 hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">{update.icon}</div>
                <h3 className="font-bold text-blue-bayoux mb-2">
                  {update.title}
                </h3>
                <p className="text-sm text-gray-600">{update.desc}</p>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Link href="/news">
              <div>
                <Button className="bg-blue-bayoux hover:bg-opacity-90 text-white font-semibold px-8 py-3">
                  View All Updates <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Upcoming Training */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-blue-bayoux mb-4 text-center">
            Upcoming Training
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Develop your skills with expert-led sessions
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {[
              {
                title: "Prompt Engineering 101",
                date: "Nov 15, 2024",
                instructor: "Dr. Sarah Chen",
              },
              {
                title: "AI Workflow Design",
                date: "Nov 22, 2024",
                instructor: "Marcus Johnson",
              },
            ].map((session, idx) => (
              <Card key={idx} className="p-6 border-l-4 border-chartreuse">
                <h3 className="font-bold text-blue-bayoux text-lg mb-2">
                  {session.title}
                </h3>
                <p className="text-sm text-gray-600 mb-1">
                  📅 {session.date}
                </p>
                <p className="text-sm text-gray-600">
                  👨‍🏫 {session.instructor}
                </p>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Link href="/training">
              <div>
                <Button className="bg-chartreuse text-blue-bayoux hover:bg-lime-500 font-semibold px-8 py-3">
                  View All Training <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-300 to-blue-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Explore our tools, join training sessions, and be part of the
            innovation
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/tools">
              <div>
                <Button
                 variant="outline"
                 className="border-[#83e700] bg-chartreuse text-blue-bayoux hover:bg-lime-500 font-bold text-lg px-8 py-6">
                  Explore All Tools
                </Button>
              </div>
            </Link>
            <Link href="/kpis">
              <div>
                <Button
                  variant="outline"
                  className="border-[#83e700] text-chartreuse hover:bg-chartreuse hover:text-blue-bayoux font-bold text-lg px-8 py-6"
                >
                  View Analytics
                </Button>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
