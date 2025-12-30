
import heroVideo from '../../istockphoto-1315374930-640_adpp_is.mp4';
import { Brain, Target, Zap, Award } from 'lucide-react';

export const Home = () => {
  return (
    <>
      {/*
        Visual Concept Prompt:
        Hero background: abstract, futuristic data visualization with a clean, corporate blue and purple color scheme, symbolizing intelligence and innovation.
        Icon set: brain with circuits, gear with neural network, bar chart/tree.
        Trusted By: sleek, monochrome client logos (see below for section placeholder).
      */}
      <section
        className="relative bg-gradient-to-r from-blue-800 via-purple-700 to-blue-500 text-white py-32 overflow-hidden"
      >
        {/* Background Video */}
        <video
          className="absolute inset-0 w-full h-full object-cover z-0"
          src={heroVideo}
          autoPlay
          loop
          muted
          playsInline
          poster="/ai-icon.png"
          style={{ pointerEvents: 'none' }}
        />
        {/* Overlay for darkening and color effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 via-purple-800/70 to-blue-700/80 z-10" />
        <div className="relative max-w-7xl mx-auto px-4 text-center z-20">
          {/* Powerful Value Proposition */}
          <p className="text-lg md:text-xl font-semibold mb-2 tracking-wide text-blue-100 drop-shadow-lg animate-hero-fadein" style={{animationDelay: '0.2s'}}>
            Accelerate business growth and efficiency with cutting-edge AI solutions that deliver measurable ROI through predictive analytics, process automation, and generative AI.
          </p>
          {/* Hero Headline & Sub-headline */}
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4 tracking-tight animate-gradient-fade animate-hero-slideup bg-gradient-to-r from-yellow-300 via-pink-500 to-blue-500 bg-clip-text text-transparent" style={{ WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', animationDelay: '0.5s' }}>
            Turn Data into Your Competitive Edge
          </h1>
          <p className="text-2xl md:text-2xl mb-8 max-w-2xl mx-auto text-blue-100 font-medium animate-hero-fadein" style={{animationDelay: '0.8s'}}>
            We help enterprises unlock hidden value, automate processes, and innovate faster using advanced AI and machine learning.
          </p>
          <a
            href="/services"
            className="inline-block bg-white text-blue-700 px-8 py-3 rounded-lg font-bold text-lg shadow-lg hover:bg-blue-50 transition-colors animate-hero-slideup"
            style={{animationDelay: '1.1s'}}
          >
            Unlock Your AI Potential
          </a>
        </div>
        <style>{`
          @keyframes heroFadeIn {
            0% { opacity: 0; transform: translateY(30px); }
            100% { opacity: 1; transform: translateY(0); }
          }
          @keyframes heroSlideUp {
            0% { opacity: 0; transform: translateY(60px) scale(0.98); }
            100% { opacity: 1; transform: translateY(0) scale(1); }
          }
          .animate-hero-fadein {
            animation: heroFadeIn 1.2s cubic-bezier(0.4,0,0.2,1) both;
          }
          .animate-hero-slideup {
            animation: heroSlideUp 1.3s cubic-bezier(0.4,0,0.2,1) both;
          }
        `}</style>
        <style>{`
          @keyframes gradientFadeIn {
            0% {
              opacity: 0;
              filter: blur(8px);
              letter-spacing: 0.2em;
            }
            60% {
              opacity: 1;
              filter: blur(0.5px);
              letter-spacing: 0.05em;
            }
            100% {
              opacity: 1;
              filter: blur(0);
              letter-spacing: 0em;
            }
          }
          .animate-gradient-fade {
            animation: gradientFadeIn 2.5s cubic-bezier(0.4,0,0.2,1) both;
            background-size: 200% 200%;
            background-position: left center;
            transition: background-position 0.5s;
          }
          .animate-gradient-fade:hover {
            background-position: right center;
          }
        `}</style>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Our AI Solutions</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
            {/* Icon concepts as comments for designer reference */}
            {/* 1. Custom AI Models: brain with circuits */}
            <div className="text-center">
              <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-2xl shadow-lg mb-4 bg-gradient-to-br from-blue-200 to-purple-200">
                <Brain className="h-10 w-10 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-gray-900">Custom AI Models</h3>
              <p className="text-gray-700">Tailored machine learning and generative AI models that solve your unique business challenges and drive measurable results.</p>
            </div>
            {/* 2. AI Integration: gear with neural network */}
            <div className="text-center">
              <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-2xl shadow-lg mb-4 bg-gradient-to-br from-purple-200 to-blue-100">
                <Zap className="h-10 w-10 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-gray-900">AI Integration</h3>
              <p className="text-gray-700">Seamlessly embed AI into your existing systems and workflows for smarter automation and improved efficiency.</p>
            </div>
            {/* 3. Data Intelligence Platform: bar chart/tree */}
            <div className="text-center">
              <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-2xl shadow-lg mb-4 bg-gradient-to-br from-blue-100 to-purple-100">
                <Award className="h-10 w-10 text-blue-500" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-gray-900">Data Intelligence Platform</h3>
              <p className="text-gray-700">Unlock actionable insights and predictive analytics from your data to inform strategy and accelerate growth.</p>
            </div>
            {/* 4. Process Automation: gear/circuit */}
            <div className="text-center">
              <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-2xl shadow-lg mb-4 bg-gradient-to-br from-purple-100 to-blue-200">
                <Target className="h-10 w-10 text-purple-500" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-gray-900">Process Automation</h3>
              <p className="text-gray-700">Streamline operations and reduce costs with intelligent automation powered by advanced AI algorithms.</p>
            </div>
          </div>
        </div>
      </section>


      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">Get in Touch</h2>
          <p className="text-center text-gray-600 mb-12">
            Have questions? We'd love to hear from you. Reach out and we'll get back to you shortly.
          </p>
          <div className="flex justify-center">
            <a
              href="/contact"
              className="bg-teal-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-teal-700 transition-colors"
            >
              Schedule a Free AI Audit
            </a>
          </div>
        </div>
      </section>
    </>
  );
};
