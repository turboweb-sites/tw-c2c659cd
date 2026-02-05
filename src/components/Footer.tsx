import { CheckSquare, Github, Twitter, Mail } from 'lucide-react';

interface FooterProps {
  setCurrentPage: (page: string) => void;
}

export default function Footer({ setCurrentPage }: FooterProps) {
  return (
    <footer className="bg-gray-900 text-white py-12 mt-20">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <CheckSquare className="w-8 h-8 text-blue-400" />
              <span className="text-2xl font-bold">TodoFlow</span>
            </div>
            <p className="text-gray-400 mb-6 max-w-md">
              Beautiful, intuitive task management that helps you stay organized and productive. 
              Focus on what matters most with smart prioritization and seamless sync.
            </p>
            <div className="flex items-center gap-4">
              <a href="https://github.com" className="text-gray-400 hover:text-white transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="https://twitter.com" className="text-gray-400 hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="mailto:hello@todoflow.app" className="text-gray-400 hover:text-white transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4 text-lg">Features</h4>
            <div className="space-y-3">
              <div className="text-gray-400">Smart Prioritization</div>
              <div className="text-gray-400">Real-time Sync</div>
              <div className="text-gray-400">Category Organization</div>
              <div className="text-gray-400">Due Date Reminders</div>
              <div className="text-gray-400">Progress Tracking</div>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4 text-lg">Navigation</h4>
            <div className="space-y-3">
              <button 
                onClick={() => setCurrentPage('home')} 
                className="block text-gray-400 hover:text-white transition-colors"
              >
                My Tasks
              </button>
              <div className="text-gray-400">Analytics (Soon)</div>
              <div className="text-gray-400">Team Spaces (Soon)</div>
              <div className="text-gray-400">Integrations (Soon)</div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500">
              © {new Date().getFullYear()} TodoFlow. Crafted with ❤️ for productivity.
            </p>
            <div className="flex items-center gap-6 text-sm">
              <button className="text-gray-400 hover:text-white transition-colors">
                Privacy Policy
              </button>
              <button className="text-gray-400 hover:text-white transition-colors">
                Terms of Service
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}