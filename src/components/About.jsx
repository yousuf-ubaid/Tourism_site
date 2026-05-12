import { FaCheckCircle } from 'react-icons/fa';

const values = [
  'Student & visitor visa guidance',
  'Customized inbound & outbound tours',
  'Migration and investor visa support',
  'Transparent and affordable pricing',
];

export default function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          {/* Visual side */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=700&q=80"
                alt="Sri Lanka scenic view"
                className="w-full h-80 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-900/60 to-transparent" />
              <div className="absolute bottom-6 left-6 text-white">
                <p className="font-bold text-2xl">Sri Lanka</p>
                <p className="text-primary-200 text-sm">Gateway to your dreams</p>
              </div>
            </div>

            {/* Floating stats */}
            <div className="absolute -top-6 -right-6 bg-accent-500 text-white rounded-2xl p-5 shadow-xl">
              <p className="text-4xl font-extrabold leading-none">10+</p>
              <p className="text-sm font-medium mt-1 text-accent-100">Years of<br />Experience</p>
            </div>
            <div className="absolute -bottom-6 -left-6 bg-primary-700 text-white rounded-2xl p-5 shadow-xl">
              <p className="text-4xl font-extrabold leading-none">1K+</p>
              <p className="text-sm font-medium mt-1 text-primary-200">Happy<br />Clients</p>
            </div>
          </div>

          {/* Text side */}
          <div>
            <div className="inline-block bg-primary-50 text-primary-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
              About Us
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-5 leading-tight">
              A Trusted Name in Visa,<br />Travel &amp; Migration Services
            </h2>
            <p className="text-gray-600 text-base leading-relaxed mb-6">
              Tourism Nivedhini is a Colombo-based travel and migration consultancy dedicated to
              simplifying your journey — whether you're pursuing education abroad, planning a dream
              holiday, or seeking a new life in another country. Our experienced team provides
              end-to-end support with meticulous documentation, honest advice, and personalized
              service tailored to each client's unique needs.
            </p>
            <p className="text-gray-600 text-base leading-relaxed mb-8">
              From student visa applications to curated temple tours across India and Malaysia
              holiday packages, we combine deep expertise with genuine care to deliver outcomes
              you can rely on.
            </p>

            <ul className="space-y-3">
              {values.map((v) => (
                <li key={v} className="flex items-center gap-3 text-gray-700">
                  <FaCheckCircle className="text-primary-500 text-lg flex-shrink-0" />
                  <span className="font-medium">{v}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
