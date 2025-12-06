import React from "react";

export default function Certificates() {
  const certificates = [
    {
      title: "Introduction to Artificial Intelligence",
      issuer: "Great Learning",
    },
    {
      title: "Data Analytics with Python",
      issuer: "NPTEL",
    },
    {
      title: "Career Edge – Young Professional",
      issuer: "TCS iON",
    },
  ];

  return (
    <section
      id="certificates"
      className="py-24 bg-[#F8F7F4] font-serif"
    >
      <div className="max-w-6xl mx-auto px-8">

        <h2 className="text-3xl md:text-4xl font-semibold text-center text-[#1E2A4D] mb-14">
          Certifications
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {certificates.map((cert, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-3xl shadow-xl border border-[#CBB67B]/30 
                         hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
            >
              <h3 className="text-xl font-semibold text-[#1E2A4D]">
                {cert.title}
              </h3>
              <p className="text-[#1E2A4D]/70 mt-2 text-sm">
                {cert.issuer}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
