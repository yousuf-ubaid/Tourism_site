import {
  FaShieldAlt, FaFileAlt, FaHandshake,
  FaUserCog, FaClock, FaStar,
} from 'react-icons/fa';

const reasons = [
  {
    icon: <FaShieldAlt />,
    title: 'Trusted & Reliable',
    desc: 'With years of experience, our clients trust us with their most important life decisions — from education to relocation.',
    color: 'bg-blue-500',
    light: 'bg-blue-50',
  },
  {
    icon: <FaFileAlt />,
    title: 'Strong Documentation Support',
    desc: 'We prepare, review and organise every document meticulously to ensure accurate, complete, and embassy-ready applications.',
    color: 'bg-primary-600',
    light: 'bg-primary-50',
  },
  {
    icon: <FaHandshake />,
    title: 'Honest & Transparent',
    desc: 'No hidden fees. No false promises. We give you clear, realistic expectations right from the first consultation.',
    color: 'bg-green-600',
    light: 'bg-green-50',
  },
  {
    icon: <FaUserCog />,
    title: 'Personalised Guidance',
    desc: 'Every client is unique. We craft customised strategies that match your specific profile, goals, and budget.',
    color: 'bg-purple-600',
    light: 'bg-purple-50',
  },
  {
    icon: <FaClock />,
    title: 'Fast Turnaround',
    desc: 'We understand that timing matters. Our team works efficiently to process your applications with minimal delays.',
    color: 'bg-amber-600',
    light: 'bg-amber-50',
  },
  {
    icon: <FaStar />,
    title: 'Affordable Packages',
    desc: 'Premium service doesn\'t have to be expensive. Our packages are competitively priced to suit every budget.',
    color: 'bg-rose-500',
    light: 'bg-rose-50',
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-block bg-accent-100 text-accent-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            Why Choose Us
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            What Sets Us Apart
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            We are more than just a visa agent — we are your dedicated partner at every step of the journey.
          </p>
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {reasons.map((r) => (
            <div
              key={r.title}
              className="group relative bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 p-7 overflow-hidden"
            >
              {/* Hover gradient backdrop */}
              <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />

              <div className="relative z-10">
                <div className={`w-14 h-14 rounded-2xl ${r.color} flex items-center justify-center text-white text-2xl mb-5 shadow-md group-hover:scale-110 transition-transform duration-300`}>
                  {r.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{r.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{r.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div className="mt-14 rounded-3xl bg-gradient-to-r from-primary-700 to-primary-500 p-10 text-center text-white shadow-xl">
          <h3 className="text-2xl sm:text-3xl font-bold mb-3">
            Ready to Start Your Journey?
          </h3>
          <p className="text-primary-100 text-base mb-7 max-w-xl mx-auto">
            Reach out today for a free consultation. Our team is ready to guide you every step of the way.
          </p>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-block bg-accent-500 hover:bg-accent-600 text-white font-semibold px-8 py-3.5 rounded-full transition-colors shadow-lg hover:shadow-xl"
          >
            Contact Us Now
          </a>
        </div>
      </div>
    </section>
  );
}
