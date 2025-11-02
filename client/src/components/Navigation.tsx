import { useState } from "react";
import { Link } from "wouter";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";
import logo from "./logo.png";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Tools", href: "/tools" },
  { label: "KPIs", href: "/kpis" },
  { label: "Jira Status", href: "/jira" },
  { label: "Training", href: "/training" },
  { label: "News", href: "/news" },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="https://smartworkplace.apps.valeo.com/serve/AMIfv95DBSQbjRpraxVvMX7DhAUiPC1I7RyXwZKA02zPLri7wuovnah0vqr00PcgondJTJf2XUbGjyrOybJALaX9Qz5ElbHvofjYcRdBhB765bddqnya4Neb1ujhOcQ5Qnuf8qtDQ_08cRgyIl2At_xkMkvfHhmWew">
          <div className="flex items-center gap-2 font-bold text-2xl text-blue-bayoux hover:text-chartreuse transition-colors duration-300 cursor-pointer">
            <img src={logo} alt="Valeo AI4Power Logo" className="w-18 h-10" />
            <span className="hidden sm:inline">AI4Power Portal</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              <div className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-chartreuse hover:bg-gray-50 rounded-md transition-colors duration-300 cursor-pointer">
                {item.label}
              </div>
            </Link>
          ))}
        </div>

        {/* Auth & Admin */}
        <div className="hidden md:flex items-center gap-3">
          {isAuthenticated && user?.role === "admin" && (
            <Link href="/admin">
              <div className="px-4 py-2 text-sm font-medium text-white bg-blue-bayoux hover:bg-opacity-90 rounded-md transition-colors duration-300 cursor-pointer">
                Admin
              </div>
            </Link>
          )}
          {isAuthenticated ? (
            <>
              <span className="text-sm text-gray-600">{user?.name}</span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => logout()}
                className="text-xs"
              >
                Logout
              </Button>
            </>
          ) : (
            <Button
              size="sm"
              className="bg-chartreuse text-blue-bayoux hover:bg-lime-500 text-xs font-semibold"
              onClick={() => (window.location.href = getLoginUrl())}
            >
              Login
            </Button>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 hover:bg-gray-100 rounded-md transition-colors duration-300"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? (
            <X className="w-6 h-6 text-gray-700" />
          ) : (
            <Menu className="w-6 h-6 text-gray-700" />
          )}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white">
          <div className="container mx-auto px-4 py-4 space-y-2">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                  <div
                    className="block px-4 py-2 text-sm font-medium text-gray-700 hover:text-chartreuse hover:bg-gray-50 rounded-md transition-colors duration-300 cursor-pointer"
                    onClick={() => setIsOpen(false)}
                  >
                  {item.label}
                </div>
              </Link>
            ))}
            <div className="pt-2 border-t border-gray-200 space-y-2">
              {isAuthenticated && user?.role === "admin" && (
                <Link href="/admin">
                  <div
                    className="block px-4 py-2 text-sm font-medium text-white bg-blue-bayoux hover:bg-opacity-90 rounded-md transition-colors duration-300 cursor-pointer"
                    onClick={() => setIsOpen(false)}
                  >
                    Admin Panel
                  </div>
                </Link>
              )}
              {isAuthenticated ? (
                <>
                  <div className="px-4 py-2 text-sm text-gray-600">
                    {user?.name}
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      logout();
                      setIsOpen(false);
                    }}
                    className="w-full text-xs"
                  >
                    Logout
                  </Button>
                </>
              ) : (
                <Button
                  size="sm"
                  className="w-full bg-chartreuse text-blue-bayoux hover:bg-lime-500 text-xs font-semibold"
                  onClick={() => (window.location.href = getLoginUrl())}
                >
                  Login
                </Button>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
