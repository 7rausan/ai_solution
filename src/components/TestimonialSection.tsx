
const testimonials = [
  {
    quote:
      "DocuMind has completely changed how our teams handle documentation. Before, we wasted hours searching for information buried in long PDFs or emails. Now, with AI-driven summaries and instant answers, we save at least 30% of our time weekly. The compliance scanner also caught risks we would have easily missed. It feels like having a super-smart assistant that never forgets.",
    name: "Samantha Lee",
    title: "Operations Manager at Orion Tech",
    rating: 4.7
  },
  {
    quote:
      "FinSight has given us unprecedented visibility into our company’s finances. The predictive budgeting tool helped us forecast a seasonal dip months before it hit, saving us from overspending. The AI-driven fraud detection caught duplicate invoices that even our accountants overlooked. It’s like having a CFO powered by AI working 24/7.",
    name: "Rajesh Patel",
    title: "CFO at GreenWave Retail & Co.",
    rating: 4.9
  },
  {
    quote:
      "Log AI has revolutionized our inventory management system. The AI-driven optimization has helped us maintain perfect stock levels, reducing both overstock and stockouts. The real-time tracking and predictive analytics have made our supply chain more efficient, and we’re now able to make data-driven decisions that save both time and money. The seamless integration with our existing systems was a huge plus. Log AI is a must-have for any business looking to streamline inventory operations and stay ahead of the competition!",
    name: "Michael Reed",
    title: "Supply Chain Manager at Vaux Brewery",
    rating: 4.4
  },
  {
    quote:
      "LaundriQ is a groundbreaking innovation that perfectly complements Samsung’s commitment to smart home solutions. As a regional manager, I’ve seen firsthand how this AI-powered tool enhances the laundry experience for our customers. By intelligently detecting fabric quality and optimizing detergent usage, LaundriQ not only ensures superior cleaning results but also supports eco-friendly practices. This collaboration with LaundriQ aligns with our vision of creating smarter, more sustainable home appliances. It’s truly a game-changer in the world of laundry care.",
    name: "James Lee",
    title: "Regional Manager at Samsung Electronics",
    rating: 4.7
  },
  {
    quote:
      "SafeOps has been a game-changer for our manufacturing unit. The AI detects hazards in real-time and even predicts equipment failures that could have cost us millions. Compliance reporting that used to take days is now done in minutes. Our workplace has never been safer or more efficient.",
    name: "Michael Grant",
    title: "Plant Manager at Titan Manufacturing",
    rating: 4.7
  }
];

const TestimonialSection = () => (
  <section className="py-12 px-4 max-w-4xl mx-auto">
    <h2 className="text-3xl font-bold text-primary mb-8 text-center">Testimonials</h2>
    <div className="grid md:grid-cols-2 gap-8">
      {testimonials.map((t, i) => (
        <div
          key={i}
          className="testimonial-card bg-white rounded-lg shadow-md p-6 border border-gray-200 hover:shadow-xl"
        >
          <div className="flex items-center mb-2">
            <span className="text-yellow-500 mr-2">★</span>
            <span className="font-medium">{t.rating} / 5</span>
          </div>
          <blockquote className="italic text-gray-700 mb-3">“{t.quote}”</blockquote>
          <div className="text-accent font-semibold">{t.name}</div>
          <div className="text-sm text-gray-500">{t.title}</div>
        </div>
      ))}
    </div>
  </section>
);

export default TestimonialSection;
