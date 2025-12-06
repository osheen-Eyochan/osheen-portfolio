import React from "react";
import profile from "../assets/osheen.jpg";

export default function Hero() {
  return (
    <section
      id="home"
      className="pt-32 pb-32 bg-[#F8F7F4] font-serif"
    >
      <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-28 items-center">

        {/* Left Content in Card */}
        <div className="bg-white p-14 md:p-20 rounded-3xl shadow-xl border border-[#CBB67B]/20 hover:shadow-2xl transition-shadow duration-300 space-y-6">

          <h1 className="text-3xl md:text-4xl font-semibold text-[#1E2A4D] leading-snug">
            I'm <span className="text-[#CBB67B]">Osheen Eyochan</span>,<br />
            MCA Student & Aspiring Full-Stack Developer
          </h1>

          <p className="text-[#1E2A4D]/80 text-base md:text-lg leading-relaxed">
            Passionate about backend development, databases, and building meaningful solutions.
            I enjoy turning ideas into real, functional projects using clean code and modern
            technologies.
          </p>

          {/* Decorative gold line */}
          <div className="w-24 h-1 bg-[#CBB67B] rounded-full mt-4"></div>

        </div>

        {/* Right Image */}
        <div className="flex justify-center md:justify-end">
          <img
            src={profile}
            alt="Osheen Eyochan"
            className="w-64 md:w-80 rounded-full shadow-lg border-4 border-[#CBB67B]/40 hover:scale-105 transform transition-transform duration-300"
          />
        </div>

      </div>
    </section>
  );
}
