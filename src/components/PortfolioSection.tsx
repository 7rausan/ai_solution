
const portfolios = [
  {
    name: "DocuMind",
    description:
      "AI-driven enterprise documentation assistant that revolutionizes how organizations create, manage, and search knowledge.",
    features: [
      "AI auto-summarizes and categorizes documents",
      "Natural language query search",
      "Real-time document translation",
      "AI-powered compliance scanner",
      "Integrates with Slack, Teams, intranet"
    ],
    rating: 4.7
  },
  {
    name: "Log AI",
    description:
      "AI-powered inventory management solution to streamline and optimize inventory operations for businesses.",
    features: [
      "Auto-adjusts inventory based on demand forecasting",
      "Tracks inventory across networks",
      "AI forecasts demand patterns",
      "Integrates with ERP, POS, supply chain"
    ],
    rating: 4.4
  },
  {
    name: "FinSight",
    description:
      "AI-powered financial insights platform for tracking expenses, forecasting budgets, and optimizing planning.",
    features: [
      "AI anomaly detection for spending/fraud",
      "Predictive cash flow modeling",
      "Auto-categorizes expenses",
      "Personalized budgeting recommendations",
      "Smart alerts for risks"
    ],
    rating: 4.9
  },
  {
    name: "LaundriQ",
    description:
      "AI-powered laundry care solution developed with Samsung for fabric protection and smart home integration.",
    features: [
      "AI assesses fabric type and quality",
      "Gentle, effective care for garments",
      "Smart detergent calculation",
      "Minimizes water/energy usage",
      "Connects with Samsung SmartThings"
    ],
    rating: 4.7
  },
  {
    name: "SafeOps",
    description:
      "AI-powered workplace safety and compliance monitoring for factories, warehouses, and offices.",
    features: [
      "Real-time camera monitoring for hazards",
      "Predictive risk analytics",
      "Automated compliance reporting",
      "Personalized training suggestions",
      "IoT sensor integration for alerts"
    ],
    rating: 4.7
  }
];


const swingAnimations = [
  'animate-swing-left',
  'animate-swing-right',
  'animate-swing',
  'animate-swing-right',
  'animate-swing-left',
];

const PortfolioSection = () => (
  <section className="py-12 px-4 max-w-5xl mx-auto">
    <h2 className="text-3xl font-bold text-primary mb-8 text-center">Past Portfolios</h2>
    {/* Rope */}
    <div className="relative mb-16 flex justify-center">
      <svg width="90%" height="24" viewBox="0 0 900 24" className="absolute left-1/2 -translate-x-1/2" style={{maxWidth:'900px'}}>
        <path d="M0,12 Q150,0 300,12 T600,12 T900,12" stroke="#bfa16c" strokeWidth="6" fill="none" strokeLinecap="round" />
      </svg>
    </div>
    <div className="grid md:grid-cols-2 gap-16 relative z-10">
      {portfolios.map((p, i) => (
        <div key={p.name} className={`relative flex flex-col items-center`} style={{marginTop: '-60px'}}>
          {/* String */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 z-0" style={{height: '60px', width: '2px', background: 'linear-gradient(to bottom, #bfa16c 60%, #e2e8f0 100%)'}} />
          {/* Card */}
          <div
            className={`portfolio-card bg-white rounded-lg shadow-md p-6 border border-gray-200 hover:shadow-xl transition-transform duration-300 ${swingAnimations[i % swingAnimations.length]}`}
            style={{ transformOrigin: 'top center' }}
          >
            <h3 className="text-xl font-semibold text-accent mb-2">{p.name}</h3>
            <p className="mb-3 text-gray-700">{p.description}</p>
            <ul className="list-disc pl-5 mb-2 text-sm text-gray-600">
              {p.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <div className="flex items-center mt-2">
              <span className="text-yellow-500 mr-2">★</span>
              <span className="font-medium">{p.rating} / 5</span>
            </div>
          </div>
        </div>
      ))}
    </div>
    {/* Animations */}
    <style>{`
      @keyframes swing {
        0% { transform: rotate(-2deg); }
        50% { transform: rotate(2deg); }
        100% { transform: rotate(-2deg); }
      }
      @keyframes swing-left {
        0% { transform: rotate(-4deg); }
        50% { transform: rotate(2deg); }
        100% { transform: rotate(-4deg); }
      }
      @keyframes swing-right {
        0% { transform: rotate(4deg); }
        50% { transform: rotate(-2deg); }
        100% { transform: rotate(4deg); }
      }
      .animate-swing {
        animation: swing 3.2s ease-in-out infinite;
      }
      .animate-swing-left {
        animation: swing-left 3.6s ease-in-out infinite;
      }
      .animate-swing-right {
        animation: swing-right 3.8s ease-in-out infinite;
      }
    `}</style>
  </section>
);

export default PortfolioSection;
