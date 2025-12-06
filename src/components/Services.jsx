import React from "react";

const Services = () => {
  const services = [
    { title: "Web Development", description: "Building responsive websites.", icon: "🌐" },
    { title: "UI/UX Design", description: "Designing user-friendly interfaces.", icon: "🎨" },
    { title: "Backend Development", description: "Server-side logic and databases.", icon: "⚙️" },
  ];

  return (
    <section className="py-20 bg-[#F5F4EE]" id="services"> {/* slightly different warm beige */}
      <div className="max-w-7xl mx-auto px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-[#1C2A57] text-center mb-12">My Services</h2>

        <div className="grid md:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl border border-[#CBB67B]/20 transition duration-300"
            >
              <div className="text-5xl mb-5">{service.icon}</div>
              <h3 className="text-2xl font-semibold mb-3 text-[#1C2A57]">{service.title}</h3>
              <p className="text-[#1C2A57]/70 text-base">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
