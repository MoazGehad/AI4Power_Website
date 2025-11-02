import { Link } from "wouter";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-blue-bayoux text-white mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <div className="w-6 h-6 bg-chartreuse rounded flex items-center justify-center">
                <span className="text-blue-bayoux font-bold text-sm">V</span>
              </div>
              Valeo AI
            </h3>
            <p className="text-gray-500 text-sm">
              Valeo Power Division AI4Power - Empowering software excellence through AI-driven automation.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link href="/tools">
                  <a className="hover:text-chartreuse">Tools</a>
                </Link>
              </li>
              <li>
                <Link href="/kpis">
                  <a className="hover:text-chartreuse">KPIs</a>
                </Link>
              </li>
              <li>
                <Link href="/training">
                  <a className="hover:text-chartreuse">Training</a>
                </Link>
              </li>
              <li>
                <Link href="/news">
                  <a className="hover:text-chartreuse">News</a>
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="#" className="hover:text-chartreuse">
                  Documentation
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-chartreuse">
                  API Reference
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-chartreuse">
                  Support
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-chartreuse">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Email: ai4power@valeo.com</li>
              <li>Team: AI4Power</li>
              <li>Division: Power Division</li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
            <p>&copy; {currentYear} Valeo. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-chartreuse">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-chartreuse">
                Terms of Service
              </a>
              <a href="#" className="hover:text-chartreuse">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
