import { useState } from 'react';
import DateRangePicker from '../src/components/DateRangePicker';

function App() {
  const [dateRange, setDateRange] = useState<any>(null);

  const handleDateRangeChange = (range: any) => {
    console.log('Date range changed:', range);
    setDateRange(range);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            DateRangePicker Component
          </h1>
          <p className="text-lg text-gray-600">
            Test your custom date range picker component with time selection
          </p>
        </div>

        <div className="grid gap-8">
          {/* Basic Usage */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">
              Basic Usage
            </h2>
            <div className="max-w-md">
              <DateRangePicker
                onChange={handleDateRangeChange}
                defaultValue="7d"
              />
            </div>
          </div>

          {/* Different Default Values */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">
              Different Presets
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">
                  Last 24 Hours
                </label>
                <DateRangePicker
                  onChange={handleDateRangeChange}
                  defaultValue="24h"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">
                  Last 7 Days
                </label>
                <DateRangePicker
                  onChange={handleDateRangeChange}
                  defaultValue="7d"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">
                  Last 30 Days
                </label>
                <DateRangePicker
                  onChange={handleDateRangeChange}
                  defaultValue="30d"
                />
              </div>
            </div>
          </div>

          {/* Selected Range Display */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">
              Selected Date Range
            </h2>
            {dateRange ? (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-sm font-medium text-gray-600">
                      Start:
                    </span>
                    <p className="text-lg font-semibold text-gray-900 mt-1">
                      {dateRange.startDate?.toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-gray-600">
                      End:
                    </span>
                    <p className="text-lg font-semibold text-gray-900 mt-1">
                      {dateRange.endDate?.toLocaleString()}
                    </p>
                  </div>
                </div>
                {dateRange.preset && (
                  <div className="mt-3 pt-3 border-t border-blue-200">
                    <span className="text-sm font-medium text-gray-600">
                      Preset:
                    </span>
                    <span className="ml-2 text-sm text-blue-600">
                      {dateRange.preset}
                    </span>
                  </div>
                )}
              </div>
            ) : (
              <p className="text-gray-500 italic">
                No date range selected yet. Try selecting a range above!
              </p>
            )}
          </div>

          {/* JSON Output */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">
              JSON Output
            </h2>
            <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-auto text-sm">
              {JSON.stringify(dateRange, null, 2)}
            </pre>
          </div>
        </div>

        {/* Instructions */}
        <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-yellow-900 mb-2">
            💡 Development Tips
          </h3>
          <ul className="list-disc list-inside space-y-1 text-yellow-800">
            <li>Hot Module Replacement is enabled - changes will reflect instantly</li>
            <li>Check the browser console for any errors or logs</li>
            <li>Test all preset options and custom date selections</li>
            <li>Verify time selection works correctly with AM/PM</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default App;