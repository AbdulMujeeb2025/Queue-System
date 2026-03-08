import React from 'react';

// Map fixed counter numbers to purposes so display order is consistent
const PURPOSE_COUNTERS = [
  'ID Creation',
  'FIR',
  'Passport',
  'Complaint',
];

export default function CounterDashboard({ counters, onNew, onNext }) {
  return (
    <div className="bg-gray-100 p-6">
      <h2 className="text-2xl font-bold text-center mb-6">Counters Status</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {PURPOSE_COUNTERS.map((purpose, idx) => {
          const entry = counters[purpose] || { current: null, queue: [], urgentQueue: [] };
          const { current, queue, urgentQueue } = entry;

          // totals
          const urgentWaiting = (urgentQueue && urgentQueue.length) || 0;
          const normalWaiting = (queue && queue.length) || 0;
          const totalTokens = (current ? 1 : 0) + urgentWaiting + normalWaiting;

          // Display current serving token, or the next one waiting (urgent first, then normal)
          const nextWaiting = (urgentWaiting > 0) ? urgentQueue[0] : (normalWaiting > 0 ? queue[0] : null);
          const displayToken = current || nextWaiting;
          const isUrgent = displayToken && displayToken.isUrgent;

          // Next should be enabled only when there are at least two tokens in the system
          // (e.g. someone being served AND at least one waiting, or two waiting)
          const canNext = totalTokens >= 2;
          
          return (
            <div
              key={purpose}
              className="bg-white p-4 rounded-lg shadow flex flex-col items-center"
            >
              <div className="text-gray-500 text-sm mb-1">Counter {idx + 1}</div>
              <div className="flex items-center space-x-2">
                <div className="text-xl font-semibold text-blue-600">
                  {displayToken && displayToken.tokenNumber != null ? displayToken.tokenNumber : '—'}
                </div>
                {isUrgent && (
                  <span className="text-xs bg-red-500 text-white px-1 rounded">URGENT</span>
                )}
              </div>
              <div className="text-gray-400 text-xs mt-1">{purpose}</div>
              <div className="mt-3">
                <button
                  onClick={() => onNext && onNext(purpose)}
                  disabled={!canNext}
                  className={`px-3 py-1 text-sm rounded ${canNext ? 'bg-green-500 text-white hover:bg-green-600' : 'bg-gray-300 text-gray-600 cursor-not-allowed'}`}
                >
                  Next
                </button>
              </div>
              <div className="text-xs text-gray-500 mt-1">
                {(() => {
                  // If we're showing a waiting token as the display (because current is null),
                  // don't count that same token in the waiting counts shown below.
                  let showUrgent = urgentWaiting;
                  let showNormal = normalWaiting;
                  if (!current && displayToken) {
                    if (displayToken.isUrgent) showUrgent = Math.max(0, showUrgent - 1);
                    else showNormal = Math.max(0, showNormal - 1);
                  }

                  return (
                    <>
                      {showUrgent > 0 && (
                        <div className="text-red-600 font-medium">urgent waiting: {showUrgent}</div>
                      )}
                      {showNormal > 0 && (
                        <div>normal waiting: {showNormal}</div>
                      )}
                      {showUrgent === 0 && showNormal === 0 && (
                        <div className="text-gray-400">no waiting</div>
                      )}
                    </>
                  );
                })()}
              </div>
            </div>
          );
        })}
      </div>
      <div className="text-center mt-8">
        <button
          onClick={onNew}
          className="px-5 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          Generate New Token
        </button>
      </div>
    </div>
  );
}
