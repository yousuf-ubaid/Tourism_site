import { Link } from 'react-scroll';
import { FaGraduationCap, FaPassport, FaMapMarkedAlt, FaGlobe } from 'react-icons/fa';

const highlights = [
  { icon: <FaGraduationCap />, label: 'Student Visa' },
  { icon: <FaPassport />,      label: 'Visitor Visa' },
  { icon: <FaMapMarkedAlt />,  label: 'Tour Packages' },
  { icon: <FaGlobe />,         label: 'Migration' },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-900 via-primary-700 to-primary-500" />

      {/* Decorative circles */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-primary-400 opacity-20 rounded-full blur-3xl" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-accent-400 opacity-15 rounded-full blur-3xl" />

      {/* Pattern overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white text-sm font-medium px-4 py-2 rounded-full mb-6">
          <span className="w-2 h-2 bg-accent-400 rounded-full animate-pulse" />
          Based in Colombo, Sri Lanka
        </div>

        {/* Heading */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
          Your Trusted Partner for
          <br />
          <span className="text-accent-400">Visas, Travel &amp; Migration</span>
        </h1>

        <p className="text-primary-100 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          Specializing in student visa guidance, visitor visas, exciting tour packages, and
          comprehensive migration services — we make every journey simple and stress-free.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-14">
          <Link
            to="services"
            smooth={true}
            duration={600}
            offset={-70}
            className="cursor-pointer bg-accent-500 hover:bg-accent-600 text-white font-semibold px-8 py-4 rounded-full transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 transform text-base"
          >
            Explore Our Services
          </Link>
          <Link
            to="contact"
            smooth={true}
            duration={600}
            offset={-70}
            className="cursor-pointer bg-white/10 backdrop-blur-sm hover:bg-white/20 border border-white/30 text-white font-semibold px-8 py-4 rounded-full transition-all text-base"
          >
            Contact Us
          </Link>
        </div>

        {/* Highlight Pills */}
        <div className="flex flex-wrap justify-center gap-4">
          {highlights.map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white px-5 py-3 rounded-xl text-sm font-medium"
            >
              <span className="text-accent-400 text-lg">{item.icon}</span>
              {item.label}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 80L1440 80L1440 40C1200 80 960 0 720 20C480 40 240 80 0 40L0 80Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}
