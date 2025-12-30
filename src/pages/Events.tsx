
import heroImg from '../components/assets/innovation-animate.svg';
import { useStore } from '../store/store';
import { EventCard } from '../components/EventCard';

export const Events = () => {
  const { events } = useStore();
  const sortedEvents = [...events].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-100 via-blue-50 to-sky-200 pb-16">
      {/* Hero Section */}
      <section className="relative flex flex-col md:flex-row items-center justify-between max-w-7xl mx-auto px-4 pt-12 pb-8">
        <div className="flex-1 text-center md:text-left mb-8 md:mb-0">
          <h1 className="text-4xl md:text-5xl font-extrabold text-blue-900 mb-4 animate-fade-in">AI Events & Conferences</h1>
          <p className="text-lg md:text-xl text-blue-700 mb-6 max-w-xl">Join our upcoming events, workshops, and conferences to connect, learn, and innovate with the brightest minds in AI. Stay ahead with the latest trends and breakthroughs!</p>
          <a href="/contact" className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold shadow hover:bg-blue-700 transition-colors">Get Event Updates</a>
        </div>
        <div className="flex-1 flex justify-center">
          <img src={heroImg} alt="AI Events" className="w-72 md:w-96 animate-float" />
        </div>
      </section>

      {/* Featured Upcoming Webinar Banner */}
      <section className="max-w-4xl mx-auto px-4 py-8 mb-8 rounded-xl bg-white/90 shadow-lg relative overflow-hidden">
        {/* Visual Prompt: Webinar banner with title, date/time, speaker photo, and Register button */}
        <div className="flex flex-col md:flex-row items-center gap-6">
          <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="Dr. Alice Johnson" className="w-28 h-28 rounded-full border-4 border-blue-300 shadow-md object-cover" />
          <div className="flex-1">
            <h3 className="text-2xl font-bold text-blue-800 mb-1">Upcoming Webinar: The Future of Generative AI in Content Creation</h3>
            <div className="text-blue-700 font-semibold mb-2">with Dr. Alice Johnson, Head of AI</div>
            <div className="text-gray-600 mb-2">Date: Nov 15, 2025 &nbsp; | &nbsp; Time: 3:00 PM GMT</div>
            <p className="mb-3 text-gray-700">Join our Head of AI, Dr. Alice Johnson, as she explores the future of Generative AI in content creation. Learn practical strategies and see live demos.</p>
            <ul className="list-disc list-inside text-blue-900 text-base mb-3 pl-4">
              <li>Understand the 3 main types of Generative AI models</li>
              <li>Learn how to identify high-ROI use cases in your business</li>
              <li>See live demonstrations of AI-powered content tools</li>
              <li>Get your questions answered in a live Q&amp;A</li>
            </ul>
          </div>
        </div>
        {/* Register Now Form */}
        <form className="mt-6 bg-blue-50 rounded-lg p-6 flex flex-col gap-4 shadow">
          <h4 className="text-lg font-bold text-blue-800 mb-2">Register Now</h4>
          <div className="flex flex-col md:flex-row gap-4">
            <input type="text" required placeholder="Name" className="flex-1 px-4 py-2 rounded border border-blue-200" />
            <input type="text" required placeholder="Company" className="flex-1 px-4 py-2 rounded border border-blue-200" />
          </div>
          <div className="flex flex-col md:flex-row gap-4">
            <input type="email" required placeholder="Email" className="flex-1 px-4 py-2 rounded border border-blue-200" />
            <input type="text" required placeholder="What is your biggest AI challenge?" className="flex-1 px-4 py-2 rounded border border-blue-200" />
          </div>
          <button type="submit" className="mt-2 bg-blue-700 text-white font-semibold px-6 py-2 rounded hover:bg-blue-800 transition-colors">Register for Free</button>
        </form>
        {/* Visual Prompt: Icon for Upcoming Event (calendar with star), Past Event (calendar with checkmark) */}
      </section>
      {/* Events Grid */}
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-blue-900 mb-8 text-center">Upcoming & Recent Events</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {sortedEvents.map((event, idx) => (
            <div key={event.id} className="animate-fade-up" style={{ animationDelay: `${idx * 80}ms` }}>
              <EventCard event={event} />
            </div>
          ))}
        </div>
      </div>

      {/* Animations */}
      <style>{`
        @keyframes fadeIn {
          0% { opacity: 0; transform: translateY(40px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 1.2s cubic-bezier(0.4,0,0.2,1) both;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-18px); }
        }
        .animate-float {
          animation: float 3.5s ease-in-out infinite;
        }
        @keyframes fadeUp {
          0% { opacity: 0; transform: translateY(40px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-up {
          animation: fadeUp 1s cubic-bezier(0.4,0,0.2,1) both;
        }
      `}</style>
    </div>
  );
};