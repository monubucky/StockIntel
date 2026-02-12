import { Database, Brain, Target } from "lucide-react";

const steps = [
  {
    icon: Database,
    title: "Live Data Ingestion",
    description: "Real-time stock data from Alpha Vantage and IEX Cloud APIs, combined with news sentiment from multiple sources.",
  },
  {
    icon: Brain,
    title: "Analytics & Processing",
    description: "Technical indicators calculated in real-time using time-series analysis and ML models for pattern recognition.",
  },
  {
    icon: Target,
    title: "Actionable Insights",
    description: "Clear, explainable recommendations with custom alerts delivered through an interactive dashboard.",
  },
];

export function HowItWorks() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            How It Works
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Three simple steps to start making better investment decisions today.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="relative">
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-16 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-blue-500 to-blue-300"></div>
                )}
                <div className="relative bg-white p-8 rounded-xl shadow-md">
                  <div className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mb-4">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="absolute -top-4 -left-4 w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-2xl font-bold text-blue-600">{index + 1}</span>
                    </div>
                    <h3 className="text-2xl font-semibold text-gray-900 mb-3">
                      {step.title}
                    </h3>
                    <p className="text-gray-600">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}