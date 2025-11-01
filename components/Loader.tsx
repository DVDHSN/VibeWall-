
import React from 'react';

const Loader: React.FC = () => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {Array.from({ length: 4 }).map((_, index) => (
        <div key={index} className="aspect-[9/16] bg-gray-800 rounded-xl animate-pulse"></div>
      ))}
    </div>
  );
};

export default Loader;
