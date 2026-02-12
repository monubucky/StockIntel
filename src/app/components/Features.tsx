import { TrendingUp, LineChart, Bell, MessageSquare, BarChart3, Lightbulb } from "lucide-react";

const features = [
  {
    icon: TrendingUp,
    title: "Real-Time Monitoring",
    description: "Live stock prices, trading volume, and volatility metrics updated in real-time for informed decision-making.",
  },
  {
    icon: LineChart,
    title: "Technical Analysis",
    description: "Moving averages, RSI, MACD, and Bollinger Bands with clear visualizations and trend indicators.",
  },
  {
    icon: MessageSquare,
    title: "Sentiment Analysis",
    description: "Track news and social media sentiment linked to stock movements and market psychology.",
  },
  {
    icon: Bell,
    title: "Custom Alerts",
    description: "Set alerts for price thresholds, unusual volume spikes, and trend reversals to never miss opportunities.",
  },
  {
    icon: BarChart3,
    title: "Interactive Dashboard",
    description: "Dynamic charts with historical comparisons and multi-timeframe analysis for deeper insights.",
  },
  {
    icon: Lightbulb,
    title: "Explainable Insights",
    description: "Clear reasoning behind every alert and recommendation - no black box decisions.",
  },
];

export function Features() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Everything You Need to Succeed
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive tools and insights designed for both beginners and professional traders.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div 
                key={index}
                className="p-6 rounded-xl border border-gray-200 hover:border-blue-500 hover:shadow-lg transition-all group"
              >
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-600 transition-colors">
                  <Icon className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}