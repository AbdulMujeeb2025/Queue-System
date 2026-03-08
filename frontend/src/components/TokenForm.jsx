import React from 'react';

export default function TokenForm({ basicInfo, onChange, onSubmit, loading }) {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-md p-8 rounded-xl shadow-lg border border-gray-200 mb-15">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gray-800">Queue Management</h2>
          <p className="text-gray-500 mt-1">Enter details to generate token</p>
        </div>

        <div className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
            <input
              type="tel"
              name="phoneNumber"
              placeholder="03XX-XXXXXXX"
              value={basicInfo.phoneNumber}
              onChange={onChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Purpose</label>
            <select
              name="purpose"
              value={basicInfo.purpose}
              onChange={onChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white"
            >
              <option value="" disabled>Select Purpose</option>
              <option value="ID Creation">ID Creation</option>
              <option value="FIR">FIR</option>
              <option value="Passport">Passport</option>
              <option value="Complaint">Complaint</option>
            </select>
          </div>

          <div className="flex items-center p-3 bg-green-50 rounded-lg border border-green-100">
            <input
              type="checkbox"
              name="isUrgent"
              id="isUrgent"
              checked={basicInfo.isUrgent}
              onChange={onChange}
              className="h-5 w-5 text-green-600 rounded cursor-pointer"
            />
            <label htmlFor="isUrgent" className="ml-3 text-sm font-medium text-green-700 cursor-pointer select-none">
              Mark as Urgent Case
            </label>
          </div>

          <button
            onClick={onSubmit}
            disabled={loading}
            className={`w-full text-white font-bold py-3 px-4 rounded-lg transition duration-300 shadow-md text-lg ${loading ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'}`}
          >
            {loading ? 'Generating...' : 'Generate Token'}
          </button>

        </div>
      </div>
    </div>
  );
}
