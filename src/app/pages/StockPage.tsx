import { useParams } from "react-router";
import { 
  ArrowLeft, 
  TrendingUp, 
  TrendingDown, 
  Star,
  Share2,
  Bell,
  Activity,
  DollarSign,
  BarChart3,
  MessageSquare
} from "lucide-react";
import { Link } from "react-router";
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

const stockDetails = {
  AAPL: {
    symbol: "AAPL",
    name: "Apple Inc.",
    price: 155.82,
    change: 2.45,
    changePercent: 1.6,
    marketCap: "2.5T",
    volume: "52.3M",
    avgVolume: "48.1M",
    peRatio: 28.5,
    dividend: "0.96%",
    high52w: 198.23,
    low52w: 124.17,
    sector: "Technology",
    description: "Apple Inc. designs, manufactures, and markets smartphones, personal computers, tablets, wearables, and accessories worldwide.",
    sentiment: "bullish",
  },
  // Add more stocks as needed
};

const historicalData = [
  { date: "Feb 5", price: 148.2, volume: 45000000 },
  { date: "Feb 6", price: 149.8, volume: 48000000 },
  { date: "Feb 7", price: 147.5, volume: 52000000 },
  { date: "Feb 8", price: 151.3, volume: 49000000 },
  { date: "Feb 9", price: 150.7, volume: 46000000 },
  { date: "Feb 10", price: 153.2, volume: 51000000 },
  { date: "Feb 11", price: 154.8, volume: 53000000 },
  { date: "Feb 12", price: 155.8, volume: 52300000 },
];

const technicalData = [
  { date: "Feb 5", price: 148.2, sma20: 147.5, sma50: 145.2, bb_upper: 152, bb_lower: 143 },
  { date: "Feb 6", price: 149.8, sma20: 148.1, sma50: 145.5, bb_upper: 153, bb_lower: 143.2 },
  { date: "Feb 7", price: 147.5, sma20: 148.0, sma50: 145.8, bb_upper: 152.5, bb_lower: 143.5 },
  { date: "Feb 8", price: 151.3, sma20: 149.2, sma50: 146.1, bb_upper: 154, bb_lower: 144.4 },
  { date: "Feb 9", price: 150.7, sma20: 149.5, sma50: 146.4, bb_upper: 154.5, bb_lower: 144.5 },
  { date: "Feb 10", price: 153.2, sma20: 150.8, sma50: 146.8, bb_upper: 156, bb_lower: 145.6 },
  { date: "Feb 11", price: 154.8, sma20: 151.9, sma50: 147.2, bb_upper: 157, bb_lower: 146.8 },
  { date: "Feb 12", price: 155.8, sma20: 152.8, sma50: 147.6, bb_upper: 158, bb_lower: 147.6 },
];

const sentimentData = [
  { source: "Financial News", sentiment: "Positive", score: 0.78, articles: 24 },
  { source: "Social Media", sentiment: "Very Positive", score: 0.85, articles: 156 },
  { source: "Analyst Reports", sentiment: "Positive", score: 0.72, articles: 8 },
  { source: "Reddit/Forums", sentiment: "Neutral", score: 0.55, articles: 89 },
];

const newsItems = [
  {
    title: "Apple Announces Record Q1 Earnings",
    source: "Bloomberg",
    time: "2 hours ago",
    sentiment: "positive",
  },
  {
    title: "iPhone 16 Pre-Orders Exceed Expectations",
    source: "Reuters",
    time: "5 hours ago",
    sentiment: "positive",
  },
  {
    title: "Apple Expanding Services Division",
    source: "CNBC",
    time: "1 day ago",
    sentiment: "positive",
  },
];

export function StockPage() {
  const { symbol } = useParams();
  const stock = stockDetails[symbol as keyof typeof stockDetails] || stockDetails.AAPL;
  
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link 
          to="/search" 
          className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Search
        </Link>
        
        {/* Stock Header */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-4 mb-2">
                <h1 className="text-3xl font-bold text-gray-900">{stock.symbol}</h1>
                <span className={`inline-flex px-3 py-1 text-sm font-medium rounded-full ${
                  stock.sentiment === 'bullish' 
                    ? 'bg-green-100 text-green-800'
                    : stock.sentiment === 'bearish'
                    ? 'bg-red-100 text-red-800'
                    : 'bg-gray-100 text-gray-800'
                }`}>
                  {stock.sentiment}
                </span>
              </div>
              <p className="text-gray-600 mb-3">{stock.name}</p>
              <p className="text-gray-700 text-sm">{stock.description}</p>
            </div>
            
            <div className="flex gap-2">
              <button className="p-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                <Star className="w-5 h-5 text-gray-600" />
              </button>
              <button className="p-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                <Bell className="w-5 h-5 text-gray-600" />
              </button>
              <button className="p-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                <Share2 className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-gray-200">
            <div>
              <p className="text-sm text-gray-500 mb-1">Price</p>
              <div className="flex items-baseline gap-2">
                <p className="text-2xl font-bold text-gray-900">${stock.price.toFixed(2)}</p>
                <span className={`text-sm font-medium ${
                  stock.change >= 0 ? 'text-green-600' : 'text-red-600'
                }`}>
                  {stock.change >= 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%
                </span>
              </div>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Market Cap</p>
              <p className="text-lg font-semibold text-gray-900">{stock.marketCap}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Volume</p>
              <p className="text-lg font-semibold text-gray-900">{stock.volume}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">P/E Ratio</p>
              <p className="text-lg font-semibold text-gray-900">{stock.peRatio}</p>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Charts Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Price Chart */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Price History</h2>
              <ResponsiveContainer width="100%" height={350}>
                <AreaChart data={historicalData}>
                  <defs>
                    <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                  <XAxis dataKey="date" stroke="#6B7280" />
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
                    strokeWidth={3}
                    fillOpacity={1} 
                    fill="url(#colorPrice)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            
            {/* Technical Analysis */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Technical Analysis</h2>
              <ResponsiveContainer width="100%" height={350}>
                <LineChart data={technicalData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                  <XAxis dataKey="date" stroke="#6B7280" />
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
                  <Line type="monotone" dataKey="bb_upper" stroke="#EF4444" strokeWidth={1} name="BB Upper" strokeDasharray="3 3" />
                  <Line type="monotone" dataKey="bb_lower" stroke="#EF4444" strokeWidth={1} name="BB Lower" strokeDasharray="3 3" />
                </LineChart>
              </ResponsiveContainer>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-gray-200">
                <div>
                  <p className="text-xs text-gray-500 mb-1">RSI (14)</p>
                  <p className="font-semibold text-gray-900">68.5</p>
                  <span className="text-xs text-orange-600">Overbought Zone</span>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">MACD</p>
                  <p className="font-semibold text-gray-900">+1.23</p>
                  <span className="text-xs text-green-600">Bullish Signal</span>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">52W High</p>
                  <p className="font-semibold text-gray-900">${stock.high52w}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">52W Low</p>
                  <p className="font-semibold text-gray-900">${stock.low52w}</p>
                </div>
              </div>
            </div>
            
            {/* Volume Chart */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Trading Volume</h2>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={historicalData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                  <XAxis dataKey="date" stroke="#6B7280" />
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
          </div>
          
          {/* Sidebar */}
          <div className="space-y-6">
            {/* Key Stats */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Key Statistics</h2>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Open</span>
                  <span className="font-semibold text-gray-900">$153.45</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">High</span>
                  <span className="font-semibold text-gray-900">$156.20</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Low</span>
                  <span className="font-semibold text-gray-900">$153.10</span>
                </div>
                <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                  <span className="text-gray-600">Avg Volume</span>
                  <span className="font-semibold text-gray-900">{stock.avgVolume}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Dividend Yield</span>
                  <span className="font-semibold text-gray-900">{stock.dividend}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Sector</span>
                  <span className="font-semibold text-gray-900">{stock.sector}</span>
                </div>
              </div>
            </div>
            
            {/* Sentiment Analysis */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <MessageSquare className="w-5 h-5" />
                Sentiment Analysis
              </h2>
              <div className="space-y-4">
                {sentimentData.map((item, index) => (
                  <div key={index}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-gray-600">{item.source}</span>
                      <span className={`text-xs font-medium ${
                        item.score > 0.7 ? 'text-green-600' : 
                        item.score > 0.5 ? 'text-yellow-600' : 'text-red-600'
                      }`}>
                        {item.sentiment}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-1">
                      <div 
                        className={`h-2 rounded-full ${
                          item.score > 0.7 ? 'bg-green-500' : 
                          item.score > 0.5 ? 'bg-yellow-500' : 'bg-red-500'
                        }`}
                        style={{ width: `${item.score * 100}%` }}
                      ></div>
                    </div>
                    <span className="text-xs text-gray-500">{item.articles} articles</span>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Recent News */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent News</h2>
              <div className="space-y-4">
                {newsItems.map((news, index) => (
                  <div key={index} className="pb-4 border-b border-gray-200 last:border-0 last:pb-0">
                    <h3 className="font-medium text-gray-900 mb-1">{news.title}</h3>
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <span>{news.source}</span>
                      <span>•</span>
                      <span>{news.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
