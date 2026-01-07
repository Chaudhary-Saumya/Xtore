import React from "react";
import Team1 from '../assets/team1.jpg';
import Team2 from '../assets/team2.jpg';
import Team3 from '../assets/team3.jpg';
import Team4 from '../assets/team4.jpg';

const stats = [
  { title: "Designer", value: 75 },
  { title: "Developer", value: 100 },
  { title: "Sale Agent", value: 80 },
  { title: "Manager", value: 85 },
];

const team = [
  {
    name: "Michal Kors",
    role: "TESTER",
    img: Team1,
  },
  {
    name: "Mary Jane",
    role: "FOUNDER, CEO",
    img: Team2,
  },
  {
    name: "John Lemeo",
    role: "ART DIRECTOR",
    img: Team3,
  },
  {
    name: "Jennifer lawrence",
    role: "DEV LEADER",
    img: Team4,
  },
];

const Circle = ({ value }) => {
  const radius = 60;
  const stroke = 6;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;

  return (
    <svg width="150" height="150">
      <circle
        cx="75"
        cy="75"
        r={radius}
        stroke="#f1f1f1"
        strokeWidth={stroke}
        fill="none"
      />
      <circle
        cx="75"
        cy="75"
        r={radius}
        stroke="#6c63ff"
        strokeWidth={stroke}
        fill="none"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        strokeLinecap="round"
        transform="rotate(-90 75 75)"
      />
      <text
        x="50%"
        y="50%"
        dominantBaseline="middle"
        textAnchor="middle"
        className="fill-[#6c63ff] text-2xl font-semibold"
      >
        {value}%
      </text>
    </svg>
  );
};

const About1 = () => {
  return (
    <section className="bg-white py-24">

      {/* ===== STATS ===== */}
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 text-center">
          {stats.map((item, i) => (
            <div key={i}>
              <h3 className="text-xl font-semibold mb-8">{item.title}</h3>
              <div className="flex justify-center mb-6">
                <Circle value={item.value} />
              </div>
              <p className="text-gray-600 text-sm leading-6 max-w-xs mx-auto">
                Consectetur adipiscing elit sed do eiusmod tempor incididunt
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ===== TEAM ===== */}
      <div className="max-w-7xl mx-auto px-4 mt-32">
        <h2 className="text-3xl font-bold mb-12">Meet Our Team</h2>

        <div className="relative">
          {/* Left Arrow */}
          <button className="absolute -left-6 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow flex items-center justify-center">
            ←
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {team.map((person, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl shadow-sm p-6 text-center"
              >
                <img
                  src={person.img}
                  alt={person.name}
                  className="w-full h-56 object-cover rounded-xl mb-6"
                />

                <h4 className="font-semibold">{person.name}</h4>
                <p className="text-xs text-gray-500 mt-1">{person.role}</p>

                <p className="text-sm text-gray-600 mt-4 leading-6">
                  Lorem Ipsum is simply dummy text of the printing and
                  typesetting industry.
                </p>

                <div className="flex justify-center gap-3 mt-6">
                  {["twitter", "instagram", "facebook", "pinterest"].map(
                    (icon, idx) => (
                      <span
                        key={idx}
                        className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center text-sm text-gray-500"
                      >
                        {icon[0].toUpperCase()}
                      </span>
                    )
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Right Arrow */}
          <button className="absolute -right-6 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow flex items-center justify-center">
            →
          </button>
        </div>
      </div>
    </section>
  );
};

export default About1;
