import React, { useState } from 'react';

type TooltipProps = {
  text: string;
  children: React.ReactNode;
  maxWidth?: string; // e.g. "250px", "30ch", "80%"
  position?: 'top' | 'right' | 'bottom' | 'left';
};

const Tooltip = ({ 
  text, 
  children, 
  maxWidth = "250px",
  position = 'top' 
}: TooltipProps) => {
  const [visible, setVisible] = useState(false);

  const classes: Record<string, string> = {
    top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
    right: 'left-full top-1/2 -translate-y-1/2 ml-2',
    bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
    left: 'right-full top-1/2 -translate-y-1/2 mr-2',
  };

  return (
    <div
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      className="relative inline-block"
    >
      {children}
      {visible && (
        <div
          style={{ 
            maxWidth,        
            width: 'max-content', 
            wordBreak: 'break-word'
          }}
          className={`absolute z-10 px-5 py-2 text-sm text-white bg-gray-800 rounded shadow-lg ${classes[position]}`}
        >
          {text}
        </div>
      )}
    </div>
  );
};

export default Tooltip;
