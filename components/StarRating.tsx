
import React from 'react';

interface StarRatingProps {
  rating: number;
  count?: number;
  interactive?: boolean;
  onVote?: (value: number) => void;
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
}

const StarRating: React.FC<StarRatingProps> = ({ 
  rating, 
  count, 
  interactive = false, 
  onVote, 
  size = 'md',
  disabled = false
}) => {
  const sizes = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-lg'
  };

  const [hoverValue, setHoverValue] = React.useState<number | null>(null);

  const renderStar = (index: number) => {
    const value = index + 1;
    const isFilled = hoverValue !== null ? value <= hoverValue : value <= Math.round(rating);
    
    return (
      <button
        key={index}
        type="button"
        disabled={disabled || !interactive}
        onMouseEnter={() => interactive && !disabled && setHoverValue(value)}
        onMouseLeave={() => interactive && !disabled && setHoverValue(null)}
        onClick={(e) => {
          e.stopPropagation();
          if (interactive && !disabled && onVote) onVote(value);
        }}
        className={`transition-colors duration-200 ${interactive && !disabled ? 'cursor-pointer' : 'cursor-default'} ${
          isFilled ? 'text-yellow-400' : 'text-gray-300'
        }`}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className={`${size === 'lg' ? 'w-6 h-6' : size === 'md' ? 'w-4 h-4' : 'w-3 h-3'} fill-current`} viewBox="0 0 24 24">
          <path d="M12 .587l3.668 7.431 8.2 1.192-5.934 5.787 1.4 8.169-7.334-3.856-7.334 3.856 1.4-8.169-5.934-5.787 8.2-1.192z"/>
        </svg>
      </button>
    );
  };

  return (
    <div className="flex items-center gap-1">
      <div className="flex">
        {[0, 1, 2, 3, 4].map(renderStar)}
      </div>
      {count !== undefined && (
        <span className={`text-gray-400 font-medium ${sizes[size]} ml-1`}>
          ({rating.toFixed(1)})
        </span>
      )}
    </div>
  );
};

export default StarRating;
