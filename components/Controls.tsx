
import React from 'react';

interface ControlsProps {
  isRunning: boolean;
  onStart: () => void;
  onPause: () => void;
  onReset: () => void;
}

const Button: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement>> = ({ children, ...props }) => (
  <button
    className="w-full px-4 py-3 font-semibold text-white transition-all duration-300 rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 disabled:opacity-50 disabled:cursor-not-allowed"
    {...props}
  >
    {children}
  </button>
);

const Controls: React.FC<ControlsProps> = ({ isRunning, onStart, onPause, onReset }) => {
  return (
    <div className="flex flex-col space-y-3 mt-4">
      {!isRunning ? (
        <Button onClick={onStart} className="bg-green-500 hover:bg-green-600 focus:ring-green-500">
          بدء
        </Button>
      ) : (
        <Button onClick={onPause} className="bg-yellow-500 hover:bg-yellow-600 focus:ring-yellow-500">
          إيقاف مؤقت
        </Button>
      )}
      <Button onClick={onReset} className="bg-red-500 hover:bg-red-600 focus:ring-red-500">
        إعادة تعيين
      </Button>
    </div>
  );
};

export default Controls;
