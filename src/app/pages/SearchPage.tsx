import { useState } from "react";
import { Search, TrendingUp, Star, ArrowUpRight, ArrowDownRight, Filter } from "lucide-react";
import { Link } from "react-router";

const stockData = [
  { 
    symbol: "AAPL", 
    name: "Apple Inc.", 
    price: 155.82, 
    change: 2.45, 
    changePercent: 1.6, 
    marketCap: "2.5T",
    volume: "52.3M",
    sector: "Technology",
    sentiment: "bullish"
  },
  { 
    symbol: "MSFT", 
    name: "Microsoft Corporation", 
    price: 318.56, 
    change: -1.23, 
    changePercent: -0.38, 
    marketCap: "2.4T",
    volume: "28.1M",
    sector: "Technology",
    sentiment: "neutral"
  },
  { 
    symbol: "GOOGL", 
    name: "Alphabet Inc.", 
    price: 128.34, 
    change: 3.21, 
    changePercent: 2.56, 
    marketCap: "1.6T",
    volume: "31.2M",
    sector: "Technology",
    sentiment: "bullish"
  },
  { 
    symbol: "TSLA", 
    name: "Tesla, Inc.", 
    price: 245.67, 
    change: -5.43, 
    changePercent: -2.16, 
    marketCap: "780B",
    volume: "125.8M",
    sector: "Automotive",
    sentiment: "bearish"
  },
  { 
    symbol: "AMZN", 
    name: "Amazon.com Inc.", 
    price: 142.89, 
    change: 1.87, 
    changePercent: 1.32, 
    marketCap: "1.5T",
    volume: "43.7M",
    sector: "Consumer Cyclical",
    sentiment: "bullish"
  },
  { 
    symbol: "NVDA", 
    name: "NVIDIA Corporation", 
    price: 725.38, 
    change: 12.56, 
    changePercent: 1.76, 
    marketCap: "1.8T",
    volume: "48.2M",
    sector: "Technology",
    sentiment: "bullish"
  },
  { 
    symbol: "META", 
    name: "Meta Platforms Inc.", 
    price: 382.45, 
    change: -3.21, 
    changePercent: -0.83, 
    marketCap: "980B",
    volume: "18.5M",
    sector: "Technology",
    sentiment: "neutral"
  },
  { 
    symbol: "JPM", 
    name: "JPMorgan Chase & Co.", 
    price: 158.92, 
    change: 0.87, 
    changePercent: 0.55, 
    marketCap: "465B",
    volume: "12.3M",
    sector: "Financial",
    sentiment: "neutral"
  },
];

export function SearchPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSector, setSelectedSector] = useState("all");
  const [sortBy, setSortBy] = useState("marketCap");
  
  const sectors = ["all", "Technology", "Financial", "Healthcare", "Consumer Cyclical", "Automotive"];
  
  const filteredStocks = stockData
    .filter(stock => 
      (selectedSector === "all" || stock.sector === selectedSector) &&
      (stock.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
       stock.name.toLowerCase().includes(searchQuery.toLowerCase()))
    )
    .sort((a, b) => {
      if (sortBy === "change") return b.changePercent - a.changePercent;
      if (sortBy === "price") return b.price - a.price;
      return 0; // marketCap
    });
  
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Search Stocks</h1>
          <p className="text-gray-600 mt-1">Find and analyze stocks with powerful filters</p>
        </div>
        
        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by symbol or company name..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            
            <div className="flex gap-3">
              <div className="flex-1">
                <select
                  value={selectedSector}
                  onChange={(e) => setSelectedSector(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {sectors.map(sector => (
                    <option key={sector} value={sector}>
                      {sector === "all" ? "All Sectors" : sector}
                    </option>
                  ))}
                </select>
              </div>
              
              <div className="flex-1">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="marketCap">Market Cap</option>
                  <option value="change">% Change</option>
                  <option value="price">Price</option>
                </select>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-2 mt-4 text-sm text-gray-600">
            <Filter className="w-4 h-4" />
            <span>Showing {filteredStocks.length} results</span>
          </div>
        </div>
        
        {/* Stock Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredStocks.map((stock) => (
            <Link
              key={stock.symbol}
              to={`/stock/${stock.symbol}`}
              className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-lg hover:border-blue-300 transition-all cursor-pointer"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-xl font-bold text-gray-900">{stock.symbol}</h3>
                    <button className="p-1 hover:bg-gray-100 rounded">
                      <Star className="w-4 h-4 text-gray-400" />
                    </button>
                  </div>
                  <p className="text-sm text-gray-600">{stock.name}</p>
                </div>
                <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                  stock.sentiment === 'bullish' 
                    ? 'bg-green-100 text-green-800'
                    : stock.sentiment === 'bearish'
                    ? 'bg-red-100 text-red-800'
                    : 'bg-gray-100 text-gray-800'
                }`}>
                  {stock.sentiment}
                </span>
              </div>
              
              <div className="mb-4">
                <div className="text-3xl font-bold text-gray-900 mb-1">
                  ${stock.price.toFixed(2)}
                </div>
                <div className={`flex items-center gap-1 ${
                  stock.change >= 0 ? 'text-green-600' : 'text-red-600'
                }`}>
                  {stock.change >= 0 ? (
                    <ArrowUpRight className="w-4 h-4" />
                  ) : (
                    <ArrowDownRight className="w-4 h-4" />
                  )}
                  <span className="font-medium">
                    {stock.change >= 0 ? '+' : ''}{stock.change.toFixed(2)} 
                    ({stock.change >= 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%)
                  </span>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200">
                <div>
                  <p className="text-xs text-gray-500 mb-1">Market Cap</p>
                  <p className="font-semibold text-gray-900">{stock.marketCap}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Volume</p>
                  <p className="font-semibold text-gray-900">{stock.volume}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-xs text-gray-500 mb-1">Sector</p>
                  <p className="font-semibold text-gray-900">{stock.sector}</p>
                </div>
              </div>
              
              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">View Details</span>
                  <TrendingUp className="w-4 h-4 text-blue-600" />
                </div>
              </div>
            </Link>
          ))}
        </div>
        
        {filteredStocks.length === 0 && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
            <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No results found</h3>
            <p className="text-gray-600">Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </div>
  );
}
