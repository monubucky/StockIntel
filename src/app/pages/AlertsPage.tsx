import { useState } from "react";
import { 
  Bell, 
  TrendingUp, 
  TrendingDown, 
  Volume2, 
  AlertTriangle,
  Plus,
  Trash2,
  Edit
} from "lucide-react";

const mockAlerts = [
  {
    id: 1,
    type: "price",
    symbol: "AAPL",
    condition: "Price above $160",
    status: "active",
    triggered: false,
    createdAt: "2026-02-10",
  },
  {
    id: 2,
    type: "volume",
    symbol: "TSLA",
    condition: "Volume spike >2M",
    status: "triggered",
    triggered: true,
    triggeredAt: "2026-02-12 10:32 AM",
    createdAt: "2026-02-08",
  },
  {
    id: 3,
    type: "trend",
    symbol: "GOOGL",
    condition: "Trend reversal detected",
    status: "active",
    triggered: false,
    createdAt: "2026-02-11",
  },
  {
    id: 4,
    type: "rsi",
    symbol: "MSFT",
    condition: "RSI below 30 (Oversold)",
    status: "active",
    triggered: false,
    createdAt: "2026-02-09",
  },
  {
    id: 5,
    type: "price",
    symbol: "AMZN",
    condition: "Price below $140",
    status: "triggered",
    triggered: true,
    triggeredAt: "2026-02-12 09:15 AM",
    createdAt: "2026-02-07",
  },
];

const recentNotifications = [
  {
    id: 1,
    symbol: "TSLA",
    message: "Volume spike detected - 2.3M shares traded in last hour",
    type: "volume",
    time: "10:32 AM",
    severity: "high",
  },
  {
    id: 2,
    symbol: "AMZN",
    message: "Price dropped below $140 threshold",
    type: "price",
    time: "09:15 AM",
    severity: "medium",
  },
  {
    id: 3,
    symbol: "NVDA",
    message: "Bullish crossover detected - SMA 20 crossed above SMA 50",
    type: "trend",
    time: "Yesterday",
    severity: "low",
  },
  {
    id: 4,
    symbol: "META",
    message: "RSI reached oversold territory at 28",
    type: "rsi",
    time: "Yesterday",
    severity: "medium",
  },
];

export function AlertsPage() {
  const [showNewAlert, setShowNewAlert] = useState(false);
  
  const getAlertIcon = (type: string) => {
    switch (type) {
      case "price":
        return <TrendingUp className="w-5 h-5" />;
      case "volume":
        return <Volume2 className="w-5 h-5" />;
      case "trend":
        return <TrendingDown className="w-5 h-5" />;
      case "rsi":
        return <AlertTriangle className="w-5 h-5" />;
      default:
        return <Bell className="w-5 h-5" />;
    }
  };
  
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "bg-red-100 text-red-800 border-red-200";
      case "medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "low":
        return "bg-blue-100 text-blue-800 border-blue-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };
  
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Smart Alerts</h1>
            <p className="text-gray-600 mt-1">Custom notifications for price, volume, and trend changes</p>
          </div>
          <button 
            onClick={() => setShowNewAlert(!showNewAlert)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="w-4 h-4" />
            New Alert
          </button>
        </div>
        
        {/* New Alert Form */}
        {showNewAlert && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Create New Alert</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Stock Symbol
                </label>
                <input 
                  type="text" 
                  placeholder="e.g., AAPL"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Alert Type
                </label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option>Price Alert</option>
                  <option>Volume Alert</option>
                  <option>Trend Reversal</option>
                  <option>RSI Alert</option>
                  <option>MACD Crossover</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Condition
                </label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option>Above</option>
                  <option>Below</option>
                  <option>Crosses</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Value
                </label>
                <input 
                  type="number" 
                  placeholder="e.g., 160"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                Create Alert
              </button>
              <button 
                onClick={() => setShowNewAlert(false)}
                className="px-6 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
        
        {/* Recent Notifications */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Notifications</h2>
          <div className="space-y-3">
            {recentNotifications.map((notification) => (
              <div 
                key={notification.id}
                className={`p-4 rounded-lg border ${getSeverityColor(notification.severity)}`}
              >
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 mt-0.5">
                    {getAlertIcon(notification.type)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold">{notification.symbol}</span>
                      <span className="text-xs opacity-70">{notification.time}</span>
                    </div>
                    <p className="text-sm">{notification.message}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Active Alerts */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">My Alerts</h2>
          </div>
          <div className="divide-y divide-gray-200">
            {mockAlerts.map((alert) => (
              <div 
                key={alert.id}
                className="p-6 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-start gap-4 flex-1">
                    <div className={`p-3 rounded-lg ${
                      alert.triggered 
                        ? 'bg-green-100 text-green-600' 
                        : 'bg-blue-100 text-blue-600'
                    }`}>
                      {getAlertIcon(alert.type)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-semibold text-gray-900 text-lg">
                          {alert.symbol}
                        </h3>
                        <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                          alert.status === 'triggered' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-blue-100 text-blue-800'
                        }`}>
                          {alert.status}
                        </span>
                      </div>
                      <p className="text-gray-600 mb-2">{alert.condition}</p>
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span>Created: {alert.createdAt}</span>
                        {alert.triggered && alert.triggeredAt && (
                          <span className="text-green-600 font-medium">
                            Triggered: {alert.triggeredAt}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                      <Edit className="w-5 h-5" />
                    </button>
                    <button className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Explainable Insights */}
        <div className="mt-8 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-200">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-blue-600 rounded-lg">
              <AlertTriangle className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                How Our Alerts Work
              </h3>
              <p className="text-gray-700 mb-3">
                All alerts are based on real-time data analysis and technical indicators. We provide 
                clear reasoning for each alert:
              </p>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span><strong>Price Alerts:</strong> Triggered when stock price crosses your specified threshold</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span><strong>Volume Alerts:</strong> Detect unusual trading activity that may indicate significant market movements</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span><strong>Trend Reversals:</strong> Identified using moving average crossovers and momentum indicators</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span><strong>RSI Alerts:</strong> Warn about oversold (&lt;30) or overbought (&gt;70) conditions</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
