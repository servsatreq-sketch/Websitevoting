
import React from 'react';
import { WebsiteWithStats } from '../types';
import StarRating from './StarRating';

interface WebsiteCardProps {
  website: WebsiteWithStats;
  onVote: (id: string, value: number) => void;
  onClick: (website: WebsiteWithStats) => void;
}

const WebsiteCard: React.FC<WebsiteCardProps> = ({ website, onVote, onClick }) => {
  // Use the rating passed down from App state to ensure synchronization
  const currentRating = website.currentUserRating ?? 0;

  return (
    <div 
      className="group bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-500 transform hover:-translate-y-1 cursor-pointer flex flex-col h-full"
      onClick={() => onClick(website)}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
        <img 
          src={website.thumbnail} 
          alt={website.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
          onError={(e: any) => { e.target.src = `https://placehold.co/800x600/f8fafc/6366f1?text=${website.name}`; }}
        />
        <div className="absolute inset-0 bg-indigo-600/0 group-hover:bg-indigo-600/5 transition-colors duration-300" />
        <div className="absolute top-4 right-4 bg-white/95 backdrop-blur px-3 py-1 rounded-full text-[10px] font-black text-indigo-600 shadow-sm border border-slate-100">
          {website.stats.average.toFixed(1)} ★
        </div>
      </div>
      
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-bold text-lg text-slate-900 leading-tight group-hover:text-indigo-600 transition-colors uppercase tracking-tight">
            {website.name}
          </h3>
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter shrink-0 ml-2">
            {website.stats.count} community votes
          </span>
        </div>
        
        <p className="text-slate-500 text-xs italic font-medium line-clamp-2 mb-8 flex-grow">
          {website.description}
        </p>

        <div 
          className="mt-auto pt-5 border-t border-slate-50 flex flex-col gap-3"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between">
             <p className="text-[9px] uppercase tracking-[0.2em] font-black text-slate-400">
               {website.userVoted ? '✓ Your Selection (Changeable)' : 'Cast your vote'}
             </p>
             {website.userVoted && (
               <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
             )}
          </div>
          
          <div className="flex items-center justify-between">
            <StarRating 
              rating={currentRating} 
              interactive 
              size="md" 
              onVote={(v) => onVote(website.id, v)} 
            />
            <button 
              onClick={() => onVote(website.id, 0)}
              className={`text-[9px] font-black px-3 py-1.5 rounded-lg transition-all uppercase tracking-tighter ${
                website.userVoted && currentRating === 0 
                ? 'bg-red-500 text-white shadow-lg shadow-red-100' 
                : 'text-slate-300 hover:text-red-500 hover:bg-red-50'
              }`}
            >
              👎 Bad
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WebsiteCard;
