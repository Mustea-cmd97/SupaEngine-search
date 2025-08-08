import { useTheme } from './ThemeProvider';

export default function Header() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-violet-600 rounded-lg flex items-center justify-center">
              <i className="fas fa-atom text-white text-sm"></i>
            </div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
              SupaEngine
            </h1>
            <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full">FREE</span>
          </div>
          
          <nav className="hidden md:flex items-center space-x-6">
            <a href="#" className="text-gray-600 dark:text-gray-300 hover:text-blue-600 transition-colors">Search</a>
            <a href="#" className="text-gray-600 dark:text-gray-300 hover:text-blue-600 transition-colors">Quantum Lab</a>
            <a href="#" className="text-gray-600 dark:text-gray-300 hover:text-blue-600 transition-colors">Analytics</a>
            <a href="#" className="text-gray-600 dark:text-gray-300 hover:text-blue-600 transition-colors">API</a>
          </nav>
          
          <div className="flex items-center space-x-3">
            <button 
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
            >
              {theme === 'light' ? (
                <i className="fas fa-moon text-gray-600"></i>
              ) : (
                <i className="fas fa-sun text-yellow-400"></i>
              )}
            </button>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              Sign In
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
