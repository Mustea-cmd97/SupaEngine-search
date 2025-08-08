import { useQuantumStatus, useCrawlerStatus, useAIModelsStatus, useSystemStatus } from '@/hooks/use-search';

export default function StatusSidebar() {
  const { data: quantumStatus, isLoading: quantumLoading } = useQuantumStatus();
  const { data: crawlerStatus, isLoading: crawlerLoading } = useCrawlerStatus();
  const { data: aiModelsStatus, isLoading: aiLoading } = useAIModelsStatus();
  const { data: systemStatus, isLoading: systemLoading } = useSystemStatus();

  return (
    <div className="space-y-6">
      {/* Quantum Simulation Status */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h4 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
          <i className="fas fa-atom text-blue-500 mr-2"></i>
          Quantum Status
        </h4>
        
        {quantumLoading ? (
          <div className="animate-pulse space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex justify-between">
                <div className="w-16 h-4 bg-gray-300 dark:bg-gray-600 rounded"></div>
                <div className="w-8 h-4 bg-gray-300 dark:bg-gray-600 rounded"></div>
              </div>
            ))}
          </div>
        ) : quantumStatus ? (
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600 dark:text-gray-400">Qubits Active</span>
              <span className="text-sm font-medium text-blue-600">{quantumStatus.qubitsActive}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600 dark:text-gray-400">Quantum Gates</span>
              <span className="text-sm font-medium text-violet-600">{quantumStatus.quantumGates}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600 dark:text-gray-400">Superposition</span>
              <span className="text-sm font-medium text-emerald-600">
                {quantumStatus.superpositionActive ? 'Active' : 'Inactive'}
              </span>
            </div>
            
            {/* Quantum Circuit Visualization */}
            <div className="mt-4 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="text-xs text-gray-500 mb-2">Quantum Circuit Visualization</div>
              <div className="flex items-center justify-center space-x-2">
                <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse"></div>
                <div className="w-8 h-px bg-gray-400"></div>
                <div className="w-3 h-3 bg-violet-400 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
                <div className="w-8 h-px bg-gray-400"></div>
                <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
              </div>
              <div className="text-xs text-center text-gray-500 mt-2">|ψ⟩ = α|0⟩ + β|1⟩</div>
            </div>
          </div>
        ) : (
          <div className="text-center text-gray-500">Status unavailable</div>
        )}
      </div>

      {/* AI Models Status */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h4 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
          <i className="fas fa-brain text-violet-500 mr-2"></i>
          AI Models
        </h4>
        
        {aiLoading ? (
          <div className="animate-pulse space-y-3">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex justify-between">
                <div className="w-20 h-4 bg-gray-300 dark:bg-gray-600 rounded"></div>
                <div className="w-12 h-4 bg-gray-300 dark:bg-gray-600 rounded"></div>
              </div>
            ))}
          </div>
        ) : aiModelsStatus ? (
          <div className="space-y-3">
            {aiModelsStatus.map((model: any) => (
              <div key={model.name} className="flex justify-between items-center">
                <span className="text-sm text-gray-600 dark:text-gray-400">{model.name}</span>
                <div className="flex items-center space-x-1">
                  <div className={`w-2 h-2 rounded-full ${
                    model.status === 'active' ? 'bg-emerald-400' :
                    model.status === 'standby' ? 'bg-yellow-400' : 'bg-gray-400'
                  }`}></div>
                  <span className={`text-xs ${
                    model.status === 'active' ? 'text-emerald-600' :
                    model.status === 'standby' ? 'text-yellow-600' : 'text-gray-500'
                  }`}>
                    {model.status.charAt(0).toUpperCase() + model.status.slice(1)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center text-gray-500">Status unavailable</div>
        )}
      </div>

      {/* Crawling Status */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h4 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
          <i className="fas fa-spider text-emerald-500 mr-2"></i>
          Crawler Status
        </h4>
        
        {crawlerLoading ? (
          <div className="animate-pulse space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex justify-between">
                <div className="w-24 h-4 bg-gray-300 dark:bg-gray-600 rounded"></div>
                <div className="w-12 h-4 bg-gray-300 dark:bg-gray-600 rounded"></div>
              </div>
            ))}
          </div>
        ) : crawlerStatus ? (
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600 dark:text-gray-400">Pages Crawled</span>
              <span className="text-sm font-medium text-emerald-600">{crawlerStatus.pagesCrawled?.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600 dark:text-gray-400">Queue Size</span>
              <span className="text-sm font-medium text-blue-600">{crawlerStatus.queueSize?.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600 dark:text-gray-400">Last Update</span>
              <span className="text-sm text-gray-500">
                {crawlerStatus.lastUpdate ? new Date(crawlerStatus.lastUpdate).toLocaleDateString() : 'N/A'}
              </span>
            </div>
            
            {/* Progress bar */}
            <div className="mt-3">
              <div className="flex justify-between text-xs text-gray-500 mb-1">
                <span>Indexing Progress</span>
                <span>{Math.round((crawlerStatus.indexingProgress || 0) * 100)}%</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-emerald-400 to-blue-500 h-2 rounded-full transition-all duration-300" 
                  style={{ width: `${Math.round((crawlerStatus.indexingProgress || 0) * 100)}%` }}
                ></div>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center text-gray-500">Status unavailable</div>
        )}
      </div>

      {/* System Resources */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h4 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
          <i className="fas fa-server text-gray-500 mr-2"></i>
          Resources
        </h4>
        
        {systemLoading ? (
          <div className="animate-pulse space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i}>
                <div className="flex justify-between mb-1">
                  <div className="w-16 h-3 bg-gray-300 dark:bg-gray-600 rounded"></div>
                  <div className="w-8 h-3 bg-gray-300 dark:bg-gray-600 rounded"></div>
                </div>
                <div className="w-full h-2 bg-gray-300 dark:bg-gray-600 rounded"></div>
              </div>
            ))}
          </div>
        ) : systemStatus ? (
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs text-gray-500 mb-1">
                <span>CPU Usage</span>
                <span>{Math.round((systemStatus.cpuUsage || 0) * 100)}%</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div 
                  className="bg-blue-400 h-2 rounded-full transition-all duration-300" 
                  style={{ width: `${Math.round((systemStatus.cpuUsage || 0) * 100)}%` }}
                ></div>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between text-xs text-gray-500 mb-1">
                <span>Memory</span>
                <span>{Math.round((systemStatus.memoryUsage || 0) * 100)}%</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div 
                  className="bg-emerald-400 h-2 rounded-full transition-all duration-300" 
                  style={{ width: `${Math.round((systemStatus.memoryUsage || 0) * 100)}%` }}
                ></div>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between text-xs text-gray-500 mb-1">
                <span>Storage</span>
                <span>{Math.round((systemStatus.storageUsage || 0) * 100)}%</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div 
                  className="bg-violet-400 h-2 rounded-full transition-all duration-300" 
                  style={{ width: `${Math.round((systemStatus.storageUsage || 0) * 100)}%` }}
                ></div>
              </div>
            </div>
            
            <div className="pt-2 border-t border-gray-200 dark:border-gray-700">
              <p className="text-xs text-gray-500">
                💰 Running cost-free on open-source infrastructure
              </p>
            </div>
          </div>
        ) : (
          <div className="text-center text-gray-500">Status unavailable</div>
        )}
      </div>
    </div>
  );
}
