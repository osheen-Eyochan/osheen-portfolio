import React from "react";
import healthpassImg from "../assets/healthpass.jpg"; // Image import

const Projects = () => {
  const projects = [
    {
      title: "HealthPass – Healthcare Management System",
      description:
        "A full-featured healthcare support system built with React and Django featuring token-based appointments, pharmacy management, QR-based patient verification, and multilingual support.",
      image: healthpassImg,
      link: "#",
    },
  ];

  return (
    <section className="py-16 bg-[#F0EEE8]" id="projects">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-[#1C2A57] text-center mb-10">
          Projects
        </h2>

        {/* Center the card */}
        <div className="flex justify-center">
          <div className="bg-[#EDE7DB] rounded-xl overflow-hidden shadow-md hover:shadow-xl transition duration-300 w-full md:w-1/2">
            <img
              src={projects[0].image}
              alt={projects[0].title}
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-2 text-[#1C2A57]">
                {projects[0].title}
              </h3>
              <p className="text-[#1C2A57]/80 mb-4">
                {projects[0].description}
              </p>
              <a
                href={projects[0].link}
                className="text-[#CBB67B] font-medium hover:underline hover:text-[#D4BA6A] transition-colors duration-300"
              >
                View Project
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
