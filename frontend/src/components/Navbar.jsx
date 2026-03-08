import React from 'react';

export default function Navbar({ onToggleDashboard }) {
  return (
    <div className="w-full h-22 bg-white shadow-sm">
      <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="text-lg font-bold pt-3">Queue System</div>
        <div className='pt-3'>
          <button
            onClick={onToggleDashboard}
            className="px-4 py-2  bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
          >
            Counter Status
          </button>
        </div>
      </div>
    </div>
  );
}
