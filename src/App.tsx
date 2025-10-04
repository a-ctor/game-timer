import "./App.css";

export function App() {
  return (
    <div>
      <div className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
        <div className="flex flex-col items-center space-y-6">
          <div className="text-6xl font-bold text-gray-800">
            12:34
          </div>
          <div className="text-lg text-gray-500">
            Time Bank: 05:00
          </div>
          <div className="flex items-center space-x-4">
            <button className="bg-blue-600 text-white text-xl font-semibold py-3 px-8 rounded-lg shadow-md hover:bg-blue-700 transition">
              Start
            </button>
            <button className="bg-gray-300 text-gray-700 text-sm font-medium py-2 px-4 rounded hover:bg-gray-400 transition">
              Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
