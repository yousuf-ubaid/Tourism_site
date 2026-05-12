import { useState } from 'react';
import {
  FaGraduationCap, FaPassport, FaMapMarkedAlt, FaPlane,
  FaPrayingHands, FaCity, FaBuilding, FaHotel,
  FaFileAlt, FaUsers, FaHome, FaBriefcase,
} from 'react-icons/fa';

/* ── Inbound itineraries ──────────────────────────────────────── */
const inboundItineraries = [
  {
    title: '3-Day Colombo & Kandy Escape',
    duration: '3 Days / 2 Nights',
    highlights: ['Gangaramaya Temple', 'Kandy Lake', 'Temple of Tooth', 'Spice Garden'],
    image: 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=500&q=80',
  },
  {
    title: '5-Day Cultural Triangle Tour',
    duration: '5 Days / 4 Nights',
    highlights: ['Sigiriya Rock Fortress', 'Dambulla Cave Temple', 'Polonnaruwa Ruins', 'Anuradhapura'],
    image: 'https://images.unsplash.com/photo-1567157577867-05ccb1388e66?w=500&q=80',
  },
  {
    title: '4-Day Hill Country Retreat',
    duration: '4 Days / 3 Nights',
    highlights: ['Ella Rock Hike', 'Nine Arch Bridge', 'Nuwara Eliya Tea', 'Horton Plains'],
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=500&q=80',
  },
  {
    title: '6-Day Southern Beaches & Wildlife',
    duration: '6 Days / 5 Nights',
    highlights: ['Yala Safari', 'Mirissa Beach', 'Galle Fort', 'Turtle Watching'],
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500&q=80',
  },
  {
    title: '7-Day Grand Sri Lanka Tour',
    duration: '7 Days / 6 Nights',
    highlights: ['Colombo City', 'Sigiriya', 'Kandy', 'Ella', 'Galle', 'Bentota'],
    image: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=500&q=80',
  },
  {
    title: '2-Day Colombo City Highlight',
    duration: '2 Days / 1 Night',
    highlights: ['Pettah Market', 'Colombo Fort', 'Galle Face Green', 'Local Cuisine'],
    image: 'https://images.unsplash.com/photo-1573484742936-a0b750f1c3a2?w=500&q=80',
  },
];

/* ── Service categories ───────────────────────────────────────── */
const categories = [
  {
    id: 'student',
    icon: <FaGraduationCap className="text-3xl" />,
    label: 'Student Visa',
    color: 'bg-blue-50 text-blue-600',
    accent: 'border-blue-400',
  },
  {
    id: 'visitor',
    icon: <FaPassport className="text-3xl" />,
    label: 'Visitor Visa',
    color: 'bg-purple-50 text-purple-600',
    accent: 'border-purple-400',
  },
  {
    id: 'inbound',
    icon: <FaMapMarkedAlt className="text-3xl" />,
    label: 'Inbound Tours',
    color: 'bg-green-50 text-green-600',
    accent: 'border-green-400',
  },
  {
    id: 'outbound',
    icon: <FaPlane className="text-3xl" />,
    label: 'Outbound Tours',
    color: 'bg-orange-50 text-orange-600',
    accent: 'border-orange-400',
  },
  {
    id: 'migration',
    icon: <FaUsers className="text-3xl" />,
    label: 'Migration Services',
    color: 'bg-rose-50 text-rose-600',
    accent: 'border-rose-400',
  },
  {
    id: 'hotel',
    icon: <FaHotel className="text-3xl" />,
    label: 'Hotels & Excursions',
    color: 'bg-amber-50 text-amber-600',
    accent: 'border-amber-400',
  },
];

/* ── Content panels ───────────────────────────────────────────── */
function StudentVisa() {
  const steps = [
    { icon: <FaFileAlt />, title: 'Consultation', desc: 'Free initial assessment of eligibility and country selection.' },
    { icon: <FaGraduationCap />, title: 'Institution Selection', desc: 'We help identify accredited universities and colleges that match your goals.' },
    { icon: <FaFileAlt />, title: 'Documentation Support', desc: 'Complete preparation and review of all required documents — SOP, financials, transcripts, and more.' },
    { icon: <FaPassport />, title: 'Application Filing', desc: 'Accurate submission of visa applications to embassies with proper follow-up.' },
    { icon: <FaPlane />, title: 'Pre-departure Guidance', desc: 'Orientation on travel, accommodation, and settling in your new country.' },
  ];
  return (
    <div>
      <div className="bg-blue-50 border-l-4 border-blue-400 rounded-xl p-5 mb-8">
        <h3 className="text-xl font-bold text-blue-800 mb-2">Our Main Focus — Student Visa Services</h3>
        <p className="text-blue-700 text-sm leading-relaxed">
          We specialize in guiding Sri Lankan students through every step of the overseas education journey.
          Whether you're heading to Australia, UK, Canada, or beyond, our team handles the complexity so you
          can focus on your future.
        </p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {steps.map((s) => (
          <div key={s.title} className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 hover:shadow-md transition-shadow">
            <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center text-lg mb-3">
              {s.icon}
            </div>
            <h4 className="font-semibold text-gray-800 mb-1">{s.title}</h4>
            <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function VisitorVisa() {
  const items = [
    'Tourist visa application support',
    'Invitation letter guidance',
    'Bank statement and itinerary preparation',
    'Multiple entry visa assistance',
    'Travel insurance recommendations',
    'Embassy appointment scheduling',
  ];
  return (
    <div>
      <p className="text-gray-600 mb-6 leading-relaxed">
        Planning a short trip abroad? We provide complete visitor visa assistance for popular destinations —
        UK, Schengen, Australia, India, Malaysia, and more. Our team ensures your documents are thorough,
        accurate, and well-presented to maximize approval chances.
      </p>
      <div className="grid sm:grid-cols-2 gap-3">
        {items.map((item) => (
          <div key={item} className="flex items-center gap-3 bg-purple-50 rounded-lg px-4 py-3">
            <FaPassport className="text-purple-500 flex-shrink-0" />
            <span className="text-gray-700 text-sm font-medium">{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function InboundTours() {
  return (
    <div>
      <p className="text-gray-600 mb-7 leading-relaxed">
        Discover the stunning beauty of Sri Lanka with our handcrafted itineraries. From ancient ruins
        and lush hill country to pristine beaches and vibrant wildlife, we create unforgettable experiences
        for every type of traveller.
      </p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {inboundItineraries.map((tour) => (
          <div
            key={tour.title}
            className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow border border-gray-100 group"
          >
            <div className="relative h-44 overflow-hidden">
              <img
                src={tour.image}
                alt={tour.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-3 right-3 bg-primary-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                {tour.duration}
              </div>
            </div>
            <div className="p-4">
              <h4 className="font-bold text-gray-800 mb-2 text-sm">{tour.title}</h4>
              <ul className="space-y-1">
                {tour.highlights.map((h) => (
                  <li key={h} className="text-xs text-gray-500 flex items-center gap-1.5">
                    <span className="w-1 h-1 bg-primary-400 rounded-full" /> {h}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function OutboundTours() {
  const tours = [
    {
      destination: 'India Temple Tours',
      icon: <FaPrayingHands className="text-2xl" />,
      color: 'bg-orange-100 text-orange-600',
      places: [
        { name: 'Tirupati', desc: 'Visit the sacred Venkateswara Temple, one of the most visited pilgrimage sites in the world.' },
        { name: 'Rameswaram', desc: 'Explore the holy Ramanathaswamy Temple and the scenic Pamban Island.' },
        { name: 'Madurai', desc: 'Marvel at the magnificent Meenakshi Amman Temple in the ancient city of Madurai.' },
      ],
    },
    {
      destination: 'Malaysia Tours',
      icon: <FaCity className="text-2xl" />,
      color: 'bg-blue-100 text-blue-600',
      places: [
        { name: 'Kuala Lumpur', desc: 'Experience the iconic Petronas Towers, Batu Caves, and vibrant street food scene.' },
        { name: 'Genting Highlands', desc: 'Enjoy the cool mountain resort, theme park thrills, and panoramic views.' },
        { name: 'Langkawi', desc: 'Relax on pristine white sand beaches and explore the island\'s duty-free paradise.' },
      ],
    },
  ];
  return (
    <div className="space-y-8">
      {tours.map((tour) => (
        <div key={tour.destination} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="flex items-center gap-3 px-6 py-4 border-b border-gray-100 bg-gray-50">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${tour.color}`}>
              {tour.icon}
            </div>
            <h3 className="font-bold text-gray-800 text-lg">{tour.destination}</h3>
          </div>
          <div className="grid sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-gray-100">
            {tour.places.map((p) => (
              <div key={p.name} className="p-5">
                <h4 className="font-semibold text-gray-800 mb-2">{p.name}</h4>
                <p className="text-gray-500 text-sm leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function MigrationServices() {
  const services = [
    { icon: <FaBriefcase />, title: 'Investor Visa', desc: 'We guide high-net-worth individuals through investor visa requirements for various countries, helping secure residency through business investments.' },
    { icon: <FaHome />, title: 'Second Home Programme', desc: 'Assistance with second home visa applications — ideal for retirees and long-stay visitors seeking residency abroad.' },
    { icon: <FaUsers />, title: 'Family Migration', desc: 'Reunite with loved ones through family-sponsored migration. We handle all paperwork from sponsor declarations to dependent applications.' },
  ];
  return (
    <div>
      <p className="text-gray-600 mb-6 leading-relaxed">
        Thinking of building a new life abroad? Our migration specialists provide comprehensive support for
        a range of visa categories, making the complex process as smooth as possible.
      </p>
      <div className="grid sm:grid-cols-3 gap-5">
        {services.map((s) => (
          <div key={s.title} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center text-xl mb-4">
              {s.icon}
            </div>
            <h4 className="font-bold text-gray-800 mb-2">{s.title}</h4>
            <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function HotelExcursions() {
  const offerings = [
    { title: 'Hotel Bookings', desc: 'Handpicked hotels across Sri Lanka — from boutique villas to luxury resorts — tailored to your budget and preferences.' },
    { title: 'Day Excursions', desc: 'Guided day trips to popular attractions like Sigiriya, Pinnawala Elephant Orphanage, Adam\'s Peak, and whale watching in Mirissa.' },
    { title: 'Airport Transfers', desc: 'Reliable pickup and drop-off services from Bandaranaike International Airport to any destination in Sri Lanka.' },
    { title: 'Private Drivers', desc: 'Experienced, English-speaking private drivers for customised sightseeing across the island at your own pace.' },
  ];
  return (
    <div>
      <p className="text-gray-600 mb-6 leading-relaxed">
        Make your stay in Sri Lanka truly memorable with our local hotel and excursion services. We
        collaborate with the finest properties and local guides to craft seamless, authentic experiences.
      </p>
      <div className="grid sm:grid-cols-2 gap-5">
        {offerings.map((o) => (
          <div key={o.title} className="flex gap-4 bg-amber-50 rounded-xl p-5 border border-amber-100">
            <FaHotel className="text-amber-500 text-2xl flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-semibold text-gray-800 mb-1">{o.title}</h4>
              <p className="text-gray-500 text-sm leading-relaxed">{o.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const panels = {
  student:   <StudentVisa />,
  visitor:   <VisitorVisa />,
  inbound:   <InboundTours />,
  outbound:  <OutboundTours />,
  migration: <MigrationServices />,
  hotel:     <HotelExcursions />,
};

/* ── Main Component ───────────────────────────────────────────── */
export default function Services() {
  const [active, setActive] = useState('student');

  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block bg-primary-100 text-primary-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            Our Services
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Everything You Need, Under One Roof
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-base">
            From student visas and tour packages to migration planning — we cover every aspect of
            your travel and relocation journey.
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActive(cat.id)}
              className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition-all border-2 ${
                active === cat.id
                  ? `${cat.color} ${cat.accent} shadow-sm`
                  : 'bg-white text-gray-500 border-transparent hover:border-gray-200 shadow-sm'
              }`}
            >
              <span>{cat.icon}</span>
              {cat.label}
            </button>
          ))}
        </div>

        {/* Panel */}
        <div className="bg-gray-50 rounded-3xl p-6 sm:p-8 border border-gray-200">
          {panels[active]}
        </div>
      </div>
    </section>
  );
}
