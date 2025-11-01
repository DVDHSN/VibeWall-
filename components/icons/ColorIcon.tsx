
import React from 'react';

export const ColorIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="currentColor"
    {...props}
  >
    <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zM8.547 4.505a8.25 8.25 0 1010.42 2.443.75.75 0 11-1.239-.588 6.75 6.75 0 00-8.528-1.51.75.75 0 01-.652-.345zM4.5 12a7.5 7.5 0 011.126-3.932.75.75 0 011.395.53 6 6 0 00-.23 3.402.75.75 0 01-1.498.068A7.479 7.479 0 014.5 12zm2.625 3.375a.75.75 0 110-1.5 6 6 0 003.75-3.75.75.75 0 011.5 0 7.5 7.5 0 01-5.25 5.25z" clipRule="evenodd" />
  </svg>
);
