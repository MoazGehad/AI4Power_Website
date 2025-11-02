import { useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Floating Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-chartreuse text-blue-bayoux rounded-full shadow-lg hover:shadow-xl flex items-center justify-center z-40 transition-all duration-300 hover:scale-110"
        aria-label="Open chat"
      >
        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <MessageCircle className="w-6 h-6" />
        )}
      </button>

      {/* Chat Modal */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-96 bg-white rounded-lg shadow-2xl z-40 overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-bayoux to-blue-900 text-white p-4">
            <h3 className="font-bold text-lg">Valeo AI Assistant</h3>
            <p className="text-sm text-gray-200">
              Coming soon - AI-powered support
            </p>
          </div>

          {/* Content */}
          <div className="p-6 h-96 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="bg-gray-100 rounded-lg p-4">
                <p className="text-sm text-gray-700">
                  👋 Welcome to Valeo AI Assistant! This feature is currently in
                  development. We're working on bringing you an intelligent AI
                  chatbot to answer your questions about our tools, KPIs, and
                  training materials.
                </p>
              </div>

              <div className="bg-chartreuse bg-opacity-10 rounded-lg p-4 border border-chartreuse">
                <p className="text-sm text-blue-bayoux font-semibold">
                  ✨ Coming Soon
                </p>
                <p className="text-xs text-gray-600 mt-2">
                  Real-time assistance with tool documentation, KPI insights,
                  and training support.
                </p>
              </div>
            </div>

            <Button
              onClick={() => setIsOpen(false)}
              className="w-full bg-blue-bayoux hover:bg-opacity-90 text-white"
            >
              Close
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
