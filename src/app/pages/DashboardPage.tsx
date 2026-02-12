import { useState } from "react";
import { 
  TrendingUp, 
  TrendingDown, 
  Activity, 
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
  RefreshCw
} from "lucide-react";
import { 
  LineChart, 
  Line, 
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Legend
} from "recharts";

// Mock data for demonstration
const marketData = [
  { time: "09:30", price: 150.2, volume: 1200000, rsi: 45 },
  { time: "10:00", price: 151.8, volume: 1450000, rsi: 52 },
  { time: "10:30", price: 149.5, volume: 1800000, rsi: 38 },
  { time: "11:00", price: 152.3, volume: 1350000, rsi: 58 },
  { time: "11:30", price: 153.7, volume: 1600000, rsi: 65 },
  { time: "12:00", price: 152.9, volume: 1100000, rsi: 61 },
  { time: "12:30", price: 154.2, volume: 1900000, rsi: 68 },
  { time: "13:00", price: 155.8, volume: 2100000, rsi: 72 },
];

const technicalIndicators = [
  { time: "09:30", sma20: 150, sma50: 148, price: 150.2 },
  { time: "10:00", sma20: 150.5, sma50: 148.2, price: 151.8 },
  { time: "10:30", sma20: 150.2, sma50: 148.4, price: 149.5 },
  { time: "11:00", sma20: 151, sma50: 148.6, price: 152.3 },
  { time: "11:30", sma20: 151.8, sma50: 148.8, price: 153.7 },
  { time: "12:00", sma20: 152.2, sma50: 149, price: 152.9 },
  { time: "12:30", sma20: 152.8, sma50: 149.2, price: 154.2 },
  { time: "13:00", sma20: 153.5, sma50: 149.5, price: 155.8 },
];

const topStocks = [
  { symbol: "AAPL", name: "Apple Inc.", price: 155.82, change: 2.45, changePercent: 1.6, sentiment: "bullish" },
  { symbol: "MSFT", name: "Microsoft Corp.", price: 318.56, change: -1.23, changePercent: -0.38, sentiment: "neutral" },
  { symbol: "GOOGL", name: "Alphabet Inc.", price: 128.34, change: 3.21, changePercent: 2.56, sentiment: "bullish" },
  { symbol: "TSLA", name: "Tesla Inc.", price: 245.67, change: -5.43, changePercent: -2.16, sentiment: "bearish" },
  { symbol: "AMZN", name: "Amazon.com Inc.", price: 142.89, change: 1.87, changePercent: 1.32, sentiment: "bullish" },
];

export function DashboardPage() {
  const [refreshing, setRefreshing] = useState(false);
  
  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };
  
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Market Dashboard</h1>
            <p className="text-gray-600 mt-1">Real-time market intelligence and analytics</p>
          </div>
          <button 
            onClick={handleRefresh}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>
        
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Market Cap</span>
              <DollarSign className="w-5 h-5 text-blue-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900">$2.8T</div>
            <div className="flex items-center gap-1 text-green-600 text-sm mt-2">
              <ArrowUpRight className="w-4 h-4" />
              <span>+2.4%</span>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Trading Volume</span>
              <Activity className="w-5 h-5 text-purple-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900">1.5B</div>
            <div className="flex items-center gap-1 text-green-600 text-sm mt-2">
              <ArrowUpRight className="w-4 h-4" />
              <span>+12.3%</span>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Gainers</span>
              <TrendingUp className="w-5 h-5 text-green-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900">1,247</div>
            <div className="flex items-center gap-1 text-green-600 text-sm mt-2">
              <span>+234 from yesterday</span>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Losers</span>
              <TrendingDown className="w-5 h-5 text-red-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900">892</div>
            <div className="flex items-center gap-1 text-red-600 text-sm mt-2">
              <ArrowDownRight className="w-4 h-4" />
              <span>-112 from yesterday</span>
            </div>
          </div>
        </div>
        
        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Price Chart */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Price Movement</h2>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={marketData}>
                <defs>
                  <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="time" stroke="#6B7280" />
                <YAxis stroke="#6B7280" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #E5E7EB',
                    borderRadius: '8px'
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="price" 
                  stroke="#3B82F6" 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#colorPrice)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          
          {/* Volume Chart */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Trading Volume</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={marketData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="time" stroke="#6B7280" />
                <YAxis stroke="#6B7280" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #E5E7EB',
                    borderRadius: '8px'
                  }}
                />
                <Bar dataKey="volume" fill="#8B5CF6" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          
          {/* Technical Indicators */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Technical Indicators</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={technicalIndicators}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="time" stroke="#6B7280" />
                <YAxis stroke="#6B7280" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #E5E7EB',
                    borderRadius: '8px'
                  }}
                />
                <Legend />
                <Line type="monotone" dataKey="price" stroke="#3B82F6" strokeWidth={2} name="Price" />
                <Line type="monotone" dataKey="sma20" stroke="#10B981" strokeWidth={2} name="SMA 20" strokeDasharray="5 5" />
                <Line type="monotone" dataKey="sma50" stroke="#F59E0B" strokeWidth={2} name="SMA 50" strokeDasharray="5 5" />
              </LineChart>
            </ResponsiveContainer>
          </div>
          
          {/* RSI Chart */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">RSI Indicator</h2>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={marketData}>
                <defs>
                  <linearGradient id="colorRSI" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="time" stroke="#6B7280" />
                <YAxis domain={[0, 100]} stroke="#6B7280" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #E5E7EB',
                    borderRadius: '8px'
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="rsi" 
                  stroke="#8B5CF6" 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#colorRSI)" 
                />
              </AreaChart>
            </ResponsiveContainer>
            <div className="mt-2 flex gap-4 text-sm">
              <span className="text-gray-600">Overbought: <span className="font-semibold">70+</span></span>
              <span className="text-gray-600">Oversold: <span className="font-semibold">&lt;30</span></span>
            </div>
          </div>
        </div>
        
        {/* Top Stocks Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">Top Movers</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Symbol
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Price
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Change
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Sentiment
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {topStocks.map((stock) => (
                  <tr key={stock.symbol} className="hover:bg-gray-50 cursor-pointer">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="font-semibold text-gray-900">{stock.symbol}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-600">{stock.name}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">${stock.price.toFixed(2)}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className={`flex items-center gap-1 ${
                        stock.change >= 0 ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {stock.change >= 0 ? (
                          <ArrowUpRight className="w-4 h-4" />
                        ) : (
                          <ArrowDownRight className="w-4 h-4" />
                        )}
                        <span className="text-sm font-medium">
                          {stock.change >= 0 ? '+' : ''}{stock.changePercent}%
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                        stock.sentiment === 'bullish' 
                          ? 'bg-green-100 text-green-800'
                          : stock.sentiment === 'bearish'
                          ? 'bg-red-100 text-red-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {stock.sentiment}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
