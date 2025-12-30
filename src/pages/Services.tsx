import React from 'react';
import 'tailwindcss/tailwind.css';
import { FaLaptopCode, FaMobileAlt, FaSearch, FaBullhorn, FaBrain, FaChartLine, FaLanguage, FaDatabase } from 'react-icons/fa';

const services = [
    { id: 1, name: 'AI-Powered Web Development', description: 'Building responsive and high-quality websites using AI technologies.', icon: <FaLaptopCode /> },
    { id: 2, name: 'AI-Driven Mobile App Development', description: 'Creating user-friendly mobile applications with AI integration.', icon: <FaMobileAlt /> },
    { id: 3, name: 'AI-Based SEO Optimization', description: 'Improving website visibility on search engines using AI algorithms.', icon: <FaSearch /> },
    { id: 4, name: 'AI-Enhanced Digital Marketing', description: 'Promoting brands through digital channels with AI-driven strategies.', icon: <FaBullhorn /> },
    { id: 5, name: 'AI Consulting', description: 'Providing expert advice on AI implementation and strategy.', icon: <FaBrain /> },
    { id: 6, name: 'Machine Learning Solutions', description: 'Developing custom machine learning models to solve complex problems.', icon: <FaChartLine /> },
    { id: 7, name: 'Natural Language Processing', description: 'Implementing NLP solutions for better understanding and interaction.', icon: <FaLanguage /> },
    { id: 8, name: 'AI-Powered Data Analytics', description: 'Leveraging AI to gain insights from data and drive business decisions.', icon: <FaDatabase /> },
];


const Services: React.FC = () => {
    return (
        <div className="p-8 font-sans">
            <h1 className="text-4xl font-bold text-center text-indigo-600 mb-8">Our AI Solutions</h1>

            {/* Predictive Maintenance Service Section */}
            <section className="max-w-4xl mx-auto mb-12">
                <h2 className="text-3xl font-bold text-blue-700 mb-4">Predictive Maintenance</h2>
                <p className="text-lg text-gray-700 mb-6">
                    We use advanced AI and IoT data to help manufacturers prevent equipment failure, reduce costly downtime, and save on maintenance expenses. Our predictive maintenance solutions analyze real-time sensor data to detect anomalies, forecast issues before they occur, and empower your team to take action proactively—keeping your operations running smoothly and efficiently.
                </p>
                {/* Visual Prompt: Abstract factory/industry background with subtle data points */}
            </section>

            {/* How It Works Section */}
            <section className="max-w-4xl mx-auto mb-12">
                <h3 className="text-2xl font-bold text-blue-700 mb-4">How It Works</h3>
                {/* Visual Prompt: Infographic with icons/arrows for each step */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                    <div className="bg-blue-50 p-6 rounded-lg shadow">
                        <div className="text-3xl mb-2">1️⃣</div>
                        <h4 className="font-bold mb-1">Data Ingestion</h4>
                        <p className="text-gray-700 text-sm">We securely collect and integrate sensor, machine, and operational data from your equipment and IoT devices.</p>
                    </div>
                    <div className="bg-blue-50 p-6 rounded-lg shadow">
                        <div className="text-3xl mb-2">2️⃣</div>
                        <h4 className="font-bold mb-1">Model Analysis</h4>
                        <p className="text-gray-700 text-sm">Our AI models analyze the data to detect patterns, predict failures, and identify maintenance needs before breakdowns happen.</p>
                    </div>
                    <div className="bg-blue-50 p-6 rounded-lg shadow">
                        <div className="text-3xl mb-2">3️⃣</div>
                        <h4 className="font-bold mb-1">Actionable Insights</h4>
                        <p className="text-gray-700 text-sm">You receive clear, actionable alerts and recommendations so your team can schedule maintenance and avoid costly downtime.</p>
                    </div>
                </div>
            </section>

            {/* AI-Powered Customer Support Features & Benefits */}
            <section className="max-w-4xl mx-auto mb-12">
                <h3 className="text-2xl font-bold text-blue-700 mb-4">AI-Powered Customer Support</h3>
                <ul className="space-y-4">
                    <li>
                        <span className="font-semibold text-blue-600">Natural Language Processing Chatbot:</span>
                        <span className="text-gray-700"> Provides 24/7 instant support, resolving 80% of queries without human intervention.</span>
                    </li>
                    <li>
                        <span className="font-semibold text-blue-600">Omnichannel Integration:</span>
                        <span className="text-gray-700"> Seamlessly supports customers across web, mobile, email, and social channels for a unified experience.</span>
                    </li>
                    <li>
                        <span className="font-semibold text-blue-600">AI-Powered Ticket Routing:</span>
                        <span className="text-gray-700"> Automatically assigns complex issues to the right human agent, reducing response times and improving satisfaction.</span>
                    </li>
                    <li>
                        <span className="font-semibold text-blue-600">Sentiment Analysis:</span>
                        <span className="text-gray-700"> Detects customer mood and urgency, allowing for personalized, empathetic responses.</span>
                    </li>
                    <li>
                        <span className="font-semibold text-blue-600">Continuous Learning:</span>
                        <span className="text-gray-700"> The system improves over time, learning from every interaction to deliver smarter support.</span>
                    </li>
                </ul>
                {/* Visual Prompt: Before-and-after graphic, manual vs. AI-powered support */}
            </section>

            {/* Existing Services Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
                {services.map(service => (
                    <div key={service.id} className="p-6 bg-white rounded-lg shadow-md flex flex-col items-center">
                        <div className="text-4xl text-blue-600 mb-4">{service.icon}</div>
                        <h2 className="text-2xl font-semibold text-blue-600">{service.name}</h2>
                        <p className="text-gray-600 mt-2 text-center">{service.description}</p>
                    </div>
                ))}
            </div>

            {/* CTA Section */}
            <section className="max-w-3xl mx-auto mt-20 text-center">
                <h3 className="text-2xl font-bold mb-4 text-blue-700">Ready to see how our AI can transform your business?</h3>
                <p className="text-lg text-gray-700 mb-6">Let's build a custom proof-of-concept for you.</p>
                <a href="/contact" className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold shadow hover:bg-blue-700 transition-colors">
                    Get Started
                </a>
            </section>
        </div>
    );
};

export default Services;