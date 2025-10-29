// src/pages/About.jsx
import React from "react";

function About() {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-blue-600 text-white py-20">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">About Us</h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto">
            Learn more about our journey, values, and the team behind HotelEase.
          </p>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="container mx-auto px-6 py-16 grid md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Mission</h2>
          <p className="text-gray-600 leading-relaxed">
            At HotelEase, our mission is to provide world-class hospitality with
            a touch of comfort and elegance. We aim to create memorable
            experiences for our guests by offering luxury rooms, fine dining,
            and personalized services.
          </p>
        </div>
        <div>
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Vision</h2>
          <p className="text-gray-600 leading-relaxed">
            We envision becoming a leading hotel brand that sets new benchmarks
            in quality, sustainability, and customer satisfaction. Our vision is
            to be recognized globally for our innovation and warmth.
          </p>
        </div>
      </section>

      {/* Team Section */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-12">Meet Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { name: "Sarah Johnson", role: "General Manager" },
              { name: "David Kim", role: "Head of Operations" },
              { name: "Maria Lopez", role: "Guest Relations Manager" },
            ].map((person, idx) => (
              <div
                key={idx}
                className="bg-gray-50 p-6 rounded-xl shadow hover:shadow-lg transition"
              >
                <img
                  src={`https://source.unsplash.com/200x200/?portrait,person&sig=${idx}`}
                  alt={person.name}
                  className="w-32 h-32 mx-auto rounded-full object-cover mb-4"
                />
                <h3 className="text-xl font-semibold text-gray-800">
                  {person.name}
                </h3>
                <p className="text-gray-600">{person.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-6 mt-12">
        <div className="container mx-auto text-center">
          <p>© 2025 HotelEase. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default About;
