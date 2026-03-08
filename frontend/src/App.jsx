import React, { useState } from 'react';
import UserForm from './UserForm';
import CounterDashboard from './components/CounterDashboard';
import Navbar from './components/Navbar';

const INITIAL_COUNTERS = {
  'ID Creation': { current: null, queue: [], urgentQueue: [] },
  FIR: { current: null, queue: [], urgentQueue: [] },
  Passport: { current: null, queue: [], urgentQueue: [] },
  Complaint: { current: null, queue: [], urgentQueue: [] },
};

function App() {
  const [counters, setCounters] = useState(INITIAL_COUNTERS);
  const [showDashboard, setShowDashboard] = useState(false);

  function handleTokenGenerated(purpose, token) {
    setCounters((prev) => {
      const existing = prev[purpose] || { current: null, queue: [], urgentQueue: [] };
      let newUrgent = [...existing.urgentQueue];
      let newNormal = [...existing.queue];
      if (token.isUrgent) {
        newUrgent.push(token);
      } else {
        newNormal.push(token);
      }
      // Don't automatically serve - keep in queue, let "Next" button handle it
      return {
        ...prev,
        [purpose]: { current: existing.current, queue: newNormal, urgentQueue: newUrgent },
      };
    });
  }

  async function handleNext(purpose) {
    try {
      const existing = counters[purpose] || { current: null, queue: [], urgentQueue: [] };

      if (existing.current && existing.current._id) {
        await fetch(`http://localhost:5000/api/counter/complete/${existing.current._id}`, {
          method: 'PUT',
        });
      }

      const response = await fetch(`http://localhost:5000/api/counter/next/${purpose}`, {
        method: 'POST',
      });

      if (!response.ok) {
        setCounters((prev) => ({
          ...prev,
          [purpose]: { ...prev[purpose], current: null },
        }));
        return;
      }

      const nextToken = await response.json();

      setCounters((prev) => {
        const existing = prev[purpose] || { current: null, queue: [], urgentQueue: [] };
        let newUrgent = [...existing.urgentQueue];
        let newNormal = [...existing.queue];

        if (newUrgent.length > 0) {
          const [first, ...rest] = newUrgent;
          return {
            ...prev,
            [purpose]: { current: nextToken, queue: newNormal, urgentQueue: rest },
          };
        }
        if (newNormal.length > 0) {
          const [first, ...rest] = newNormal;
          return {
            ...prev,
            [purpose]: { current: nextToken, queue: rest, urgentQueue: newUrgent },
          };
        }

        return {
          ...prev,
          [purpose]: { current: nextToken, queue: newNormal, urgentQueue: newUrgent },
        };
      });
    } catch (error) {
      console.error('Error getting next token:', error);
    }
  }

  return (
    <div className="App">
      <Navbar onToggleDashboard={() => setShowDashboard((s) => !s)} />

      {/* Main content */}
      <UserForm onTokenGenerated={handleTokenGenerated} />

      {/* Dashboard modal */}
      {showDashboard && (
        <div className="fixed inset-0 bg-black/40 z-40 flex items-center justify-center p-6">
          <div className="bg-white rounded-lg w-full max-w-5xl shadow-lg z-50">
            <div className="flex items-center justify-between p-4 border-b">
              <h3 className="text-lg font-semibold">Counters Status</h3>
              <button
                onClick={() => setShowDashboard(false)}
                className="px-3 py-1 bg-gray-200 rounded"
              >
                Close
              </button>
            </div>
            <CounterDashboard
              counters={counters}
              onNew={() => setShowDashboard(false)}
              onNext={handleNext}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;