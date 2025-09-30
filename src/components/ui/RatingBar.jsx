import React from 'react';
import { cva } from 'class-variance-authority';
import { twMerge } from 'tailwind-merge';

const ratingBarClasses = cva(
  'inline-flex items-center gap-1',
  {
    variants: {
      size: {
        small: 'text-sm',
        medium: 'text-base',
        large: 'text-lg',
      },
    },
    defaultVariants: {
      size: 'medium',
    },
  }
);

const RatingBar = ({
  // Required parameters with defaults
  fill_background_color = "#d9d9d9",
  
  // Optional parameters (no defaults)
  layout_width,
  position,
  
  // Standard React props
  rating = 0,
  maxRating = 5,
  size,
  showValue = false,
  className,
  ...props
}) => {
  // Safe validation for optional parameters
  const hasValidWidth = layout_width && typeof layout_width === 'string' && layout_width?.trim() !== '';
  const hasValidPosition = position && typeof position === 'string' && position?.trim() !== '';

  // Build optional Tailwind classes
  const optionalClasses = [
    hasValidWidth ? `w-[${layout_width}]` : '',
    hasValidPosition ? position : '',
  ]?.filter(Boolean)?.join(' ');

  // Ensure rating is within bounds
  const normalizedRating = Math.max(0, Math.min(rating, maxRating));
  const filledStars = Math.floor(normalizedRating);
  const hasHalfStar = normalizedRating % 1 !== 0;

  // Generate stars array
  const stars = Array.from({ length: maxRating }, (_, index) => {
    const starIndex = index + 1;
    let starType = 'empty';
    
    if (starIndex <= filledStars) {
      starType = 'filled';
    } else if (starIndex === filledStars + 1 && hasHalfStar) {
      starType = 'half';
    }
    
    return { index: starIndex, type: starType };
  });

  const renderStar = (star) => {
    const baseClasses = "w-5 h-5 transition-colors duration-200";
    
    switch (star?.type) {
      case 'filled':
        return (
          <svg
            key={star?.index}
            className={`${baseClasses} text-yellow-400`}
            fill="currentColor"
            viewBox="0 0 20 20"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        );
      case 'half':
        return (
          <div key={star?.index} className={`${baseClasses} relative`}>
            <svg
              className="absolute inset-0 text-gray-300"
              fill="currentColor"
              viewBox="0 0 20 20"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <svg
              className="absolute inset-0 text-yellow-400 overflow-hidden"
              fill="currentColor"
              viewBox="0 0 20 20"
              xmlns="http://www.w3.org/2000/svg"
              style={{ clipPath: 'inset(0 50% 0 0)' }}
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          </div>
        );
      default:
        return (
          <svg
            key={star?.index}
            className={`${baseClasses}`}
            fill={fill_background_color}
            viewBox="0 0 20 20"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        );
    }
  };

  return (
    <div
      className={twMerge(
        ratingBarClasses({ size }),
        optionalClasses,
        className
      )}
      role="img"
      aria-label={`Rating: ${normalizedRating} out of ${maxRating} stars`}
      {...props}
    >
      {stars?.map(renderStar)}
      {showValue && (
        <span className="ml-2 text-sm text-gray-600">
          {normalizedRating?.toFixed(1)}
        </span>
      )}
    </div>
  );
};

export default RatingBar;