import { Code2, Database, Globe, Cloud } from "lucide-react";

const techStack = [
  {
    icon: Code2,
    category: "Frontend",
    technologies: ["React.js", "D3.js / Chart.js", "Tailwind CSS", "Real-time WebSockets"],
  },
  {
    icon: Database,
    category: "Backend & Data",
    technologies: ["Python (FastAPI)", "Time-series Analysis", "Real-time Pipelines", "ML Models"],
  },
  {
    icon: Globe,
    category: "Data Sources",
    technologies: ["Alpha Vantage API", "IEX Cloud", "News APIs", "Social Media Feeds"],
  },
  {
    icon: Cloud,
    category: "Infrastructure",
    technologies: ["AWS / Heroku", "Docker", "CI/CD Pipeline", "Monitoring & Logging"],
  },
];

export function TechStack() {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 to-blue-900 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            Built with Modern Technology
          </h2>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Production-ready architecture designed for real-time performance and scalability.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {techStack.map((stack, index) => {
            const Icon = stack.icon;
            return (
              <div 
                key={index}
                className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20 hover:bg-white/15 transition-all"
              >
                <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-4">
                  {stack.category}
                </h3>
                <ul className="space-y-2">
                  {stack.technologies.map((tech, idx) => (
                    <li key={idx} className="text-blue-100 text-sm flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-blue-400 rounded-full"></span>
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
        
        <div className="mt-16 text-center">
          <div className="inline-block bg-white/10 backdrop-blur-sm px-6 py-4 rounded-lg border border-white/20">
            <p className="text-blue-100 mb-2">
              <span className="font-semibold text-white">Portfolio Project</span> - Showcasing real-time data processing and analytics
            </p>
            <p className="text-sm text-blue-200">
              Focused on decision support, not automated trading
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
