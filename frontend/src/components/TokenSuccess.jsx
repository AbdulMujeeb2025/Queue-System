import React from 'react';

export default function TokenSuccess({ tokenNumber, basicInfo, onPrint, onNew }) {
  return (
    <div className="flex items-center justify-center p-4 h-screen bg-gray-100">
      <div className="bg-white w-full max-w-sm p-4 mb-17 rounded-xl shadow-lg text-center border-t-4 border-green-500">
        <div id="printableArea" className="p-2">
          <div className="text-green-500 text-5xl sm:text-6xl mb-2">✓</div>
          <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-1">Token Generated!</h2>
          <p className="text-gray-400 text-xs sm:text-sm mb-3">Please save this number</p>

          <div className="bg-gray-50 py-4 sm:py-6 rounded-lg my-2 border-2 border-dashed border-gray-300">
            <p className="text-gray-500 text-xs uppercase tracking-wider">Token No.</p>
            <p className="text-4xl sm:text-6xl font-bold text-blue-600 my-1">{tokenNumber}</p>
          </div>

          <div className="text-left text-xs sm:text-sm text-gray-600 space-y-1 mt-3 border-t pt-3">
            <div className="flex justify-between">
              <span className="font-medium">Purpose:</span>
              <span>{basicInfo.purpose}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium">Phone:</span>
              <span>{basicInfo.phoneNumber}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium">Type:</span>
              <span className={basicInfo.isUrgent ? 'text-red-500 font-bold' : ''}>
                {basicInfo.isUrgent ? 'Urgent' : 'Normal'}
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 mt-4 print:hidden">
          <button
            onClick={onPrint}
            className="w-full bg-gray-700 text-white font-medium py-2 rounded-lg hover:bg-gray-800 transition flex items-center justify-center gap-2"
          >
            <span>🖨️</span> Print
          </button>
          <button
            onClick={onNew}
            className="w-full bg-blue-600 text-white font-medium py-2 rounded-lg hover:bg-blue-700 transition flex items-center justify-center gap-2"
          >
            <span>➕</span> New
          </button>
        </div>
      </div>
    </div>
  );
}
