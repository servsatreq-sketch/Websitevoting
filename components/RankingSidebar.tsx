
import React from 'react';
import { WebsiteWithStats } from '../types';

interface RankingSidebarProps {
  rankedWebsites: WebsiteWithStats[];
  onSelect: (website: WebsiteWithStats) => void;
}

const RankingSidebar: React.FC<RankingSidebarProps> = ({ rankedWebsites, onSelect }) => {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sticky top-8">
      <div className="flex items-center gap-2 mb-6">
        <div className="p-2 bg-yellow-100 rounded-lg text-yellow-600">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 fill-current" viewBox="0 0 24 24">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
          </svg>
        </div>
        <h2 className="text-xl font-bold text-gray-900 tracking-tight">Top Rankings</h2>
      </div>

      <div className="space-y-1">
        {rankedWebsites.slice(0, 15).map((site, index) => (
          <button
            key={site.id}
            onClick={() => onSelect(site)}
            className="w-full flex items-center group p-3 hover:bg-gray-50 rounded-xl transition-all text-left"
          >
            <div className={`w-7 h-7 flex items-center justify-center rounded-lg text-xs font-bold mr-4 shrink-0 ${
              index === 0 ? 'bg-yellow-400 text-white' : 
              index === 1 ? 'bg-gray-200 text-gray-700' : 
              index === 2 ? 'bg-orange-200 text-orange-800' : 
              'bg-gray-50 text-gray-400'
            }`}>
              {index + 1}
            </div>
            
            <div className="flex-grow min-w-0">
              <div className="text-sm font-semibold text-gray-800 truncate group-hover:text-blue-600 transition-colors">
                {site.name}
              </div>
              <div className="flex items-center gap-2">
                <div className="flex text-yellow-400">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3 fill-current" viewBox="0 0 24 24">
                    <path d="M12 .587l3.668 7.431 8.2 1.192-5.934 5.787 1.4 8.169-7.334-3.856-7.334 3.856 1.4-8.169-5.934-5.787 8.2-1.192z"/>
                  </svg>
                </div>
                <span className="text-[10px] font-bold text-gray-500">{site.stats.average.toFixed(1)} score</span>
                <span className="text-[10px] text-gray-400">• {site.stats.count} votes</span>
              </div>
            </div>

            <div className="opacity-0 group-hover:opacity-100 transition-opacity ml-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-blue-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </div>
          </button>
        ))}
      </div>
      
      {rankedWebsites.length > 15 && (
        <div className="mt-4 pt-4 border-t border-gray-100 text-center">
          <p className="text-xs text-gray-400 font-medium">Scroll down to see more in the main grid</p>
        </div>
      )}
    </div>
  );
};

export default RankingSidebar;
