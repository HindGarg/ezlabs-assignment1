import React from "react";
export default function Hero() {
  return (
    <section
      id="home"
      className="flex flex-col-reverse md:flex-row items-center justify-between px-6 md:px-16 py-12 bg-gradient-to-r from-blue-50 to-blue-100"
    >
      <div className="max-w-xl mt-8 md:mt-0">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-blue-700">
          Build Something Great with EZ Labs
        </h2>
        <p className="text-gray-700 mb-6 leading-relaxed">
          Empowering ideas through design and technology. Let’s connect and make
          your vision a reality.
        </p>
        <a
          href="#contact"
          className="inline-block bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Get in Touch
        </a>
      </div>
      <img
        src="https://cdn-icons-png.flaticon.com/512/906/906343.png"
        alt="illustration"
        className="w-64 md:w-80 animate-fadeIn"
      />
    </section>
  )
}
