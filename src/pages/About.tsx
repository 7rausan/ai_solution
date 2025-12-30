import { Brain } from 'lucide-react';

export const About = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-700 via-purple-700 to-blue-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">About AI Solutions</h1>
          <p className="text-2xl font-semibold mb-4">Mission: Democratizing AI for Every Business</p>
          {/* Visual Prompt: Illustration of a key unlocking a complex data cluster */}
          <div className="flex justify-center mb-6">
            {/* Designer: Place mission illustration here */}
            <span className="w-24 h-24 bg-gradient-to-br from-blue-200 to-purple-200 rounded-full flex items-center justify-center">
              <Brain className="h-12 w-12 text-blue-700 opacity-70" />
            </span>
          </div>
          <p className="text-xl max-w-3xl mx-auto">
            Our mission is to democratize artificial intelligence for businesses of all sizes, solving complex challenges with ethical, powerful technology that delivers real-world impact.
          </p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">Our Story</h2>
          <p className="text-gray-700 text-lg mb-6">
            Founded by a team of data scientists and engineers from leading institutions, we saw a gap between AI's potential and its practical business application. Our journey began with a shared vision: to make advanced AI accessible, understandable, and truly valuable for organizations everywhere. Today, we partner with clients across industries to bridge that gap—delivering solutions that are as ethical as they are effective.
          </p>
          {/* Visual Prompt: Timeline graphic showing milestones from founding to major launches */}
          <div className="my-8">
            {/* Designer: Place company timeline illustration here */}
            <div className="w-full h-24 bg-gradient-to-r from-blue-100 to-purple-100 rounded-lg flex items-center justify-center text-blue-400 font-bold opacity-60">
              Company Timeline (2020 → 2025)
            </div>
          </div>
        </div>
      </section>
      {/* Core Values Section */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-6">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="font-bold text-blue-700 mb-2">Innovation with Purpose</h3>
              <p className="text-gray-700">We create AI solutions that solve real business problems and drive meaningful progress.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="font-bold text-blue-700 mb-2">Radical Transparency</h3>
              <p className="text-gray-700">We believe in open communication, clear processes, and honest results—always.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="font-bold text-blue-700 mb-2">Client Success Obsession</h3>
              <p className="text-gray-700">Our clients’ goals are our goals. We go above and beyond to ensure their success with AI.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="font-bold text-blue-700 mb-2">Ethical AI</h3>
              <p className="text-gray-700">We are committed to building technology that is fair, responsible, and trustworthy.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="font-bold text-blue-700 mb-2">Continuous Learning</h3>
              <p className="text-gray-700">We never stop learning, so our clients never stop growing.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Photo Concept Prompt: Diverse team in modern office, transparent screen with AI visualizations */}
      {/* Our Team Section */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-6 text-center">Meet Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* CEO */}
            <div className="bg-white p-6 shadow-md text-center rounded-lg">
              <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="CEO" className="h-40 w-40 rounded-full mx-auto mb-4 object-cover" />
              <h3 className="font-bold mb-1">Dr. John Doe</h3>
              <p className="text-blue-700 font-semibold mb-2">Chief Executive Officer</p>
              <p className="text-gray-700 text-sm mb-2">PhD in Computer Science, MIT. 15+ years in AI strategy and business transformation. Loves chess and hiking.</p>
            </div>
            {/* CTO */}
            <div className="bg-white p-6 shadow-md text-center rounded-lg">
              <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="CTO" className="h-40 w-40 rounded-full mx-auto mb-4 object-cover" />
              <h3 className="font-bold mb-1">Jane Smith</h3>
              <p className="text-blue-700 font-semibold mb-2">Chief Technology Officer</p>
              <p className="text-gray-700 text-sm mb-2">MSc in AI, Stanford. Architected award-winning ML platforms. Enjoys painting and robotics competitions.</p>
            </div>
            {/* Head of AI */}
            <div className="bg-white p-6 shadow-md text-center rounded-lg">
              <img src="https://images.unsplash.com/photo-1606573544515-fc5acaafd1fb?q=80&w=1964&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Head of AI" className="h-40 w-40 rounded-full mx-auto mb-4 object-cover" />
              <h3 className="font-bold mb-1">Alice Johnson</h3>
              <p className="text-blue-700 font-semibold mb-2">Head of AI</p>
              <p className="text-gray-700 text-sm mb-2">PhD in Data Science, Oxford. Passionate about ethical AI and NLP. Marathon runner and coffee enthusiast.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Photo Concept Prompt: Diverse team in modern office, transparent screen with AI visualizations */}
      {/* Designer: Add professional team photo/illustration here */}

    </div>
  );
};