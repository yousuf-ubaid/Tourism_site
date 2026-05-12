import { useState } from 'react';
import { FaQuoteLeft, FaStar, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const testimonials = [
  {
    name: 'Priya Ratnayake',
    role: 'Student — University of Melbourne',
    avatar: 'PR',
    color: 'bg-blue-500',
    rating: 5,
    text: 'Tourism Nivedhini made my Australian student visa journey incredibly smooth. They guided me on every document, prepared a strong SOP, and I got my visa approved on the first try! I couldn\'t have done it without them.',
  },
  {
    name: 'Kumara & Family',
    role: 'Visitor Visa — UK',
    avatar: 'KF',
    color: 'bg-purple-500',
    rating: 5,
    text: 'We applied for UK visitor visas for a family holiday and were nervous about the process. The team handled everything professionally, and we got approvals within two weeks. Truly exceptional service!',
  },
  {
    name: 'Nimal Perera',
    role: 'Tirupati Temple Tour',
    avatar: 'NP',
    color: 'bg-orange-500',
    rating: 5,
    text: 'The India temple tour to Tirupati and Rameswaram was beautifully organised. Comfortable transport, excellent accommodations, and the itinerary was perfectly paced. Will definitely book again with them.',
  },
  {
    name: 'Ayesha Fernando',
    role: 'Malaysia Tour — Kuala Lumpur & Genting',
    avatar: 'AF',
    color: 'bg-green-500',
    rating: 5,
    text: 'Our Malaysia trip was absolutely fantastic. Every detail was taken care of — flights, hotels, guided tours. The Genting Highlands experience was breathtaking. Tourism Nivedhini delivered beyond expectations.',
  },
  {
    name: 'Roshan & Dilini',
    role: 'Family Migration — Australia',
    avatar: 'RD',
    color: 'bg-rose-500',
    rating: 5,
    text: 'The migration process seemed overwhelming at first but the team broke it down into simple steps. Their documentation support was meticulous and we\'re now happily settled in Australia. Highly recommend!',
  },
  {
    name: 'Suresh Wickrama',
    role: '7-Day Sri Lanka Tour — Inbound Guest',
    avatar: 'SW',
    color: 'bg-teal-500',
    rating: 5,
    text: 'I visited Sri Lanka for the first time and Tourism Nivedhini curated the most amazing 7-day itinerary. The driver was friendly, the hotels were great, and every place we visited was genuinely stunning.',
  },
];

function Stars({ count }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <FaStar key={i} className="text-accent-400 text-sm" />
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((c) => (c + 1) % testimonials.length);

  // Show 3 cards centered on current
  const visible = [
    (current - 1 + testimonials.length) % testimonials.length,
    current,
    (current + 1) % testimonials.length,
  ];

  return (
    <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-block bg-primary-100 text-primary-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            Testimonials
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            What Our Clients Say
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Real stories from clients whose journeys we've been proud to be part of.
          </p>
        </div>

        {/* Desktop Grid */}
        <div className="hidden md:grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <TestimonialCard key={t.name} t={t} featured={false} />
          ))}
        </div>

        {/* Mobile Carousel */}
        <div className="md:hidden">
          <TestimonialCard t={testimonials[current]} featured={true} />
          <div className="flex justify-center gap-5 mt-6 items-center">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full bg-white border border-gray-200 shadow-sm flex items-center justify-center text-gray-600 hover:bg-primary-50 hover:border-primary-300 transition-colors"
            >
              <FaChevronLeft />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`rounded-full transition-all ${
                    i === current ? 'w-6 h-2.5 bg-primary-600' : 'w-2.5 h-2.5 bg-gray-300'
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-10 h-10 rounded-full bg-white border border-gray-200 shadow-sm flex items-center justify-center text-gray-600 hover:bg-primary-50 hover:border-primary-300 transition-colors"
            >
              <FaChevronRight />
            </button>
          </div>
        </div>

        {/* Stats row */}
        <div className="mt-14 grid grid-cols-3 gap-6 bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
          {[
            { value: '1,000+', label: 'Happy Clients' },
            { value: '98%',    label: 'Visa Approval Rate' },
            { value: '10+',    label: 'Years Experience' },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-3xl font-extrabold text-primary-600">{s.value}</p>
              <p className="text-gray-500 text-sm mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({ t, featured }) {
  return (
    <div
      className={`bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex flex-col gap-4 ${
        featured ? 'shadow-lg' : 'hover:shadow-md transition-shadow'
      }`}
    >
      <FaQuoteLeft className="text-primary-200 text-3xl" />
      <p className="text-gray-600 text-sm leading-relaxed flex-1">"{t.text}"</p>
      <Stars count={t.rating} />
      <div className="flex items-center gap-3 pt-2 border-t border-gray-100">
        <div className={`w-10 h-10 rounded-full ${t.color} text-white flex items-center justify-center text-sm font-bold flex-shrink-0`}>
          {t.avatar}
        </div>
        <div>
          <p className="font-semibold text-gray-800 text-sm">{t.name}</p>
          <p className="text-gray-400 text-xs">{t.role}</p>
        </div>
      </div>
    </div>
  );
}
